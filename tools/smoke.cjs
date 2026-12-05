#!/usr/bin/env node
/**
 * GBU 同行 · 浏览器冒烟测试
 *
 * 用法：node tools/smoke.cjs
 * 环境变量：
 *   EDGE_PATH / GBU_BROWSER  指定浏览器可执行文件
 *
 * 需要 Node 22+（使用内置 WebSocket）和一个基于 Chromium 的浏览器
 * （自动查找 Edge / Chrome）。测试会启动本地静态服务器和 headless 浏览器，
 * 覆盖：首页渲染、导航、移动端无横向溢出、发布 → 待审 → 审核通过流程。
 */
"use strict";

const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawn } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const SERVER_PORT = 8129;
const DEBUG_PORT = 9345;

if (typeof WebSocket !== "function") {
  console.error("需要 Node 22+（内置 WebSocket）。当前版本：" + process.version);
  process.exit(2);
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function findBrowser() {
  const env = process.env.EDGE_PATH || process.env.GBU_BROWSER;
  const candidates = [
    env,
    path.join(process.env["ProgramFiles(x86)"] || "", "Microsoft/Edge/Application/msedge.exe"),
    path.join(process.env["ProgramFiles"] || "", "Microsoft/Edge/Application/msedge.exe"),
    path.join(process.env["LOCALAPPDATA"] || "", "Microsoft/Edge/Application/msedge.exe"),
    path.join(process.env["ProgramFiles"] || "", "Google/Chrome/Application/chrome.exe"),
    path.join(process.env["ProgramFiles(x86)"] || "", "Google/Chrome/Application/chrome.exe"),
    path.join(process.env["LOCALAPPDATA"] || "", "Google/Chrome/Application/chrome.exe"),
  ].filter(Boolean);
  return candidates.find((p) => fs.existsSync(p)) || null;
}

async function fetchOk(url, timeoutMs = 8000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const res = await fetch(url);
      if (res.ok) return true;
    } catch {
      /* retry */
    }
    await sleep(150);
  }
  return false;
}

class CDP {
  constructor(ws) {
    this.ws = ws;
    this.id = 0;
    this.pending = new Map();
    this.consoleErrors = [];
    ws.onmessage = (ev) => {
      const msg = JSON.parse(typeof ev.data === "string" ? ev.data : ev.data.toString());
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(JSON.stringify(msg.error)));
        else resolve(msg.result);
      } else if (msg.method === "Runtime.exceptionThrown") {
        this.consoleErrors.push(msg.params.exceptionDetails?.exception?.description || msg.params.exceptionDetails?.text || "exception");
      } else if (msg.method === "Runtime.consoleAPICalled" && msg.params.type === "error") {
        this.consoleErrors.push(msg.params.args.map((a) => a.value ?? a.description ?? "").join(" "));
      }
    };
  }
  send(method, params = {}, sessionId) {
    const id = ++this.id;
    this.ws.send(JSON.stringify(sessionId ? { id, method, params, sessionId } : { id, method, params }));
    return new Promise((resolve, reject) => this.pending.set(id, { resolve, reject }));
  }
}

async function main() {
  const browserPath = findBrowser();
  if (!browserPath) {
    console.log("跳过：未找到 Edge / Chrome，可通过 EDGE_PATH 指定浏览器路径。");
    process.exit(0);
  }
  console.log("浏览器：" + browserPath);

  const results = [];
  const check = (name, ok, detail = "") => {
    results.push({ name, ok, detail });
    console.log(`  ${ok ? "\x1b[32m✓\x1b[0m" : "\x1b[31m✗\x1b[0m"} ${name}${detail ? " — " + detail : ""}`);
  };

  const profile = fs.mkdtempSync(path.join(os.tmpdir(), "gbu-smoke-"));
  let server = null;
  let browser = null;
  let ws = null;

  try {
    console.log("\n启动本地服务 …");
    server = spawn(process.execPath, [path.join(ROOT, "tools/serve.cjs"), String(SERVER_PORT)], {
      stdio: "ignore",
    });
    if (!(await fetchOk(`http://127.0.0.1:${SERVER_PORT}/`))) throw new Error("本地服务未启动");

    console.log("启动 headless 浏览器 …");
    browser = spawn(
      browserPath,
      [
        "--headless=new",
        "--disable-gpu",
        "--no-first-run",
        "--no-default-browser-check",
        `--remote-debugging-port=${DEBUG_PORT}`,
        `--user-data-dir=${profile}`,
        "about:blank",
      ],
      { stdio: "ignore" },
    );
    if (!(await fetchOk(`http://127.0.0.1:${DEBUG_PORT}/json/version`))) throw new Error("浏览器调试端口未启动");

    const version = await (await fetch(`http://127.0.0.1:${DEBUG_PORT}/json/version`)).json();
    ws = new WebSocket(version.webSocketDebuggerUrl);
    await new Promise((resolve, reject) => {
      ws.onopen = resolve;
      ws.onerror = reject;
    });
    const cdp = new CDP(ws);
    const { targetId } = await cdp.send("Target.createTarget", { url: "about:blank" });
    const { sessionId: S } = await cdp.send("Target.attachToTarget", { targetId, flatten: true });
    await cdp.send("Page.enable", {}, S);
    await cdp.send("Runtime.enable", {}, S);

    const evaluate = async (expression) => {
      const r = await cdp.send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true }, S);
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
      return r.result.value;
    };
    const navigate = async (hash = "") => {
      await cdp.send("Page.navigate", { url: `http://127.0.0.1:${SERVER_PORT}/#${hash}` }, S);
      await sleep(700);
    };

    console.log("\n桌面端");
    await cdp.send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false }, S);
    await navigate();
    check("页面标题", (await evaluate("document.title")).includes("GBU 同行"), await evaluate("document.title"));
    check("首页渲染", (await evaluate("document.querySelector('#main')?.dataset.section")) === "home");
    const navCount = await evaluate("document.querySelectorAll('.nav-item').length");
    check("导航项数量 ≥ 10", navCount >= 10, String(navCount));
    const cardCount = await evaluate("document.querySelectorAll('.feed-card').length");
    check("首页内容卡片 > 0", cardCount > 0, String(cardCount));
    check("无横向溢出", (await evaluate("document.documentElement.scrollWidth <= innerWidth + 1")) === true);
    check("本机存储可用", (await evaluate("window.CommunityStore ? window.CommunityStore.available : false")) === true);

    console.log("\n发布 → 待审 → 审核通过");
    await evaluate(`document.querySelector('button[data-action="compose"]').click()`);
    await sleep(300);
    check("发布弹窗打开", (await evaluate("document.querySelector('#modal')?.open")) === true);
    await evaluate(`(() => {
      const f = document.querySelector("#modal-form");
      f.elements.namedItem("title").value = "冒烟测试：周三晚一起打球";
      f.elements.namedItem("body").value = "冒烟测试正文，用于验证发布与审核流程。";
      f.dispatchEvent(new SubmitEvent("submit", { bubbles: true, cancelable: true }));
      return true;
    })()`);
    await sleep(500);
    check("提交后进入详情页", (await evaluate("location.hash")).startsWith("#read/"), await evaluate("location.hash"));
    check("详情显示待审核", (await evaluate("document.querySelector('.review-badge')?.textContent")) === "待审核");

    await navigate("moderation");
    const pendingBefore = await evaluate("document.querySelector('.section-toolbar strong')?.textContent || ''");
    check("审核队列出现待审内容", /待审内容 · [1-9]/.test(pendingBefore), pendingBefore);
    await evaluate(`document.querySelector('button[data-action="moderate-approve"]')?.click()`);
    await sleep(500);
    const pendingAfter = await evaluate("document.querySelector('.section-toolbar strong')?.textContent || ''");
    check("审核通过后待审清零", /待审内容 · 0/.test(pendingAfter), pendingAfter);

    console.log("\n移动端");
    await cdp.send("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 2, mobile: true }, S);
    await navigate("");
    check("移动端无横向溢出", (await evaluate("document.documentElement.scrollWidth <= innerWidth + 1")) === true,
      `${await evaluate("document.documentElement.scrollWidth")} / ${await evaluate("innerWidth")}`);

    check("无控制台报错", cdp.consoleErrors.length === 0, cdp.consoleErrors.join(" | "));

    await cdp.send("Target.closeTarget", { targetId }).catch(() => {});
    await cdp.send("Browser.close").catch(() => {});
  } catch (e) {
    check("测试执行", false, e.message);
  } finally {
    await sleep(200);
    try { ws && ws.close(); } catch {}
    try { browser && browser.kill(); } catch {}
    try { server && server.kill(); } catch {}
    try { fs.rmSync(profile, { recursive: true, force: true }); } catch {}
  }

  const failed = results.filter((r) => !r.ok).length;
  console.log("\n" + "=".repeat(40));
  if (failed) {
    console.log(`\x1b[31m${failed} 项失败（共 ${results.length} 项）\x1b[0m`);
    process.exit(1);
  } else {
    console.log(`\x1b[32m全部通过（共 ${results.length} 项）\x1b[0m`);
  }
}

main();

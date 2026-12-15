#!/usr/bin/env node
/**
 * GBU 同行 · 静态站点检查脚本
 *
 * 用法：node tools/check.cjs
 *
 * 检查内容：
 *  1. 站点文件是否齐全、index.html 引用顺序是否正确
 *  2. JS 语法是否有效（vm 编译，不执行）
 *  3. 产品治理约束（标签化教师评价、审核不穿透、纯本机无网络请求）
 *  4. content.js 数据结构是否自洽
 *  5. 修改 JS/CSS 后是否忘记提升 index.html 的版本号
 */
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { execSync } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
let failures = 0;
let warnings = 0;

const C = {
  ok: (m) => console.log("  \x1b[32m✓\x1b[0m " + m),
  fail: (m) => {
    failures++;
    console.log("  \x1b[31m✗\x1b[0m " + m);
  },
  warn: (m) => {
    warnings++;
    console.log("  \x1b[33m!\x1b[0m " + m);
  },
  title: (m) => console.log("\n\x1b[1m" + m + "\x1b[0m"),
};

function read(rel) {
  return fs.readFileSync(path.join(ROOT, rel), "utf8");
}

function exists(rel) {
  return fs.existsSync(path.join(ROOT, rel));
}

function stripBom(text) {
  return text.charCodeAt(0) === 0xfeff ? text.slice(1) : text;
}

// ---------- 1. 站点文件 ----------
C.title("1. 站点文件");
const REQUIRED = [
  "index.html",
  "content.js",
  "community-store.js",
  "community.js",
  "community.css",
  "mark.svg",
  ".nojekyll",
];
for (const f of REQUIRED) {
  if (exists(f)) C.ok(f + " 存在");
  else C.fail(f + " 缺失");
}

const indexHtml = stripBom(read("index.html"));
for (const ref of ["content.js", "community-store.js", "community.js", "community.css"]) {
  if (new RegExp("[\\\"']" + ref.replace(".", "\\.") + "(\\?v=\\d+)?[\\\"']").test(indexHtml)) {
    C.ok("index.html 引用了 " + ref);
  } else {
    C.fail("index.html 缺失对 " + ref + " 的引用");
  }
}
const scriptOrder = ["content.js", "community-store.js", "community.js"];
const positions = scriptOrder.map((s) => indexHtml.indexOf(s));
if (positions.every((p) => p > -1) && positions[0] < positions[1] && positions[1] < positions[2]) {
  C.ok("脚本加载顺序正确：content → store → community");
} else {
  C.fail("脚本加载顺序错误（应为 content.js → community-store.js → community.js）");
}
if (/\?v=\d+/.test(indexHtml)) C.ok("index.html 使用 ?v= 版本号缓存控制");
else C.warn("index.html 未见 ?v= 版本号，GitHub Pages 更新可能被缓存");

// ---------- 2. JS 语法 ----------
C.title("2. JavaScript 语法");
const JS_FILES = ["content.js", "community-store.js", "community.js"];
const sources = {};
for (const f of JS_FILES) {
  const code = stripBom(read(f));
  sources[f] = code;
  try {
    new vm.Script(code, { filename: f });
    C.ok(f + " 语法通过");
  } catch (e) {
    C.fail(f + " 语法错误：" + e.message);
  }
}

// ---------- 3. 产品治理约束 ----------
C.title("3. 产品治理约束");
const community = sources["community.js"] || "";

function functionBody(name, nextName) {
  const start = community.indexOf("function " + name + "(");
  if (start < 0) return "";
  const end = community.indexOf("function " + nextName + "(", start + 1);
  return community.slice(start, end < 0 ? community.length : end);
}

const experienceBody = functionBody("experience", "review");
if (!experienceBody) {
  C.fail("未找到 experience()（教师课程体验）");
} else {
  if (/checks\("tags"/.test(experienceBody)) C.ok("教师课程体验使用标签输入");
  else C.fail("教师课程体验未使用标签输入（checks(\"tags\")）");
  if (/textarea/i.test(experienceBody)) C.fail("教师课程体验出现自由文本框，违反标签制约束");
  else C.ok("教师课程体验没有自由文本框（标签制）");
}

const moderationBody = functionBody("moderation", "applyDecision");
if (!moderationBody) {
  C.fail("未找到 moderation()（审核流程演示）");
} else {
  if (/review-badge pending/.test(moderationBody)) C.ok("审核队列显示待审状态");
  if (/\b(item|entry)\.author\b|\.author\b/.test(moderationBody)) {
    C.fail("审核队列出现作者信息，违反「审核不穿透」");
  } else {
    C.ok("审核队列不展示作者信息（审核不穿透）");
  }
}

const allJs = Object.values(sources).join("\n");
if (/\bfetch\s*\(|XMLHttpRequest|new WebSocket/.test(allJs)) {
  C.fail("发现网络请求代码；当前原型为纯本机数据，增加联网前需同步更新本检查与说明");
} else {
  C.ok("未发现网络请求（纯本机原型）");
}

// ---------- 4. content.js 结构 ----------
C.title("4. content.js 数据结构");
let D = null;
try {
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  vm.runInContext(sources["content.js"], sandbox, { timeout: 2000 });
  D = sandbox.window.GBU_CONTENT;
} catch (e) {
  C.fail("content.js 执行失败：" + e.message);
}
if (!D) {
  C.fail("未导出 window.GBU_CONTENT");
} else {
  C.ok("window.GBU_CONTENT 已导出");
  const nav = Array.isArray(D.navigation) ? D.navigation : [];
  if (!nav.length) C.fail("navigation 为空");
  const ids = nav.map((n) => n.id);
  const dup = ids.filter((id, i) => ids.indexOf(id) !== i);
  if (dup.length) C.fail("navigation 存在重复 id：" + [...new Set(dup)].join(", "));
  else C.ok("navigation 共 " + nav.length + " 项，id 唯一");

  const groups = (D.navigationGroups || []).map((g) => g.id);
  const badGroups = nav.filter((n) => n.group !== "home" && !groups.includes(n.group));
  if (badGroups.length) C.fail("以下导航项的分组不存在：" + badGroups.map((n) => n.id).join(", "));
  else C.ok("导航分组引用有效");

  const highlightIds = (D.homeHighlights || []).map((h) => h.id);
  const badHighlights = highlightIds.filter((id) => !ids.includes(id) && id !== "home");
  if (badHighlights.length) C.fail("首页入口指向不存在的页面：" + badHighlights.join(", "));
  else C.ok("首页入口引用有效");

  const boardNames = (D.boards || []).map((b) => b.name);
  const badThreads = (D.boardThreads || []).filter((t) => !boardNames.includes(t.board));
  if (badThreads.length) C.fail("主题吧帖子指向不存在的吧：" + badThreads.map((t) => t.board).join(", "));
  else C.ok("主题吧帖子引用有效");

  const tagLists = ["topics", "scoreTopics", "paperReviewTags"];
  const missingTags = tagLists.filter((k) => !Array.isArray(D[k]) || !D[k].length);
  if (missingTags.length) C.fail("缺少标签列表：" + missingTags.join(", "));
  else C.ok("标签列表齐全（topics / scoreTopics / paperReviewTags）");

  const lifeCats = Array.isArray(D.lifeCategories) ? D.lifeCategories : [];
  if (lifeCats.length && lifeCats.every((c) => Array.isArray(c.tags) && c.tags.length)) {
    C.ok("生活区分类标签完整");
  } else {
    C.fail("生活区存在没有标签的分类");
  }
}

// ---------- 5. 版本号提醒 ----------
C.title("5. 版本号提醒");
try {
  const changed = execSync("git status --porcelain", { cwd: ROOT, encoding: "utf8" })
    .split("\n")
    .map((l) => l.slice(3).trim())
    .filter(Boolean);
  const assetChanged = ["content.js", "community.js", "community-store.js", "community.css"].some((f) =>
    changed.includes(f),
  );
  const indexChanged = changed.includes("index.html");
  if (assetChanged && !indexChanged) {
    C.warn("JS/CSS 有改动但 index.html 未改版本号：发布前请把对应 ?v=N 加 1");
  } else if (changed.length) {
    C.ok("版本号检查通过");
  } else {
    C.ok("工作区干净，无需检查版本号");
  }
} catch (e) {
  C.warn("git 不可用，跳过版本号检查");
}

// ---------- 汇总 ----------
console.log("\n" + "=".repeat(40));
if (failures) {
  console.log(`\x1b[31m失败 ${failures} 项\x1b[0m` + (warnings ? `，警告 ${warnings} 项` : ""));
  process.exit(1);
} else {
  console.log(`\x1b[32m全部检查通过\x1b[0m` + (warnings ? `，警告 ${warnings} 项` : ""));
}

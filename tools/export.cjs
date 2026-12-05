#!/usr/bin/env node
/**
 * GBU 同行 · 导出校园内网部署包
 *
 * 用法：node tools/export.cjs [输出目录]
 * 默认输出到 release/gbu-together/（已在 .gitignore 中忽略）
 *
 * 只复制站点运行所需文件，不含开发文档与工具。
 */
"use strict";

const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const OUT = path.resolve(ROOT, process.argv[2] || "release/gbu-together");

const FILES = [
  "index.html",
  "content.js",
  "community-store.js",
  "community.js",
  "community.css",
  "mark.svg",
  ".nojekyll",
];

let missing = 0;
for (const f of FILES) {
  if (!fs.existsSync(path.join(ROOT, f))) {
    console.error("缺少文件：" + f);
    missing++;
  }
}
if (missing) process.exit(1);

if (fs.existsSync(OUT)) fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

let bytes = 0;
for (const f of FILES) {
  const src = path.join(ROOT, f);
  fs.copyFileSync(src, path.join(OUT, f));
  const size = fs.statSync(src).size;
  bytes += size;
  console.log(`  ${f.padEnd(20)} ${(size / 1024).toFixed(1)} KB`);
}

console.log(`\n已导出：${OUT}`);
console.log(`共 ${FILES.length} 个文件，${(bytes / 1024).toFixed(1)} KB。`);
console.log("\n内网部署：把上述文件整体复制到内网 Web 目录即可，无需安装或构建。");
console.log("提示：若目标环境不支持 .nojekyll（仅 GitHub Pages 需要），可忽略该文件。");

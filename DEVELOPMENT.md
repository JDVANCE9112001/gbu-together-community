# 开发与维护指南

GBU 同行是一个**纯静态站点**：没有构建步骤、没有依赖、没有后端。仓库根目录就是 GitHub Pages 的发布目录，也是校园内网部署时直接复制的那一份文件。

---

## 快速开始

需要 Node.js（任意较新版本即可，仅用于本地预览与检查）。

```bash
# 本地预览（默认 http://127.0.0.1:8123/）
node tools/serve.cjs

# 提交前检查（语法、引用、治理约束、数据结构、版本号提醒）
node tools/check.cjs

# 浏览器冒烟测试（需要 Node 22+，自动查找 Edge / Chrome）
node tools/smoke.cjs
```

用 `package.json` 里的脚本也可以：

```bash
npm run serve
npm run check
npm run smoke
```

---

## 目录结构

| 路径 | 作用 |
| --- | --- |
| `index.html` | 唯一入口；按顺序加载 `content.js` → `community-store.js` → `community.js`，`?v=` 用于缓存控制 |
| `content.js` | 目录、导航分组、示例内容（帖子 / 课程 / 老师 / 主题吧 / 生活分类等） |
| `community-store.js` | 本机数据仓库：读写 `localStorage`（`gbu.community.v2`），提供 `get / update / export` |
| `community.js` | 路由、渲染、表单、审核流程演示等全部交互逻辑 |
| `community.css` | 独立视觉层 |
| `mark.svg` | 站点标记 |
| `tools/check.cjs` | 检查脚本（见下） |
| `tools/serve.cjs` | 本地预览服务器 |

---

## 开发规则

### 1. 改完 JS / CSS 要升版本号

`index.html` 用 `?v=N` 避免浏览器缓存旧文件。改动 `content.js`、`community-store.js`、`community.js` 或 `community.css` 后，把对应文件的 `?v=` 数字加 1。`tools/check.cjs` 会在忘记时给出警告。

### 2. 产品治理约束（会被检查脚本校验）

这些不是建议，是产品的一部分：

- **教师 / 课程体验只能用标签**：`experience()` 里禁止自由文本框，避免评价变成针对个人的攻击。
- **审核不穿透**：审核队列不展示作者信息，审核员只能看到匿名信息与内容本身。
- **纯本机原型**：当前版本不发起任何网络请求；接入云端存储时，需要同时修改 `community-store.js`、本检查脚本与本文档。

### 3. 数据边界

- 示例内容（`content.js`）与本机内容（`localStorage`）必须明确区分：示例带 `sample: true`，页面显示「示例」。
- 所有自建数据只存在访问者自己的浏览器，不跨设备、不共享。
- 未来接入云端时，保持 `community-store.js` 暴露的 `get()` / `update(fn)` 接口不变，替换内部实现即可，避免改遍全站。

### 4. 提交规范

提交信息用 `类型: 说明`，类型取：

- `feat` 新功能
- `fix` 修复
- `content` 内容更新（示例数据、文案）
- `docs` 文档
- `chore` 工程杂项（脚本、配置）

示例：`feat: 新增新生时间线页面`、`content: 补充课程经验示例`。

---

## 发布

### GitHub Pages（当前线上）

仓库根目录即发布目录。推送到 `main` 后，GitHub Pages 自动更新：

```bash
git add -A
git commit -m "feat: ..."
git push origin main
```

线上地址：<https://jdvance9112001.github.io/gbu-together-community/>

### 校园内网部署

没有构建产物。把仓库根目录下的这些文件复制到内网 Web 目录即可：

```
index.html  content.js  community-store.js  community.js  community.css  mark.svg
```

无需安装、无需 Node、无需数据库。也可以直接用脚本导出（输出到 `release/gbu-together/`，已 gitignore）：

```bash
node tools/export.cjs
```

---

## 检查脚本做了什么

`node tools/check.cjs` 依次检查：

1. 站点文件是否齐全、`index.html` 引用顺序是否正确；
2. 三个 JS 文件的语法（用 `vm` 编译，不执行）；
3. 产品治理约束（教师评价标签制、审核不穿透、无网络请求）；
4. `content.js` 数据结构自洽（导航 id、分组、首页入口、主题吧、标签列表）；
5. 改动 JS/CSS 后是否忘记升 `?v=`。

任一项失败会以非零状态退出，适合在提交前手动运行，也便于之后接入 CI。

---

## 浏览器冒烟测试

`node tools/smoke.cjs`（Node 22+）会启动本地服务与 headless 浏览器，跑一遍真实用户路径：

1. 首页标题、渲染、导航项、内容卡片、无横向溢出、本机存储可用；
2. 发布一条内容 → 进入详情页显示「待审核」→ 审核队列出现 → 通过审核 → 待审清零；
3. 390px 移动端无横向溢出、无控制台报错。

浏览器自动查找 Edge / Chrome；找不到时跳过（退出码 0）。可用 `EDGE_PATH` 指定路径。

---

## 持续集成（CI）

`.github/workflows/check.yml` 会在每次 push / PR 时运行 `node tools/check.cjs`。这是底线检查：语法、引用、治理约束、数据结构。浏览器冒烟测试依赖图形环境，暂不放进 CI，发布前在本机跑一次。


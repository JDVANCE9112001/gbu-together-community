# 架构说明

一句话：**三个脚本 + 一个 HTML 文件**，没有构建、没有框架、没有后端。理解下面四条，就能改这个站点。

---

## 1. 运行时结构

```
index.html
  ├─ content.js          → window.GBU_CONTENT（目录 / 分组 / 示例内容）
  ├─ community-store.js  → window.CommunityStore（本机数据仓库）
  └─ community.js        → IIFE：渲染、路由、表单、审核演示
        └─ 读写 community.css 定义的类名
```

`community.js` 整体是一个立即执行函数，不导出任何东西，也不污染全局（除了它自己挂的事件监听）。

---

## 2. 渲染流程

```
hash 变化 / 用户操作
  → render()
      ├─ 解析 location.hash → [section, ...path]
      ├─ 按 section 选择渲染函数：home / listing / read / boardPage / personal / moderation …
      └─ main.innerHTML = 渲染函数返回的 HTML 字符串
```

- `shell()` 只在启动时执行一次，写出侧栏、顶栏、`<main>`、弹窗容器。
- 事件全部挂在 `document` 上做**事件委托**，通过 `data-action` 分发（`like` / `save` / `compose` / `moderate-approve` …）。新增交互 = 在 HTML 里加 `data-action` + 在 click / submit 处理器里加分支。
- 所有用户可见文本都用 `esc()` 转义后再拼进 HTML。

---

## 3. 数据与存储

```js
window.CommunityStore = {
  get(),            // 返回当前 state（内存对象）
  update(fn),       // structuredClone → fn(next) → 写 localStorage → 返回是否成功
  export(),         // 导出 JSON
  available,        // 存储是否可用
};
```

- 存储键：`gbu.community.v2`。
- state 字段：`posts / replies / saved / liked / reactions / interests / followed / reviews / experiences / boards / moderationLog / profile / draft`。
- 示例内容（`content.js`）与本机内容（`store.posts`）**必须分开**：示例带 `sample: true`，页面显示「示例」；本机内容显示「本机发布」。`posts()` 把两者合并后按审批状态过滤。
- 审核状态字段：`reviewStatus`（`pending / approved / changes / rejected`）与 `reviewReason`。

> 接入云端存储时，保持 `get()` / `update(fn)` / `available` 三个接口不变，替换实现即可。注意：当前全站是**同步**调用，改成异步请求需要评估渲染时机。

---

## 4. 新增一个分区要改哪些地方

1. `content.js`：在 `navigation` 加一项（`id / label / short / description / group / icon`），必要时加分组；
2. `community.js`：`render()` 里加 section 分支；复用 `listing(id)`，或写专门的渲染函数；
3. 发布表单：`compose()` 的 `opts` 与 `fillExtra()` 按需加字段；
4. `community.css`：复用现有卡片/面板类名，通常不需要新样式；
5. `node tools/check.cjs`：确认导航、分组、引用仍然自洽。

---

## 5. 治理约束（代码即规则）

- 教师 / 课程体验：只能选标签，**不允许自由文本**（`experience()` 里没有 textarea）。
- 审核演示：待审队列**不显示作者**（审核不穿透）；先审后发。
- 当前版本**不发起网络请求**。

以上三条由 `tools/check.cjs` 自动校验，破坏规则会检查失败。

---

## 6. 已知技术债（有意保留，等真实需求再动）

- `community.js` 单文件约 72KB，所有渲染函数在同一个 IIFE 里；拆分需要先有测试（冒烟测试已覆盖主路径）。
- 模板用字符串拼接 + `innerHTML`，不是组件化方案；对小团队足够，但要注意转义纪律。
- 审核、权限、匿名追溯都是**演示**，没有服务端；真实上线前必须换成服务端实现（见 `PRODUCT-NEXT.md`）。
- `localStorage` 有容量上限，图片等二进制内容不应存进去。

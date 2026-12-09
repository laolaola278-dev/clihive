<div align="center">

<img src="build/icon.png" alt="clihive" width="96" height="96" />

# clihive

### 多个 CLI，一个窗口。每条消息都可追踪。

**Claude Code、Codex、opencode 并排运行，一个调度器同时指挥它们。**<br />
把你用的所有 CLI Agent 放进同一个平铺窗口，通过共享记录互相看到彼此的工作。<br />
每次投递都有追踪，你总能回答：*那个窗格真的收到了吗？*

<p>
  <a href="https://github.com/laolaola278-dev/clihive/releases/latest"><img src="https://img.shields.io/github/v/release/laolaola278-dev/clihive?label=release&labelColor=555555&color=111111" alt="release" /></a>
  <a href="https://github.com/laolaola278-dev/clihive/stargazers"><img src="https://img.shields.io/github/stars/laolaola278-dev/clihive?label=stars&labelColor=555555&color=111111" alt="stars" /></a>
  <a href="https://github.com/laolaola278-dev/clihive/releases"><img src="https://img.shields.io/github/downloads/laolaola278-dev/clihive/total?label=downloads&labelColor=555555&color=111111" alt="downloads" /></a>
  <img src="https://img.shields.io/badge/license-MIT-111111?labelColor=555555" alt="license" />
</p>
<p>
  <img src="https://img.shields.io/badge/Windows-0078D6?logo=windows&logoColor=white" alt="Windows" />
  <img src="https://img.shields.io/badge/Node.js%20%E2%89%A5%2020-339933?logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Electron-47848F?logo=electron&logoColor=white" alt="Electron" />
  <img src="https://img.shields.io/badge/xterm.js-111111?logo=windowsterminal&logoColor=white" alt="xterm.js" />
</p>

<a href="https://github.com/laolaola278-dev/clihive/releases/latest">下载</a> ·
<a href="#-快速开始">文档</a> ·
<a href="SCREENSHOTS.md">截图</a> ·
<a href="#-插件集合配置">插件</a> ·
<a href="#-http-api">API</a> ·
<a href="TESTING.md">测试</a> ·
<a href="README.md">English</a> ·
<b>简体中文</b>

<br />
<br />

<img src="screenshots/01-main-interface.png" alt="clihive 主界面" width="900" />

</div>

---

> **一个面向 CLI Agent 的工作区多路复用器。** 一个窗口容纳多个小型 CLI 窗格，右侧可隐藏的调度窗口
> 同时与所有窗格对话并协调它们的工作。每条消息都会落到任何窗格都能读取的共享记录中，每次投递都会被追踪。

在终端之上，clihive 还运行**托管 Agent**：`codex`、`claude` 和 `opencode` 通过各自的结构化 CLI 接口驱动
（不是模拟键盘），在持久化的任务上工作，带有权限边界、持久消息队列和操作员审核关卡。

<table>
<tr>
<td width="50%" valign="top">

#### 🖥️ 手动模式
你的原生终端窗格。真实 PTY，跑你的 shell 或任意 Agent CLI，由你亲自操作。

</td>
<td width="50%" valign="top">

#### 🤖 托管模式
无头运行的 Agent，任务持久化，有权限边界、预算和审核关卡，由 hive 统一编排。

</td>
</tr>
</table>

<p align="center"><i>两种模式，一个窗口。</i></p>

---

## 📑 目录

- [✨ 功能亮点](#-功能亮点)
- [📸 界面预览](#-界面预览)
- [🚀 快速开始](#-快速开始)
- [🪟 窗口布局](#-窗口布局)
- [📬 投递：消息如何真正到达窗格](#-投递消息如何真正到达窗格)
- [🤝 托管协作](#-托管协作)
- [🧩 插件](#-插件集合配置)
- [🐝 `hive` CLI](#-hive-cli在窗格内)
- [👑 主导 Agent 与项目交接](#主导-agent-与项目交接)
- [🧠 调度器](#-调度器)
- [⚡ 快捷键](#-快捷键)
- [🔌 HTTP API](#-http-api)
- [🧪 测试](#-测试)
- [📁 项目结构](#-项目结构)
- [🔒 安全说明](#-安全说明)

---

## ✨ 功能亮点

| | 功能 | 说明 |
|:---:|---|---|
| 🧱 | **CLI 窗格网格** | 每个窗格都是真实的 PTY（你的 shell，或 `claude` / `codex` 这类 Agent CLI）。窗格自动平铺，聚焦的窗格带琥珀色边框。 |
| 🎨 | **按 CLI 适配** | 识别 codex、claude、gemini、qwen、aider、opencode、cline、amp、goose、dsh、shell、node、python，并为每种 CLI 配好徽章、强调色和安全的默认投递方式。 |
| 🤖 | **托管 Agent** | codex / claude / opencode 通过结构化 CLI 无头运行，一次一个任务，在权限边界内执行，结果以校验过的 JSON 返回。 |
| 💡 | **关键字段高亮** | 共享记录高亮 `from` / `to`；追踪行里承载关键信息的字段（paneId、target、channel、ok、held、reason）会发光。 |
| 🧠 | **可隐藏的调度器** | `Ctrl/Cmd+J` 呼出，可对单个窗格或整个 hive 说话。手动转发，或接入 OpenAI 兼容模型自动协调。 |
| 💬 | **窗格间对话** | 在任意窗格内 `hive send --to all "..."` 或 `--to p3`，所有窗格共享同一份记录。 |
| 🔍 | **投递追踪** | 发送 → 扇出 → 投递 → 确认，记录为 JSONL。写明走的通道、目标，以及是否送达。 |

<details>
<summary><b>展开：按 CLI 适配的细节</b></summary>

<br />

hive 通过命令行识别每个窗格运行的 CLI（`src/server/cli-profiles.js`）。窗格会戴上该 CLI 的徽章和强调色，
并自动选择安全的投递默认值：把 stdin 当作提示词读取的程序可以使用 `stdin` 投递（输入的行以 CR 结尾，
这样 Windows ConPTY 才会真正把它交给子进程）；shell 和未知工具则使用不会破坏现场的 `display` 绘制。
全屏 TUI（如交互式 codex/claude 会话）**永远不会**被喂入模拟按键，请把它们作为[托管 Agent](#-托管协作) 来编排。

托管 Agent 通过 `codex exec --json`、`claude -p --output-format stream-json` 运行。任务跨重启持久化，
"完成"只意味着*等待审核*，由操作员带证据批准。

</details>

---

## 📸 界面预览

> 以下截图均由 [`scripts/screenshots.mjs`](scripts/screenshots.mjs) 从**真实运行中的界面**截取
> （无头 Chromium 驱动一个带真实 PTY 的 `HiveServer`），不是设计稿。用 `npm run screenshots` 可重新生成。

| 主界面（默认琥珀石墨） | 调度器展开 + 真实投递回执 |
|:---:|:---:|
| ![主界面](screenshots/01-main-interface.png) | ![琥珀主题](screenshots/02-theme-amber.png) |

<p align="center"><b>四种主题</b>（同一真实场景）</p>

| Matrix | Void | Neon |
|:---:|:---:|:---:|
| ![Matrix](screenshots/03-theme-matrix.png) | ![Void](screenshots/04-theme-void.png) | ![Neon](screenshots/05-theme-neon.png) |

| 窗格内的 hive CLI（`hive whoami`） | 协作面板 |
|:---:|:---:|
| ![窗格内 CLI](screenshots/09-pane-hive-cli.png) | ![协作](screenshots/06-collab-panel.png) |

| 命令面板（Ctrl+K） | 活动追踪抽屉 |
|:---:|:---:|
| ![命令面板](screenshots/07-command-palette.png) | ![追踪抽屉](screenshots/08-trace-drawer.png) |

<p align="center"><b>桌面应用</b>（打包 exe 的真实窗口）</p>

<p align="center"><img src="screenshots/10-desktop-app.png" alt="桌面应用" width="820" /></p>

---

## 🚀 快速开始

### 方式 A：下载 Windows 应用

1. 到 **[Releases](https://github.com/laolaola278-dev/clihive/releases/latest)** 下载最新版本：
   | 文件 | 类型 |
   |---|---|
   | `clihive.Setup.<版本>.exe` | 安装版：可选安装目录，自动创建桌面和开始菜单快捷方式 |
   | `clihive.<版本>.exe` | 便携版：免安装，双击运行 |

   > GitHub 会把本地文件名里的空格写成点，所以 Release 上是 `clihive.Setup.0.1.0.exe`
   > 这样的名字；下载下来直接双击即可。
2. 确保系统 `PATH` 上有 **Node.js ≥ 20**，exe 会用系统 Node 启动内置服务。
3. 双击运行。

> [!TIP]
> 如果 Windows SmartScreen 提示"未知发布者"，点"更多信息"→"仍要运行"即可。

### 方式 B：从源码运行

```bash
git clone https://github.com/laolaola278-dev/clihive.git
cd clihive
npm install
npm start
```

然后打开终端里打印的 URL（`http://127.0.0.1:7420/?token=…`），用 **+ CLI pane** 按钮新建窗格。
追踪文件位于 `~/.clihive/trace.jsonl`。

### 📦 桌面应用（Windows exe）

```bash
npm run desktop     # 开发模式运行 Electron 外壳
npm run build       # 打包：dist/clihive Setup 0.1.0.exe（安装版）+ dist/clihive 0.1.0.exe（便携版）
```

exe 是一个很薄的 Electron 外壳：它用你系统上的 Node.js（≥ 20，并带有对应的 `node-pty` 预编译包）启动服务，
再在原生窗口里打开界面。关闭窗口会结束服务以及它启动的所有 Agent。自带的 `bin/hive` 会加到服务的 `PATH` 上，
所以无需全局 npm 安装，窗格里也能直接用 `hive`。

<details>
<summary><b>🎯 应用图标</b></summary>

<br />

`icon.ico` 是嵌入便携版和安装版的 Windows 图标；`build/icon.png`（512×512）是原始图稿。
要更换图标，覆盖 `build/icon.png` 后重新构建：

```bash
npm run icon         # build/icon.png -> icon.ico（16/32/48/64/128/256，PNG 压缩）
npm run verify:icon  # 验证构建出的 exe 确实带有 icon.ico 的图稿
npm run build        # 用新图标重新打包
```

`npm run icon` 的缩放步骤需要 Windows PowerShell（`System.Drawing`）；`icon.ico` 容器本身由一个无依赖的
Node 脚本组装。`npm run verify:icon` 会在 exe 二进制中搜索 `icon.ico` 里的 PNG 字节序列，
因此能区分"我们的图标"和 Electron 默认图标，而不只是检查构建警告是否消失。

</details>

---

## 🪟 窗口布局

```
┌─────────────────────────── titlebar 36px ────────────────────────────┐
├──────────┬───────────────────────────────────┬───────────────────────┤
│          │  toolbar: + pane · mode · ⌘K · ⟳  │ Fleet · 3             │
│  sidebar │                                   │  ● p1 cli-1  working →│
│  240px   │   ┌──────────┐   ┌──────────┐     │  ● p2 cli-2  idle    →│
│workspaces│   │  cli-1   │   │  cli-2   │     │  ● p3 cli-3  2 unread→│
│          │   ├──────────┤   ├──────────┤     ├───────────────────────┤
│          │   │  cli-3   │   │  cli-4   │     │ Orchestrator          │
│          │   └──────────┘   └──────────┘     │ (chat|shared|trace)   │
│          │        hero terminal grid         ├───────────────────────┤
│          │                                   │ composer → all panes  │
├──────────┴───────────────────────────────────┴───────────────────────┤
│  activity trace drawer (Ctrl+Shift+T)                                │
└──────────────────────────────────────────────────────────────────────┘
```

布局以终端为主角，把其余界面元素推到边缘：

| 区域 | 说明 |
|---|---|
| **标题栏**（36px） | 工作区名称、实时状态（`N 运行中`、`N 需要你`，仅在非零时显示，点击跳到对应窗格）和连接状态。 |
| **侧边栏**（240px） | 只放工作区。工作区是主网格上的*视图过滤器*：切换后只显示该工作区的窗格，新建的窗格落在当前工作区。工作区行上的红点表示其中有窗格在等你。可用 `Ctrl/Cmd+B` 折叠。 |
| **主区域** | 窗格网格。聚焦的窗格带钢蓝色顶边和光晕，不用看标签也能找到。窗格响应式平铺。 |
| **任务控制面板**（右侧，326px） | **Fleet** 名单位于调度器对话上方：每个窗格一行，带状态点、等宽字体的活动行和 `→` 跳转。需要关注的行排在最前。Fleet 始终覆盖**所有**工作区，需要输入的窗格不会被过滤器藏起来。其他标签页：共享记录和活动追踪（可过滤）。 |
| **命令面板**（`Ctrl/Cmd+K`） | 对命令和窗格做模糊搜索：新建窗格、切换主题、开关面板、跳转到窗格。 |
| **追踪抽屉**（`Ctrl/Cmd+Shift+T`） | 底部的完整事件流。 |

**Fleet 状态点：** 🟠 工作中 · 🟢 空闲 · ⚪ 已退出 · 🔴 需要你

### 🎨 颜色语法

只有两种强调色，状态一眼可辨：

- 🟠 **琥珀色**：活跃 / 动作 / 需要注意（运行点、主按钮、光标、未读计数）
- 🔵 **钢蓝色**：导航 / 聚焦（聚焦窗格边缘、当前标签、链接、焦点环）

其余一律是温暖的石墨色。唯一刻意的例外是*身份*：每个被识别的 CLI 用自己的品牌色绘制窗格徽章和 ID
（codex 绿、claude 珊瑚、gemini 蓝、qwen 紫……）。身份色从不表示状态，状态只用琥珀/钢蓝。

### 🖌️ 外观

点标题栏里的 ⚙ 按钮（或命令面板里的 `Appearance settings`）打开设置。选择保存在 `localStorage` 中，刷新后保留：

| 设置 | 选项 |
|------|------|
| **主题** | `Amber graphite`（默认，温暖中性）· `Matrix`（荧光绿 `#00FF41` + 青色）· `Void`（无彩近黑）· `Neon`（赛博朋克：深紫底上的热品红 `#FF2E9A` + 电光青，渐变焦点环，脉冲主按钮） |
| **背景图片** | 导入任意不超过 8 MB 的图片，以 data URL 保存。面板变为半透明，图片可透出。 |
| **图片适应** | `Fill`（覆盖，裁到窗口）· `Fit whole image`（完整显示，适合 16:9 壁纸）· `Stretch`（拉伸） |
| **图片强度** | 图片透过界面的程度（0–70%） |
| **CRT 扫描线** | 整个窗口覆盖 1px 扫描线 |
| **发光效果** | 运行点、聚焦窗格边缘的轻微光晕，以及（Matrix 主题下）缓慢的 CRT 闪烁；遵循 `prefers-reduced-motion` |

切换主题会实时重绘所有已打开终端的配色，不需要重启窗格。

---

## 📬 投递：消息如何真正到达窗格

这是最关键的部分，所以写得很明确。每个窗格有两种模式之一，在创建时指定，或由识别出的 CLI 类型*自动*决定：
Agent CLI（codex、claude、gemini……）默认 `stdin`，因为那里就是它们读提示词的地方；shell、解释器和未知工具
默认 `display`，因为写进它们 stdin 的任何内容都会被执行。

| 模式 | 发生什么 | 适用场景 |
|------|----------|----------|
| `display` *（shell 和未知工具的默认值）* | 消息被**绘制到窗格的视口里**。子进程完全不受影响，普通 shell 不会去执行这段文字。 | shell、REPL，以及任何把 stdin 当命令的程序 |
| `stdin` *（已识别 Agent 的默认值）* | 消息被**输入到进程的 stdin**，以平台对应的回车结尾：Windows 上是 CR（ConPTY 会缓冲输入直到遇到 CR，单独的 LF 永远到不了子进程），POSIX 上是 LF。 | 把 stdin 当作提示词读取的程序 |

> [!TIP]
> 要和 codex/claude 进行*结构化*对话，根本不要往它们的 TUI 里输入，把它们注册为[托管 Agent](#-托管协作)，
> 让 hive 用持久队列和回执驱动它们的无头 CLI 接口。

两种模式都会把消息排进队列供**拉取**：窗格内执行 `hive inbox` 会返回消息并确认。这次拉取就是确认：
它证明 Agent 确实读到了消息，即使推送到达时它正在一个回合中间。

<details>
<summary><b>🛡️ 不会在全屏应用上乱画</b></summary>

<br />

`display` 消息会被绘制到窗格视口里。这对 shell 是安全的，但全屏 TUI（codex、claude、vim、less）
独占屏幕，按绝对光标位置重绘，而且只重绘变化过的单元格。写进它缓冲区的外来文字会作为残影留在屏幕上，
和它自己的画面交织在一起，看起来就像工具的内容自己叠在了一起。

所以 hive 会跟踪每个窗格输出流开启的终端模式（`src/server/output-modes.js`），在备用屏幕激活时**暂存**
`display` 消息，等应用交还屏幕的那一刻再绘制。有消息在等待时，窗格头部显示 `◈ N held`，
投递追踪记录 `held: true` 和 `reason: "alternate-screen"`。期间不会丢任何东西：消息在共享记录里、
在面板里，也可以用 `hive inbox` 拉取。

模式状态是从字节流重建的，而不是从浏览器的终端对象读取。因为在 Windows 上 PTY 通过 ConPTY 运行，
ConPTY 会自己吃掉子进程的 `?1049h` 并渲染 TUI，所以客户端缓冲区类型永远不会报告"alternate"。

</details>

<details>
<summary><b>🎯 每个字节只绘制一次</b></summary>

<br />

窗格输出通过两条路径到达窗口：实时广播，以及响应订阅的回滚重放。如果没有共享坐标，两条路径会把同样的字节画两遍：
shell 出现重复行，TUI 一帧糊在另一帧上。因此每一帧都携带它在窗格字符流中的 `[from,to)` 范围，窗口每个字节只画一次，
重放会**重置并重绘**而不是追加。如果应用在窗口打开之前就进入了备用屏幕，重放还会带上模式前导，
这样查看器不会停在普通缓冲区上接收绝对定位的帧。

窗格以网格实际显示的尺寸创建，所以 TUI 不会先按一种尺寸画开场帧、再按另一种尺寸重画。

</details>

---

## 🤝 托管协作

这是双模式的核心：上面的终端窗格保持手动，**托管 Agent** 则带着终端无法提供的保证去完成真实工作。
托管 Agent 是 hive 通过结构化 CLI 驱动的无头 codex/claude/opencode 进程，从不向 TUI 发送按键。

| 保证 | 实现方式 |
|---|---|
| 🔐 **权限边界** | 有效权限 = Agent 配置与本次运行配置的交集，默认只读。模型生成的任务永远不能提升权限。被拒绝时会产生 `permission_denied` 事件，Agent 必须报告自己被阻塞。 |
| 💾 **状态持久化** | Agent / 运行 / 任务 / 消息 / 回执 / 交接记录都保存在 `~/.clihive/collab` 下带校验和的 JSONL 日志里（每次写入都做 CAS）。重启后，进行中的任务恢复为 `uncertain`；重试需要操作员确认先前的进程已停止、副作用已审查。 |
| ✅ **审核关卡** | 报告 `done` 的任务进入 `awaiting_review`，永远不会直接 `completed`。操作员带证据批准或说明原因拒绝。Agent 间消息是持久的（至少一次），随接收方的下一回合送达；消息回合由服务自动审核。 |
| ⏱️ **预算** | 每次运行的上限：并发、决策数、Agent 回合、任务/运行超时、交接深度、每回合消息数。耗尽时以 `budget-exhausted:<limit>` 问题暂停运行，而不是继续消耗。 |
| 🎛️ **操作入口** | 右侧面板的 **⚙ collab** 标签（注册 Agent、启动运行、暂停/取消、批准/拒绝任务、回答阻塞问题、实时 Agent 事件流），以及下方的 `hive` CLI。可选的规划器（需要模型端点）会把目标拆成 ≤12 个任务，带可观察的验收标准和一个独立的验证任务。 |

### 适配器（已用真实 CLI 验证）

只有 codex、claude 和 opencode 被*适配*；其他 CLI 只被*识别*用于样式（窗格徽章 / 颜色 / 默认投递模式），不能被托管。

| CLI | 验证版本 | 调用方式 |
|---|---|---|
| **codex** | `codex-cli 0.160.0` | `codex exec --json --skip-git-repo-check -C <cwd> --sandbox <profile> --output-schema <file>`，提示词走 stdin，用 `codex exec resume <SESSION_ID> -` 恢复会话 |
| **claude** | `claude 2.1.287 (Claude Code)` | `claude -p --verbose --output-format stream-json --json-schema <inline>`，只读用 `--permission-mode plan`，工作区写入用 `acceptEdits` + 显式 `--allowedTools`，`--add-dir <cwd>`，`--resume <id>` |
| **opencode** | `opencode 1.18.34` | `opencode run --pure --format json --agent plan\|build --dir <cwd> [-m provider/model] [-s <session>]`，提示词走 stdin |

<details>
<summary><b>展开：opencode 细节、硬性规则与未适配的 CLI</b></summary>

<br />

**opencode** **没有结构化输出参数**，所以结果约定写在提示词里，由适配器从最终消息中提取 JSON 对象
（裸 JSON、代码块包裹或夹在文字中都可以），服务端再校验结构。权限由 opencode 自己通过
`OPENCODE_CONFIG_CONTENT` 强制执行（只读：禁止 edit/bash/webfetch；工作区写入：允许 edit/bash；
`external_directory` 始终禁止；从不传 `--auto`）。注册时用 `hive agents add opencode --model provider/model`：
opencode 内置的默认模型在部分机器上会被拒绝，请选一个你能用的模型。注意：在工作区写入模式下，opencode 的 bash
工具不受路径限制（与 claude 的 Bash 信任级别相同）。

**硬性规则：** 提示词只走 stdin，不经 shell 解释，不使用任何 danger/bypass/approve-for-me 参数，
未知权限配置一律降级为只读。codex 和 claude 通过了真实的端到端验收
（2026-10-07，[`docs/acceptance-real-2026-10-07.md`](docs/acceptance-real-2026-10-07.md)）；
opencode 通过了它自己的验收（[`docs/acceptance-opencode-2026-10-07.md`](docs/acceptance-opencode-2026-10-07.md)），限制条件见该文档。

**未适配：**
- **cline**：本机装有 3.0.62，但它的无头运行需要在本机重新认证，因此无法验证；`--json` / `-p` / `--id` / `--auto-approve` 参数存在，但在本机未经验证。
- **zcode**：未安装，接口未知。

两者分别只被识别为普通窗格（cline）或未知 CLI（zcode）。

</details>

---

## 🧩 插件（集合配置）

一个插件就是 `~/.clihive/plugins/` 下的一个 JSON 文件。放进去后，**所有托管 CLI**（统领 Agent 和其他所有 Agent）
在下一回合自动获得它。无需另建 Agent：skill 和 Agent 提示词会直接注入 hive 已经在构建的回合提示词中。

```json
{
  "name": "review-buddy",
  "version": "1.0.0",
  "description": "所有 agent 的共享习惯",
  "skills": [
    { "name": "triage", "prompt": "先复现再修复；先写失败的测试。" },
    { "name": "small-diffs", "prompt": "倾向最小 diff；一次改动只关注一件事。" }
  ],
  "agentPrompt": "总结中的每个结论都要引用 file:line 证据。",
  "historyTurns": 5,
  "providers": []
}
```

| 字段 | 作用 |
|---|---|
| `skills` | 命名的提示词片段，注入为 `## Skills` 段。 |
| `agentPrompt` | 额外指导，注入为 `## Additional guidance` 段。 |
| `historyTurns` | 该 Agent *自己*最近多少条任务结果随行注入为 `## Your own recent history`（本地历史 → 继续开发：Agent 从上次停下的地方继续，而不是冷启动）。 |
| `providers` | `[]`（或省略）对*每一个* CLI 生效；`["codex","claude"]` 只作用于这些 CLI。这就是统领 CLI + 多 CLI 的适配：一条集合配置，按 CLI 过滤。 |

校验是严格的（拒绝未知字段，损坏的文件会让启动直接失败），插件只有通过校验才会落盘。

```bash
hive plugins                        # 列出当前生效的插件
hive plugins show review-buddy      # 查看完整定义
hive plugins add my-plugin.json     # 校验 + 安装
hive plugins remove review-buddy
```

也可以走 HTTP：`GET/POST /api/plugins`、`GET/DELETE /api/plugins/:name`（使用操作员 token，与托管 API 其他部分相同）。

> [!NOTE]
> **跨运行继续开发。** `hive runs continue <runId> <objective> --agents <ids> [--plan|--tasks-file f]`
> 会用旧运行中已完成任务的结果创建一个新运行：每个新任务的指令都带上 `## Prior work this run continues` 前缀，
> 列出每个已完成任务产出了什么。上面的按 Agent 历史注入负责 *Agent 级*记忆，这个则衔接 *运行级*上下文。

---

## 🐝 `hive` CLI（在窗格内）

每个窗格创建时都带有 `CLIHIVE_URL`、`CLIHIVE_TOKEN`、`CLIHIVE_PANE_ID`，并且 `hive` 已在 `PATH` 上，
所以窗格内无需任何设置：

```bash
hive whoami                      # 我是哪个窗格
hive panes                       # 窗口里还有谁
hive send --to all "build green" # 广播给其他所有窗格
hive send --to p2 "take the API" # 发给某一个窗格
hive ask "who is free?"          # 和调度器对话
hive inbox                       # 读取 + 确认发给我的消息
hive read                        # 本窗口的共享记录
hive trace --message msg_xxx     # 某条消息实际是怎么传的
hive trace --prefix msg.         # 实时查看消息生命周期
```

**协作命令**（托管 Agent，持有 token 即可在任何地方使用）：

```bash
hive capabilities                        # 本机真正可用的托管 CLI
hive agents                              # 列出托管 Agent 及状态
hive agents add codex --label review --cwd C:\repo --permission read-only
hive agents add opencode --model openrouter/deepseek/deepseek-chat --cwd C:\repo
hive agents add claude --label lead --cwd C:\repo --role lead   # 每个项目目录一个主导 Agent
hive run "audit the auth module" --agents agt_x,agt_y --plan --criteria "no secrets logged"
hive run "fix issue 42" --agents agt_x --tasks-file tasks.json
hive runs                                # 列出；还有：pause|resume|cancel <runId>|respond <runId> <text>
hive tasks --run run_x                   # 列出；还有：show <id>
hive tasks review <id> --approve --evidence "tests green, diff reviewed"
hive tasks review <id> --reject --reason "missed the edge case in X"
hive tasks cancel <id> --reason "obsolete"
hive tasks retry <id> --reason "process confirmed stopped" --stopped --reviewed
hive handoff --run <runId> "窗格管理器已完成；总线还需要更多测试"
```

### 主导 Agent 与项目交接

同一项目目录下可以有一个 Agent 带 `--role lead`。它的职责是**延续性**，也是让**新**会话能接着上次停下的地方继续的关键：

| 机制 | 行为 |
|---|---|
| **交接任务** | `hive handoff --run <runId> <上下文...>` 会给该运行的主导 Agent 排一个一次性任务。主导 Agent 写出摘要（其 `result.summary`）写入 `handoffs` 日志，以工作目录（`cwdKey`）为键。 |
| **跨会话、跨 CLI 的连续性** | 每个托管 Agent 的回合都会读取其工作目录下最新的交接记录并注入提示词，所以同一项目中新启动的 Agent 能从上一个会话停下的地方继续——即使上一个 CLI 已经不存在。`hive runs continue` 还会额外桥接此前已完成任务的摘要。 |
| **CLI 不可用时接管** | 如果某任务的执行者不可用，调度泵会在派发前把它改派给主导 Agent（或下一个可用的同伴）。 |

---

## 🧠 调度器

| 模式 | 行为 |
|---|---|
| **manual** *（默认）* | 你输入的内容原样转发给指定的窗格。零配置。 |
| **model** | 启动前设置 `CLIHIVE_BASE_URL`、`CLIHIVE_API_KEY`、`CLIHIVE_MODEL`。模型能看到窗格名单和共享记录，并以 `{"say": "...", "actions": [{"to": "p2", "kind": "task", "text": "..."}]}` 回复，这些动作会分发到对应窗格。 |

---

## ⚡ 快捷键

| 按键 | 动作 |
|------|------|
| <kbd>Ctrl/Cmd</kbd> + <kbd>K</kbd> | 命令面板（命令 + 跳转到窗格） |
| <kbd>Ctrl/Cmd</kbd> + <kbd>J</kbd> | 显示 / 隐藏调度器窗口 |
| <kbd>Ctrl/Cmd</kbd> + <kbd>B</kbd> | 显示 / 隐藏工作区侧边栏 |
| <kbd>Ctrl/Cmd</kbd> + <kbd>Shift</kbd> + <kbd>T</kbd> | 显示 / 隐藏活动追踪抽屉 |
| <kbd>Enter</kbd>（在输入框中） | 发送 |
| <kbd>Shift</kbd> + <kbd>Enter</kbd> | 换行 |
| <kbd>Esc</kbd> | 关闭命令面板 / 设置弹窗 |

---

## 🔌 HTTP API

所有路由只监听本机回环地址，并需要启动时生成的 token（`Authorization: Bearer`、`?token=` 或 `x-clihive-token`）。
`hive` CLI 就是这些接口的一层薄封装。

<details>
<summary><b>消息、窗格与追踪</b></summary>

<br />

| 路由 | 方法 | 用途 |
|------|------|------|
| `/api/send` | POST | 发布消息；返回 `messageId` + 每个目标的投递回执 |
| `/api/inbox?pane=p1[&peek=1]` | GET/POST | 取出（或只查看）窗格的待处理消息；取出时发出 `msg.ack` |
| `/api/transcript[?pane=p1][&limit=50]` | GET | 共享记录，整个 hive 或单个窗格 |
| `/api/panes` | GET / POST | 列出窗格 / 新建窗格（`{command,args,cwd,deliveryMode,label}`） |
| `/api/panes/:id` | DELETE | 关闭窗格 |
| `/api/trace[?message=][?prefix=][?limit=200]` | GET | 追踪事件：全部 / 某条消息 / 某类前缀 |
| `/api/delivery?message=msg_xxx` | GET | 完整投递报告：推送、确认、通道、原因 |
| `/api/orchestrator[?limit=100]` | GET | 调度器状态 + 最近回合 |
| `/api/orchestrator/ask` | POST | `{text, to}`：转发或询问模型 |
| `/api/status` | GET | URL、窗格数、调度器模式、客户端数、追踪路径、协作存储状态 |

</details>

<details>
<summary><b>托管协作</b></summary>

<br />

| 路由 | 方法 | 用途 |
|------|------|------|
| `/api/agents/capabilities` | GET | 真实探测：每个提供方解析到的可执行文件 + 版本 |
| `/api/agents` | GET / POST | 列出 / 注册托管 Agent（`{provider,label,cwd,permissionProfile}`） |
| `/api/agents/:id/messages` | POST | 持久的 Agent 间消息（202；随该 Agent 的下一回合送达） |
| `/api/runs`、`/api/runs/:id` | GET / POST | 列出 · 查看 / 创建（`plan:true` 使用模型规划器） |
| `/api/runs/:id/state`、`/api/runs/:id/respond` | POST | 暂停 · 恢复 · 取消 / 回答被阻塞运行的问题 |
| `/api/runs/:id/tasks`、`/api/tasks[/:id]` | GET / POST | 列出 · 添加 / 查看任务（含回执） |
| `/api/runs/:id/handoff` | POST | 让该运行的主导 Agent 写一份项目交接摘要（`{summary, activity?}`） |
| `/api/tasks/:id/review`、`/cancel`、`/retry` | POST | 批准（带 `evidence`）或拒绝 / 取消 / 重试（需确认进程已停止且副作用已审查） |
| `/api/plugins`、`/api/plugins/:name` | GET / POST / DELETE | 列出 · 安装 / 查看 · 删除插件 |

</details>

<details>
<summary><b>WebSocket 协议（<code>/ws</code>）</b></summary>

<br />

| 方向 | 帧类型 |
|---|---|
| **服务端 → 窗口** | `hello`、`pane.list`、`pane.created`、`pane.data`、`pane.exit`、`message`、`delivery`、`trace`、`orch.reply`，以及（协议 v2，向后兼容新增）`agent.update`、`task.update`、`run.update`、`agent.event` |
| **窗口 → 服务端** | `pane.create`、`pane.input`、`pane.resize`、`pane.kill`、`pane.subscribe`、`message.send`、`orch.ask` |

</details>

---

## 🧪 测试

详细的测试指南见 **[TESTING.md](TESTING.md)**。

| 命令 | 验证内容 |
|---|---|
| `npm test` | 单元 / API 测试，包括协作（使用假 CLI，属于模拟，**不能**证明真实协作） |
| `node scripts/smoke.mjs` | 用真实 PTY 端到端：发送、投递、确认、stdin 读取 |
| `node scripts/verify-ui.mjs` | 在 Chromium 中驱动真实窗口（包括协作面板） |
| `npm run check` | 解析每个源文件 |
| `node scripts/acceptance-real.mjs` | **真实** codex + claude 运行；写入 `.artifacts` 证据（需要两个 CLI 都已登录） |
| `node scripts/acceptance-opencode.mjs <provider/model>` | **真实** opencode 运行（需要一个可用的 opencode 模型） |

> [!IMPORTANT]
> 模拟测试和真实验收是刻意分开报告的。最新的真实 CLI 记录（包括失败的第一次尝试）见
> [docs/acceptance-real-2026-10-07.md](docs/acceptance-real-2026-10-07.md)。

<details>
<summary><b>📋 测试覆盖详情</b></summary>

<br />

**单元测试（当前 208 个）**

| 文件 | 覆盖内容 |
|---|---|
| `agent-adapters.test.js` | codex/claude 适配器参数生成、事件归一化、结果解析 |
| `agent-opencode.test.js` | opencode 适配器权限环境、JSON 提取容错、真实进程模拟 |
| `agent-jsonl.test.js` | JSONL 解析器边界情况、不完整行处理 |
| `agent-resolve-cli.test.js` | CLI 可执行文件解析、npm shim 处理、Windows 路径 |
| `bus.test.js` | 消息总线扇出、投递、确认、持久化 |
| `cli-profiles.test.js` | CLI 识别、徽章颜色、默认投递模式 |
| `collaboration-*.test.js` | 协作状态机、校验、存储 CAS、服务调度、结果解析 |
| `desktop-shell.test.js` | Electron 主进程静态检查：用到的 Node 内置模块必须 require、`os.homedir()` 必须有 `os` 导入、窗格默认 cwd 必须是用户主目录 |
| `output-modes.test.js` | 终端模式追踪、备用屏幕检测 |
| `plugins.test.js` | 插件校验、按 CLI 过滤、注册表读写、注入真实派发提示词、历史回合、`continueRun`、HTTP API |
| `project-priority.test.js` | 项目指令优先于 CLI Agent 提示词与插件建议（三种 CLI × 插件开关，并校验注入位置） |
| `protocol.test.js` | 消息格式、校验、序列化 |
| `tracer-orchestrator.test.js` | 追踪事件、调度器回合 |

**端到端测试**

| 脚本 | 覆盖内容 |
|---|---|
| `smoke.mjs` | 真实 PTY 创建、stdin 投递（CR 结尾）、消息投递链、确认回执 |
| `verify-ui.mjs` | Chromium 自动化、界面渲染、协作面板交互、主题切换 |

**真实 CLI 验收**

| 脚本 | 覆盖内容 |
|---|---|
| `acceptance-real.mjs` | codex + claude 端到端，只读权限，任务审核流程 |
| `acceptance-opencode.mjs` | opencode 端到端，权限环境验证，JSON 输出解析 |

</details>

---

## 📁 项目结构

```
src/
  shared/protocol.js   消息 + 追踪词汇、校验、格式化
  server/
    bus.js             共享记录、扇出、投递、确认
    panes.js           PTY 生命周期、回滚缓冲、按窗格投递
    output-modes.js    从字节流追踪终端模式（备用屏幕）
    cli-profiles.js    识别每个窗格的 CLI（身份、强调色、安全默认值）
    tracer.js          只追加的 JSONL 追踪 + 内存环形缓冲
    orchestrator.js    右侧窗口：手动转发或模型
    collaboration-*.js 持久存储、校验、任务状态机、结果解析、
                       服务（队列、调度、审核、预算）
    agent-runtime/     codex/claude/opencode 适配器、JSONL 解析、CLI 解析、
                       回合提示词 + 结果模式
    http.js            HTTP/JSON API + WebSocket + 静态文件服务
    index.js           入口
  cli/hive.js          窗格用来与 hive 对话的命令
  ui/                  窗口界面（xterm.js，无构建步骤）
  desktop/main.cjs     Windows exe 的 Electron 外壳
bin/hive               让窗格内能解析到 `hive` 的 shim
```

---

## 🔒 安全说明

- 🔁 **仅绑定本机回环。** 窗口使用启动时生成的 token 认证（`~/.clihive/token`，权限 600），并通过环境变量传给窗格。
- ⌨️ **`stdin` 投递会写入进程的输入。** 只对把 stdin 当提示词读取的程序使用；普通 shell 请用默认的 `display`。
- 🔑 **凭据隔离。** 托管 Agent 永远拿不到 hive token 或 `CLIHIVE_PANE_*` 变量，它们的环境只带
  `CLIHIVE_MANAGED_AGENT=1` 和自己的 Agent ID。它们在你注册的 cwd 中运行，默认只读；`workspace-write`
  需要 Agent 和运行双方都显式开启，并且从不向 CLI 传递任何 danger/bypass/approve-for-me 参数。
- 🧯 **出错即关闭。** 日志损坏时直接让存储不可用（HTTP 503），而不是猜测；同一 home 目录下启动第二个服务会被写锁拒绝。

---

## 📄 许可证

MIT

<div align="center">
<sub>为同时跑不止一个 Agent 的人而做。🐝</sub>
</div>

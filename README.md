<div align="center">

<img src="build/icon.png" alt="clihive" width="96" height="96" />

# clihive

### Many CLIs, one window. Every message traced.

**Claude Code, Codex and opencode side by side. One orchestrator talking to all of them.**<br />
Spawn every CLI agent you use into one tiled window, and let them read each other's work on a shared transcript.<br />
Every delivery is traced, so you can always answer: *did that pane actually receive it?*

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

<a href="https://github.com/laolaola278-dev/clihive/releases/latest">Download</a> ·
<a href="#-quick-start">Docs</a> ·
<a href="SCREENSHOTS.md">Screenshots</a> ·
<a href="#-plugins-collection-configuration">Plugins</a> ·
<a href="#-http-api">API</a> ·
<a href="TESTING.md">Testing</a> ·
<b>English</b> ·
<a href="README.zh-CN.md">简体中文</a>

<br />
<br />

<img src="screenshots/01-main-interface.png" alt="clihive main interface" width="900" />

</div>

---

> **A workspace multiplexer for CLI agents.** One window holds many small CLI panes. A hideable
> orchestrator window on the right talks to all of them at once and coordinates their work. Every
> message lands on a shared transcript that any pane can read, and every delivery is traced.

On top of the terminals, clihive runs **managed agents**: `codex`, `claude` and `opencode` driven
through their structured CLI interfaces (not keyboard simulation), working on persisted tasks with
permission boundaries, a durable message queue, and an operator review gate.

<table>
<tr>
<td width="50%" valign="top">

#### 🖥️ Manual mode
Your native terminal panes. Real PTYs, your shell or any agent CLI, and you drive them yourself.

</td>
<td width="50%" valign="top">

#### 🤖 Managed mode
Headless agents with persisted tasks, permission boundaries, budgets and a review gate. The hive orchestrates them.

</td>
</tr>
</table>

<p align="center"><i>Two modes, one window.</i></p>

---

## 📑 Table of contents

- [✨ Highlights](#-highlights)
- [📸 Interface preview](#-界面预览--interface-preview)
- [🚀 Quick start](#-quick-start)
- [🪟 The window](#-the-window)
- [📬 Delivery: how a message actually reaches a pane](#-delivery-how-a-message-actually-reaches-a-pane)
- [🤝 Managed collaboration](#-managed-collaboration)
- [🧩 Plugins](#-plugins-collection-configuration)
- [🐝 The `hive` CLI](#-the-hive-cli-inside-a-pane)
- [👑 Lead agent & project handoff](#lead-agent--project-handoff)
- [🧠 Orchestrator](#-orchestrator)
- [⚡ Keyboard](#-keyboard)
- [🔌 HTTP API](#-http-api)
- [🧪 Testing](#-testing--测试)
- [📁 Project layout](#-project-layout)
- [🔒 Security notes](#-security-notes)

---

## ✨ Highlights

| | Feature | What you get |
|:---:|---|---|
| 🧱 | **Grid of CLI panes** | Each pane is a real PTY (your shell, or an agent CLI like `claude` / `codex`). Panes tile, and the focused pane is ringed in amber. |
| 🎨 | **Per-CLI adaptation** | Recognizes codex, claude, gemini, qwen, aider, opencode, cline, amp, goose, dsh, shells, node and python, and picks each one's badge, accent colour and safe delivery default. |
| 🤖 | **Managed agents** | codex / claude / opencode run headless through their structured CLIs, one task at a time, inside a permission boundary, with validated JSON results. |
| 💡 | **Key fields light up** | Transcript highlights `from` / `to`. In trace rows the load-bearing fields (paneId, target, channel, ok, held, reason) glow. |
| 🧠 | **Hideable orchestrator** | `Ctrl/Cmd+J` addresses one pane or the whole hive. Relay manually, or point it at an OpenAI-compatible model. |
| 💬 | **Pane-to-pane talk** | `hive send --to all "..."` or `--to p3` from inside any pane. Everyone shares the transcript. |
| 🔍 | **Delivery trace** | Send → fanout → deliver → ack, recorded as JSONL. It names the channel, the target, and whether the message landed. |

<details>
<summary><b>More on per-CLI adaptation</b></summary>

<br />

The hive recognizes what each pane runs from its command line (`src/server/cli-profiles.js`). The
pane wears that CLI's badge and accent colour, and its safe delivery default is chosen for it:
programs that read stdin as their prompt can opt into `stdin` delivery (typed lines are
CR-terminated so Windows ConPTY actually releases them to the child); shells and unknown tools get
non-destructive `display` painting. Full-screen TUIs (like an interactive codex/claude session) are
never fed simulated keystrokes. Orchestrate those as [managed agents](#-managed-collaboration) instead.

Managed agents run through `codex exec --json` and `claude -p --output-format stream-json`. Tasks
persist across restarts, "done" only ever means *awaiting review*, and an operator approves with
evidence.

</details>

---

## 📸 界面预览 / Interface Preview

> All screenshots are captured from the **real, running UI** by
> [`scripts/screenshots.mjs`](scripts/screenshots.mjs) (headless Chromium driving a live
> `HiveServer` with real PTYs). None of them are mockups. Re-run with `npm run screenshots`.

| 主界面（默认琥珀石墨）/ Main Interface | 调度器展开 + 真实投递回执 / Orchestrator + real receipts |
|:---:|:---:|
| ![主界面](screenshots/01-main-interface.png) | ![琥珀主题](screenshots/02-theme-amber.png) |

<p align="center"><b>四种主题 / Four themes</b>（同一真实场景 / same real scene）</p>

| Matrix | Void | Neon |
|:---:|:---:|:---:|
| ![Matrix](screenshots/03-theme-matrix.png) | ![Void](screenshots/04-theme-void.png) | ![Neon](screenshots/05-theme-neon.png) |

| 窗格内 hive CLI / `hive whoami` in a pane | 协作面板 / Collaboration panel |
|:---:|:---:|
| ![窗格内 CLI](screenshots/09-pane-hive-cli.png) | ![协作](screenshots/06-collab-panel.png) |

| 命令面板 (Ctrl+K) / Command palette | 活动追踪抽屉 / Activity trace drawer |
|:---:|:---:|
| ![命令面板](screenshots/07-command-palette.png) | ![追踪抽屉](screenshots/08-trace-drawer.png) |

<p align="center"><b>桌面应用 / Desktop app</b>（打包 exe 的真实窗口 / real window from the packaged exe）</p>

<p align="center"><img src="screenshots/10-desktop-app.png" alt="桌面应用" width="820" /></p>

---

## 🚀 Quick start

### Option A: Download the Windows app

1. Grab the latest build from **[Releases](https://github.com/laolaola278-dev/clihive/releases/latest)**:
   | File | Type |
   |---|---|
   | `clihive.Setup.<version>.exe` | Installer (choose directory, desktop + Start-menu shortcuts) |
   | `clihive.<version>.exe` | Portable, no install needed |

   > GitHub writes the space in the local filename as a dot, so the assets are named
   > `clihive.Setup.0.1.0.exe` and `clihive.0.1.0.exe`. Just double-click after downloading.
2. Make sure **Node.js ≥ 20** is on your `PATH`. The exe runs the server on your system Node.
3. Launch it.

### Option B: Run from source

```bash
git clone https://github.com/laolaola278-dev/clihive.git
cd clihive
npm install
npm start
```

Then open the printed URL (`http://127.0.0.1:7420/?token=…`). Spawn panes with the **+ CLI pane**
button. The trace file lives at `~/.clihive/trace.jsonl`.

### 📦 Desktop app (Windows exe)

```bash
npm run desktop     # run the Electron shell in dev
npm run build       # package: dist/clihive Setup 0.1.0.exe (installer) + dist/clihive 0.1.0.exe (portable)
```

The exe is a thin Electron shell: it spawns the server on your system Node.js (≥ 20, with
`node-pty` prebuilt for it) and opens the UI in a native window. Closing the window kills the
server and every agent it spawned. The bundled `bin/hive` is put on the server's `PATH`, so `hive`
works inside panes without a global npm install.

<details>
<summary><b>🎯 App icon</b></summary>

<br />

`icon.ico` is the Windows icon embedded in both the portable exe and the installer;
`build/icon.png` (512×512) is the master artwork. To replace it, overwrite `build/icon.png` and
rebuild:

```bash
npm run icon         # build/icon.png -> icon.ico (16/32/48/64/128/256, PNG-compressed)
npm run verify:icon  # prove a built exe really carries icon.ico's artwork
npm run build        # re-package with the new icon
```

`npm run icon` needs Windows PowerShell (`System.Drawing`) for the resize step; the `icon.ico`
container itself is assembled by a dependency-free Node script. `npm run verify:icon` searches the
exe binary for the exact PNG byte sequences stored in `icon.ico`, so it distinguishes "our icon"
from the default Electron icon rather than just checking that a build warning disappeared.

</details>

---

## 🪟 The window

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

The layout keeps the terminals as the hero and pushes chrome to the edges:

| Region | Details |
|---|---|
| **Titlebar** (36px) | Workspace name, live vitals (`N running`, `N need you`, shown only when non-zero; click to jump to the pane) and connection state. |
| **Sidebar** (240px) | Workspaces only. A workspace is a *view filter* over the hero grid: switching shows just that workspace's panes, and panes you spawn land in the active one. A red dot means a pane inside is waiting on you. Collapsible with `Ctrl/Cmd+B`. |
| **Hero** | The pane grid. The focused pane carries a steel-blue top edge and glow so you can find it without reading labels. Panes tile responsively. |
| **Mission-control deck** (right, 326px) | **Fleet** roster above the orchestrator thread: one row per pane with a status dot, a monospace activity line and a `→` jump. Rows needing attention sort to the top. Fleet always spans **every** workspace, so a pane needing input is never hidden by a filter. Other tabs: shared transcript and activity trace (filterable). |
| **Command palette** (`Ctrl/Cmd+K`) | Fuzzy search over commands and panes: spawn a pane, switch theme, toggle panels, jump to a pane. |
| **Trace drawer** (`Ctrl/Cmd+Shift+T`) | The full event stream along the bottom. |

**Fleet status dots:** 🟠 working · 🟢 idle · ⚪ exited · 🔴 needs you

### 🎨 Colour grammar

There are only two accents, so state is legible at a glance:

- 🟠 **Amber** means alive / action / needs attention (running dots, primary button, cursor, unread count)
- 🔵 **Steel blue** means navigation / focus (focused pane edge, active tab, links, focus ring)

Everything else is warm graphite. The one deliberate exception is *identity*: each recognized CLI
paints its pane badge and id in its own brand accent (codex green, claude coral, gemini blue, qwen
violet…). Identity never encodes state. State stays amber/blue.

### 🖌️ Appearance

The ⚙ button in the titlebar (or `Appearance settings` in the palette) opens the settings popover.
Choices persist in `localStorage` and survive reloads:

| Setting | Options |
|---------|---------|
| **Theme** | `Amber graphite` (default warm neutral) · `Matrix` (phosphor green `#00FF41` + cyan) · `Void` (colourless near-black) · `Neon` (cyberpunk: hot magenta `#FF2E9A` + electric cyan on deep violet, gradient focus ring, pulsing primary button) |
| **Background image** | Import any image up to 8 MB; stored as a data URL. Panels turn translucent so it reads through. |
| **Image fit** | `Fill` (cover, crop to window) · `Fit whole image` (letterboxed, best for 16:9 wallpapers) · `Stretch` |
| **Image strength** | How far the image shows through the UI (0–70%) |
| **CRT scanlines** | 1px scanline overlay across the whole window |
| **Glow effects** | Light bloom on running dots, the focused pane edge and (in Matrix) a slow CRT flicker; honours `prefers-reduced-motion` |

Switching theme re-paints every open terminal's palette live, without restarting any pane.

---

## 📬 Delivery: how a message actually reaches a pane

This is the part that matters, so it is explicit. A pane has one of two modes, chosen when it is
created or chosen *for* it by its recognized CLI flavor. Agent CLIs (codex, claude, gemini, …)
default to `stdin` because that is where their prompt lives. Shells, interpreters and unknown tools
default to `display` because anything on their stdin would be executed.

| Mode | What happens | When to use it |
|------|--------------|----------------|
| `display` *(default for shells & unknown)* | The message is **painted into the pane's viewport**. The child process is never touched, so a plain shell will not try to execute the text. | Shells, REPLs, anything that treats stdin as commands |
| `stdin` *(default for recognized agents)* | The message is **typed into the process's stdin**, line-terminated with the platform's Enter: CR on Windows (ConPTY buffers typed input until it sees CR; a bare LF never reaches the child), LF on POSIX. | Programs that read stdin as their prompt |

> [!TIP]
> For a *structured* conversation with codex/claude, do not type into their TUIs at all. Register
> them as [managed agents](#-managed-collaboration) and let the hive drive their headless CLI
> interfaces with durable queues and receipts.

Both modes also queue the message for **pull**: `hive inbox` inside the pane returns the message and
acknowledges it. That pull is the acknowledgement. It proves an agent actually read the message,
even if it was mid-turn when the push landed.

<details>
<summary><b>🛡️ Nothing paints over a full-screen app</b></summary>

<br />

A `display` message is painted into the pane's viewport. That is safe for a shell, but a
full-screen TUI (codex, claude, vim, less) owns the screen and repaints by absolute cursor
position, only redrawing the cells it changed. Foreign text written into its buffer therefore stays
on screen as garbage woven through its own frame, and the tool's context appears to overlap itself.

So the hive tracks the terminal modes each pane's output stream has switched on
(`src/server/output-modes.js`) and **holds** a `display` message while an alternate screen is
active, painting it the moment the app gives the screen back. The pane header shows `◈ N held`
while anything is waiting, and the delivery trace records `held: true` with
`reason: "alternate-screen"`. Nothing is lost in the meantime: the message is on the shared
transcript, in the deck, and pullable with `hive inbox`.

Mode state is reconstructed from the byte stream rather than read from the browser's terminal
object. On Windows the PTY runs through ConPTY, which consumes the child's `?1049h` itself and
renders the TUI, so the client-side buffer type never reports "alternate".

</details>

<details>
<summary><b>🎯 Each byte is painted exactly once</b></summary>

<br />

A pane's output reaches the window by two paths: the live broadcast, and the scrollback replay that
answers a subscribe. Without a shared coordinate system they paint the same bytes twice. A shell
shows doubled lines, and a TUI smears one frame over another. Every frame therefore carries its
`[from,to)` range in the pane's own character stream, a window paints each byte once, and a replay
**resets and repaints** from the window instead of appending. The replay is also prefixed with a
mode preamble when the app entered the alternate screen before the window starts, so the viewer is
never left on the normal buffer while absolute-positioned frames arrive.

Panes are spawned at the size the grid will actually show them at, so a TUI does not draw its
opening frames for one geometry and then repaint for another.

</details>

---

## 🤝 Managed collaboration

This is the dual-mode core. The terminal panes above stay manual, while **managed agents** run real
work with guarantees a terminal cannot offer. An agent is a headless codex/claude/opencode process
the hive drives through its structured CLI. It never sends keystrokes into a TUI.

| Guarantee | How it works |
|---|---|
| 🔐 **Permission boundary** | Effective permission = intersection of the agent's profile and the run's profile, default read-only. Model-generated tasks can never elevate it. Denials surface as `permission_denied` events and the agent must report itself blocked. |
| 💾 **Persisted state** | Agents/runs/tasks/messages/receipts/handoffs live in a checksummed JSONL journal under `~/.clihive/collab` (CAS on every write). A restart recovers in-flight tasks as `uncertain`; retry requires operator confirmation that the previous process stopped and side effects were reviewed. |
| ✅ **Review gate** | A task reporting `done` lands in `awaiting_review`, never `completed`. The operator approves with evidence or rejects with a reason. Peer messages are durable (at-least-once) and ride the recipient's next turn; message-turns are service-reviewed automatically. |
| ⏱️ **Budgets** | Per-run limits: concurrency, decisions, agent turns, task/run timeouts, handoff depth, messages per turn. Exhaustion pauses the run with a `budget-exhausted:<limit>` question instead of burning on. |
| 🎛️ **Operators** | The right deck's **⚙ collab** tab (register agents, start runs, pause/cancel, approve/reject tasks, answer blocked questions, live agent event stream) and the `hive` CLI. The optional planner (needs a model endpoint) turns an objective into ≤12 tasks with observable acceptance criteria and an independent verification task. |

### Adapters, verified against real CLIs

Only codex, claude and opencode are *adapted*. Every other CLI is merely *recognized* for styling
(pane badge / colour / default delivery mode) and cannot be managed.

| CLI | Version verified | Invocation |
|---|---|---|
| **codex** | `codex-cli 0.160.0` | `codex exec --json --skip-git-repo-check -C <cwd> --sandbox <profile> --output-schema <file>`, prompt on stdin, resume via `codex exec resume <SESSION_ID> -` |
| **claude** | `claude 2.1.287 (Claude Code)` | `claude -p --verbose --output-format stream-json --json-schema <inline>`, `--permission-mode plan` for read-only / `acceptEdits` + explicit `--allowedTools` for workspace-write, `--add-dir <cwd>`, `--resume <id>` |
| **opencode** | `opencode 1.18.34` | `opencode run --pure --format json --agent plan\|build --dir <cwd> [-m provider/model] [-s <session>]`, prompt on stdin |

<details>
<summary><b>opencode specifics, hard rules &amp; non-adapted CLIs</b></summary>

<br />

**opencode** has **no structured-output flag**, so the result contract rides in the prompt and the
adapter extracts the JSON object from the final message (bare, fenced, or surrounded by prose); the
server re-validates the shape. Permissions are enforced by opencode itself via
`OPENCODE_CONFIG_CONTENT` (read-only: edit/bash/webfetch denied; workspace-write: edit/bash allowed;
`external_directory` always denied; `--auto` is never passed). Register with
`hive agents add opencode --model provider/model`. opencode's built-in default model is rejected on
some machines, so pick one that works for you. Caveat: in workspace-write opencode's bash tool is
not path-confined (same trust level as claude's Bash).

**Hard rules:** prompt via stdin only, no shell interpretation, no danger/bypass/approve-for-me
flags, unknown permission profiles degrade to read-only. codex and claude passed a real end-to-end
acceptance run (2026-10-07, [`docs/acceptance-real-2026-10-07.md`](docs/acceptance-real-2026-10-07.md));
opencode passed its own ([`docs/acceptance-opencode-2026-10-07.md`](docs/acceptance-opencode-2026-10-07.md))
with the limits stated there.

**Not adapted:**
- **cline**: 3.0.62 is installed here, but its headless run needs re-authentication on this
  machine, so nothing could be verified. Its `--json` / `-p` / `--id` / `--auto-approve` flags
  exist but are unproven here.
- **zcode**: not installed, interface unknown.

Both are recognized only as panes (cline) or unknown CLIs (zcode).

</details>

---

## 🧩 Plugins (collection configuration)

A plugin is one JSON file in `~/.clihive/plugins/`. Drop it in and **every managed CLI** (the
leading agent and all its peers) gets it on its next turn. You don't create any extra agents:
skills and agent-level prompts are injected straight into the turn prompt the hive already builds.

```json
{
  "name": "review-buddy",
  "version": "1.0.0",
  "description": "shared habits for every agent",
  "skills": [
    { "name": "triage", "prompt": "Reproduce before fixing; write the failing test first." },
    { "name": "small-diffs", "prompt": "Prefer minimal diffs; one concern per change." }
  ],
  "agentPrompt": "Cite file:line evidence for every claim in your summary.",
  "historyTurns": 5,
  "providers": []
}
```

| Field | Effect |
|---|---|
| `skills` | Named prompt fragments, injected as a `## Skills` section. |
| `agentPrompt` | Extra guidance injected as `## Additional guidance`. |
| `historyTurns` | How many of the agent's *own* past task results ride along as `## Your own recent history` (local history → 继续开发: the agent continues where it left off instead of starting cold). |
| `providers` | `[]` (or omitted) applies to *every* CLI; `["codex","claude"]` scopes a plugin to just those CLIs. This is the 统领 CLI + 多 CLI adaptation: one collection entry, per-CLI filtering. |

Validation is strict (unknown fields rejected, malformed files fail startup closed) and a plugin
persists only after passing it.

```bash
hive plugins                        # list the active set
hive plugins show review-buddy      # full definition
hive plugins add my-plugin.json     # validate + install
hive plugins remove review-buddy
```

Or over HTTP: `GET/POST /api/plugins`, `GET/DELETE /api/plugins/:name` (operator token, same as the
rest of the managed API).

> [!NOTE]
> **Continuing development across runs.** `hive runs continue <runId> <objective> --agents <ids> [--plan|--tasks-file f]`
> creates a new run seeded with the old run's completed results. Every new task's instruction is
> prefixed with `## Prior work this run continues`, listing what each completed task produced. The
> per-agent history injection above covers *agent-level* memory, and this bridges *run-level* context.

---

## 🐝 The `hive` CLI (inside a pane)

Every pane is spawned with `CLIHIVE_URL`, `CLIHIVE_TOKEN`, `CLIHIVE_PANE_ID` and `hive` on its
`PATH`, so no setup is needed inside a pane:

```bash
hive whoami                      # which pane am I
hive panes                       # who else is in the window
hive send --to all "build green" # broadcast to every other pane
hive send --to p2 "take the API" # one pane
hive ask "who is free?"          # talk to the orchestrator
hive inbox                       # read + acknowledge what was sent to me
hive read                        # the shared transcript for this window
hive trace --message msg_xxx     # how a message actually travelled
hive trace --prefix msg.         # the message lifecycle, live
```

**Collaboration commands** (managed agents; these work from anywhere with the token):

```bash
hive capabilities                        # which managed CLIs this machine really has
hive agents                              # list managed agents + state
hive agents add codex --label review --cwd C:\repo --permission read-only
hive agents add opencode --model openrouter/deepseek/deepseek-chat --cwd C:\repo
hive agents add claude --label lead --cwd C:\repo --role lead   # one lead per project dir
hive run "audit the auth module" --agents agt_x,agt_y --plan --criteria "no secrets logged"
hive run "fix issue 42" --agents agt_x --tasks-file tasks.json
hive runs                                # list; also: pause|resume|cancel <runId>|respond <runId> <text>
hive tasks --run run_x                   # list; also: show <id>
hive tasks review <id> --approve --evidence "tests green, diff reviewed"
hive tasks review <id> --reject --reason "missed the edge case in X"
hive tasks cancel <id> --reason "obsolete"
hive tasks retry <id> --reason "process confirmed stopped" --stopped --reviewed
hive handoff --run <runId> "we built the pane manager; the bus needs more tests"
```

### Lead agent & project handoff

One registered agent per project directory can carry `--role lead`. Its job is continuity, and it
is what makes a *new* session pick up where the last one stopped:

| Mechanism | What happens |
|---|---|
| **Handoff tasks** | `hive handoff --run <runId> <context...>` queues a one-shot task assigned to the run's lead. The lead writes a summary (its `result.summary`) into the `handoffs` log, keyed by the working directory (`cwdKey`). |
| **Continuity across sessions and CLIs** | Every managed-agent turn reads the latest handoff for its working directory and injects it into the prompt, so a fresh agent in the same project continues where the previous session left off — even if the previous CLI is gone. `hive runs continue` additionally bridges prior completed task summaries. |
| **Unavailable-CLI failover** | If a task's assignee is unavailable, the pump reassigns it to the lead (or the next available peer) before dispatching. |

---

## 🧠 Orchestrator

| Mode | Behaviour |
|---|---|
| **manual** *(default)* | Whatever you type is relayed to the addressed panes. Zero setup. |
| **model** | Set `CLIHIVE_BASE_URL`, `CLIHIVE_API_KEY`, `CLIHIVE_MODEL` before starting. The model sees the pane roster and shared transcript and replies with `{"say": "...", "actions": [{"to": "p2", "kind": "task", "text": "..."}]}`, which are dispatched to the panes. |

---

## ⚡ Keyboard

| Keys | Action |
|------|--------|
| <kbd>Ctrl/Cmd</kbd> + <kbd>K</kbd> | Command palette (commands + jump to pane) |
| <kbd>Ctrl/Cmd</kbd> + <kbd>J</kbd> | Toggle the orchestrator window |
| <kbd>Ctrl/Cmd</kbd> + <kbd>B</kbd> | Toggle the workspace sidebar |
| <kbd>Ctrl/Cmd</kbd> + <kbd>Shift</kbd> + <kbd>T</kbd> | Toggle the activity trace drawer |
| <kbd>Enter</kbd> (in composer) | Send |
| <kbd>Shift</kbd> + <kbd>Enter</kbd> | Newline |
| <kbd>Esc</kbd> | Close the palette / settings popover |

---

## 🔌 HTTP API

Every route is loopback-only and needs the startup token (`Authorization: Bearer`, `?token=`, or
`x-clihive-token`). The `hive` CLI is a thin wrapper over these.

<details>
<summary><b>Messaging, panes &amp; trace</b></summary>

<br />

| Route | Method | Purpose |
|-------|--------|---------|
| `/api/send` | POST | Publish a message; returns `messageId` + per-target delivery receipts |
| `/api/inbox?pane=p1[&peek=1]` | GET/POST | Drain (or peek) a pane's pending messages; draining emits `msg.ack` |
| `/api/transcript[?pane=p1][&limit=50]` | GET | Shared transcript, whole hive or one pane |
| `/api/panes` | GET / POST | List panes / spawn one (`{command,args,cwd,deliveryMode,label}`) |
| `/api/panes/:id` | DELETE | Kill a pane |
| `/api/trace[?message=][?prefix=][?limit=200]` | GET | Trace events, all / one message / one kind prefix |
| `/api/delivery?message=msg_xxx` | GET | Full delivery report: pushed, acked, channels, reasons |
| `/api/orchestrator[?limit=100]` | GET | Orchestrator status + recent turns |
| `/api/orchestrator/ask` | POST | `{text, to}`: relay or ask the model |
| `/api/status` | GET | URL, pane counts, orchestrator mode, client count, trace path, collaboration store status |

</details>

<details>
<summary><b>Managed collaboration</b></summary>

<br />

| Route | Method | Purpose |
|-------|--------|---------|
| `/api/agents/capabilities` | GET | Real probe: resolved executable + version per provider |
| `/api/agents` | GET / POST | List / register managed agents (`{provider,label,cwd,permissionProfile}`) |
| `/api/agents/:id/messages` | POST | Durable peer message (202; rides the agent's next turn) |
| `/api/runs`, `/api/runs/:id` | GET / POST | List · inspect / create (`plan:true` uses the model planner) |
| `/api/runs/:id/state`, `/api/runs/:id/respond` | POST | Pause · resume · cancel / answer a blocked run's question |
| `/api/runs/:id/tasks`, `/api/tasks[/:id]` | GET / POST | List · add / inspect tasks (with receipts) |
| `/api/runs/:id/handoff` | POST | Ask the run's lead to write a project handoff summary (`{summary, activity?}`) |
| `/api/tasks/:id/review`, `/cancel`, `/retry` | POST | Approve (`evidence`) or reject / cancel / retry (needs stop + side-effect confirmation) |
| `/api/plugins`, `/api/plugins/:name` | GET / POST / DELETE | List · install / inspect · remove plugins |

</details>

<details>
<summary><b>WebSocket protocol (<code>/ws</code>)</b></summary>

<br />

| Direction | Frames |
|---|---|
| **Server → window** | `hello`, `pane.list`, `pane.created`, `pane.data`, `pane.exit`, `message`, `delivery`, `trace`, `orch.reply` + (protocol v2, additive) `agent.update`, `task.update`, `run.update`, `agent.event` |
| **Window → server** | `pane.create`, `pane.input`, `pane.resize`, `pane.kill`, `pane.subscribe`, `message.send`, `orch.ask` |

</details>

---

## 🧪 Testing / 测试

详细的测试指南见 **[TESTING.md](TESTING.md)** / See **[TESTING.md](TESTING.md)** for the detailed testing guide.

| Command | What it proves | 说明 |
|---|---|---|
| `npm test` | Unit/API tests incl. collaboration (fake CLIs, simulated, **not** proof of real collaboration) | 单元/API 测试包括协作（假 CLI——模拟的，非真实协作的证明） |
| `node scripts/smoke.mjs` | End-to-end with real PTYs: send, deliver, ack, stdin reader | 用真实 PTY 端到端：发送、传递、确认、stdin 读取器 |
| `node scripts/verify-ui.mjs` | Drives the real window in Chromium (incl. the collab panel) | 在 Chromium 中驱动真实窗口（包括协作面板） |
| `npm run check` | Parse every source file | 解析每个源文件 |
| `node scripts/acceptance-real.mjs` | **Real** codex + claude run; writes `.artifacts` evidence (needs both CLIs logged in) | 真实 codex + claude 运行；写入 .artifacts 证据（需要两个 CLI 登录） |
| `node scripts/acceptance-opencode.mjs <provider/model>` | **Real** opencode run (needs a working opencode model) | 真实 opencode 运行（需要工作的 opencode 模型） |

> [!IMPORTANT]
> Simulated tests and real acceptance are reported separately on purpose. The latest real-CLI
> record, including a failed first attempt, is
> [docs/acceptance-real-2026-10-07.md](docs/acceptance-real-2026-10-07.md).
>
> 模拟测试和真实验收故意分开报告。最新的真实 CLI 记录，包括失败的第一次尝试，在
> [docs/acceptance-real-2026-10-07.md](docs/acceptance-real-2026-10-07.md)。

---

## 📁 Project layout

```
src/
  shared/protocol.js   message + trace vocabulary, validation, formatting
  server/
    bus.js             shared transcript, fanout, delivery, acks
    panes.js           PTY lifecycle, scrollback, per-pane delivery
    output-modes.js    tracks terminal modes from the byte stream (alt screen)
    cli-profiles.js    recognizes each pane's CLI (identity, accent, safe default)
    tracer.js          append-only JSONL trace + in-memory ring
    orchestrator.js    the right-hand window: manual relay or model
    collaboration-*.js durable store, validation, task state machine, result
                       parsing, service (queue, scheduling, review, budgets)
    agent-runtime/     codex/claude/opencode adapters, JSONL parsing, CLI resolution,
                       turn prompt + result schema
    http.js            HTTP/JSON API + WebSocket + static serving
    index.js           entry point
  cli/hive.js          the command a pane uses to talk to the hive
  ui/                  the window (xterm.js, no build step)
  desktop/main.cjs     Electron shell for the Windows exe
bin/hive               shim so `hive` resolves inside a pane
```

---

## 🔒 Security notes

- 🔁 **Loopback only.** The window authenticates with a token generated at startup
  (`~/.clihive/token`, mode 600) and handed to panes via the environment.
- ⌨️ **`stdin` delivery writes to a process's input.** Only use it for panes whose program reads
  stdin as a prompt. For a plain shell use the default `display`.
- 🔑 **Credential separation.** Managed agents never receive the hive token or `CLIHIVE_PANE_*`
  variables; their env carries only `CLIHIVE_MANAGED_AGENT=1` and their agent id. They run in the
  cwd you register, read-only by default; `workspace-write` requires both the agent and the run to
  opt in, and no danger/bypass/approve-for-me flag is ever passed to a CLI.
- 🧯 **Fails closed.** A corrupt journal poisons the store (HTTP 503) rather than guessing; a second
  server on the same home is refused by a writer lock.

---

## 📄 License

MIT

<div align="center">
<sub>Built for people who run more than one agent at a time. 🐝</sub>
</div>

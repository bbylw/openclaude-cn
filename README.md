<div align="center">
  <img src="https://raw.githubusercontent.com/Twigpine/openclaude/main/docs/assets/openclaude-wordmark.png" alt="OpenClaude — 面向任何 LLM 的开放终端" width="830">

  <p>
    <a href="https://trendshift.io/repositories/25807?utm_source=trendshift-badge&amp;utm_medium=badge&amp;utm_campaign=badge-trendshift-25807" target="_blank" rel="noopener noreferrer"><img src="https://trendshift.io/api/badge/trendshift/repositories/25807/daily?language=TypeScript" alt="Twigpine%2Fopenclaude | Trendshift" width="250" height="55"/></a>
    <a href="https://trendshift.io/repositories/25807?utm_source=trendshift-badge&amp;utm_medium=badge&amp;utm_campaign=badge-trendshift-25807" target="_blank" rel="noopener noreferrer"><img src="https://trendshift.io/api/badge/trendshift/repositories/25807/monthly?language=TypeScript" alt="Twigpine%2Fopenclaude | Trendshift" width="250" height="55"/></a>
    <a href="https://trendshift.io/repositories/25807?utm_source=repository-badge&amp;utm_medium=badge&amp;utm_campaign=badge-repository-25807" target="_blank" rel="noopener noreferrer"><img src="https://trendshift.io/api/badge/repositories/25807" alt="Twigpine%2Fopenclaude | Trendshift" width="250" height="55"/></a>
  </p>
</div>

OpenClaude 是一款开源的编程智能体 CLI，支持云端和本地模型提供商。

它支持 OpenAI 兼容 API、Gemini、GitHub Models、Codex OAuth、Codex、Ollama、Atomic Chat 等后端，同时保持统一的终端优先工作流：提示词、工具、智能体、MCP、斜杠命令和流式输出。

[![PR Checks](https://github.com/Twigpine/openclaude/actions/workflows/pr-checks.yml/badge.svg?branch=main)](https://github.com/Twigpine/openclaude/actions/workflows/pr-checks.yml)
[![Release](https://img.shields.io/github/v/tag/Twigpine/openclaude?label=release&color=0ea5e9)](https://github.com/Twigpine/openclaude/tags)
[![npm downloads](https://img.shields.io/npm/dm/@twigpine/openclaude)](https://www.npmjs.com/package/@twigpine/openclaude)
[![Discussions](https://img.shields.io/badge/discussions-open-7c3aed)](https://github.com/Twigpine/openclaude/discussions)
[![Discord](https://img.shields.io/badge/Discord-join-5865F2?logo=discord&logoColor=white)](https://discord.gg/k68zFR6AcB)
[![X](https://img.shields.io/badge/X-@twigpine-000000?logo=x&logoColor=white)](https://x.com/twigpine)
[![Security Policy](https://img.shields.io/badge/security-policy-0f766e)](https://github.com/Twigpine/openclaude/blob/main/SECURITY.md)
[![License](https://img.shields.io/badge/license-MIT-2563eb)](LICENSE)

OpenClaude 同时镜像在 Twigpine：
[gitlawb.com/node/repos/z6MkqDnb/openclaude](https://gitlawb.com/node/repos/z6MkqDnb/openclaude)

[快速开始](#快速开始) | [设置指南](#设置指南) | [提供商](#支持的提供商) | [开发](#开发) | [VS Code 扩展](#vs-code-扩展) | [合作伙伴](#合作伙伴) | [社区](#社区)

## 合作伙伴

<table align="center">
  <tr>
    <td align="center" width="150" height="80">
      <a href="https://twigpine.com">
        <picture>
          <source media="(prefers-color-scheme: dark)" srcset="https://twigpine.com/logo-dark.png">
          <img src="https://twigpine.com/logo.png" alt="Twigpine logo" width="72">
        </picture>
      </a>
    </td>
    <td align="center" width="150" height="80">
      <a href="https://bankr.bot">
        <img src="https://bankr.bot/favicon.svg" alt="Bankr.bot logo" width="72">
      </a>
    </td>
    <td align="center" width="150" height="80">
      <a href="https://atomic.chat/">
        <img src="https://raw.githubusercontent.com/Twigpine/openclaude/main/docs/assets/atomic-chat-logo.png" alt="Atomic Chat logo" width="72">
      </a>
    </td>
    <td align="center" width="150" height="80">
      <a href="https://mimo.mi.com">
        <img src="https://mimo.xiaomi.com/mimo-v2-pro/assets/logo.svg" alt="Xiaomi MiMo logo" width="136">
      </a>
    </td>
    <td align="center" width="150" height="80">
      <a href="https://www.atlascloud.ai/">
        <img src="https://raw.githubusercontent.com/Twigpine/openclaude/main/docs/assets/atlas-cloud-banner.png" alt="Atlas Cloud logo" width="136">
      </a>
    </td>
  </tr>
  <tr>
    <td align="center"><a href="https://twigpine.com"><strong>Twigpine</strong></a></td>
    <td align="center"><a href="https://bankr.bot"><strong>Bankr.bot</strong></a></td>
    <td align="center"><a href="https://atomic.chat/"><strong>Atomic Chat</strong></a></td>
    <td align="center"><a href="https://mimo.mi.com"><strong>Xiaomi MiMo</strong></a></td>
    <td align="center"><a href="https://www.atlascloud.ai/"><strong>Atlas Cloud</strong></a></td>
  </tr>
  <tr>
    <td align="center" width="150" height="80">
      <a href="https://aimlapi.com/">
        <picture>
          <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Twigpine/openclaude/main/docs/assets/aimlapi-logo-dark.svg">
          <img src="https://raw.githubusercontent.com/Twigpine/openclaude/main/docs/assets/aimlapi-logo.svg" alt="AI/ML API logo" width="136">
        </picture>
      </a>
    </td>
    <td align="center" width="150" height="80">
      <a href="https://novita.ai/">
        <picture>
          <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Twigpine/openclaude/main/docs/assets/novita-logo-dark.svg">
          <img src="https://raw.githubusercontent.com/Twigpine/openclaude/main/docs/assets/novita-logo.svg" alt="Novita AI logo" width="136">
        </picture>
      </a>
    </td>
    <td align="center" width="150" height="80">
      <a href="https://www.apismart.ai">
        <picture>
          <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Twigpine/openclaude/main/docs/assets/apismart-logo-dark.png">
          <img src="https://raw.githubusercontent.com/Twigpine/openclaude/main/docs/assets/apismart-logo.png" alt="ApiSmart logo" width="120">
        </picture>
      </a>
    </td>
    <td align="center" width="150" height="80">
      <a href="https://concentrate.ai/">
        <picture>
          <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Twigpine/openclaude/main/docs/assets/concentrate-logo-dark.svg">
          <img src="https://raw.githubusercontent.com/Twigpine/openclaude/main/docs/assets/concentrate-logo.svg" alt="Concentrate logo" width="64">
        </picture>
      </a>
    </td>
    <td align="center" width="150" height="80">
      <a href="https://exa.ai/">
        <picture>
          <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Twigpine/openclaude/main/docs/assets/exa-logo-dark.svg">
          <img src="https://raw.githubusercontent.com/Twigpine/openclaude/main/docs/assets/exa-logo.svg" alt="Exa logo" width="110">
        </picture>
      </a>
    </td>
  </tr>
  <tr>
    <td align="center"><a href="https://aimlapi.com/"><strong>AI/ML API</strong></a></td>
    <td align="center"><a href="https://novita.ai/"><strong>Novita AI</strong></a></td>
    <td align="center"><a href="https://www.apismart.ai"><strong>ApiSmart</strong></a></td>
    <td align="center"><a href="https://concentrate.ai/"><strong>Concentrate</strong></a></td>
    <td align="center"><a href="https://exa.ai/"><strong>Exa</strong></a></td>
  </tr>
  <tr>
    <td align="center" width="150" height="80">
      <a href="https://www.gmicloud.ai/">
        <picture>
          <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Twigpine/openclaude/main/docs/assets/gmi-cloud-logo-dark.svg">
          <img src="https://raw.githubusercontent.com/Twigpine/openclaude/main/docs/assets/gmi-cloud-logo.svg" alt="GMI Cloud logo" width="120">
        </picture>
      </a>
    </td>
  </tr>
  <tr>
    <td align="center"><a href="https://www.gmicloud.ai/"><strong>GMI Cloud</strong></a></td>
  </tr>
</table>

## 为什么选择 OpenClaude

- 一个 CLI 通用云端 API 和本地模型后端，无需为每个提供商单独装工具
- 用 `/provider` 引导式设置提供商，并保存配置档
- 一处完成编程智能体工作流：bash、文件工具、grep、glob、智能体、任务、MCP 和网页工具
- 内置 VS Code 扩展，支持启动集成和主题
- 一位像素风英雄伙伴会随你的操作实时反应，按回车时还会使出招牌动作，从射箭到扔橡子（见[认识你的伙伴](#认识你的伙伴)）

## 快速开始

### 安装

通过 npm 安装和运行时，OpenClaude 需要 Node.js `>=24.22.1`（推荐默认版本为 Node 26）。Bun
只在源码构建和本地开发时需要。

```bash
npm install -g @twigpine/openclaude@latest
```

**从 `@gitlawb/openclaude` 升级？** 该包已迁到 `@twigpine` 作用域，旧包不再更新。两个包都提供
`openclaude` 命令，所以 npm 不允许把新包覆盖装在旧包之上，请先卸掉旧包：

```bash
npm uninstall -g @gitlawb/openclaude
npm install -g @twigpine/openclaude@latest
```

你的设置和会话（`~/.openclaude` 和 `~/.openclaude.json`）不会被改动。不要用 `--force` 强行覆盖安装：之后卸载旧包时，会把 `openclaude` 命令一并删掉。如果已发生这种事，卸掉 `@twigpine/openclaude` 再重装一遍。

如果你使用 Arch Linux，可以从社区维护的 [AUR 包](https://aur.archlinux.org/packages/openclaude) 安装 OpenClaude：

```bash
paru -S openclaude
```

如果安装后报错 `ripgrep not found`，请把 ripgrep 装到系统范围，并在启动 OpenClaude 前在同一终端确认 `rg --version` 能正常输出。

**确认或排查已装版本：**

```bash
openclaude --version
npm view @twigpine/openclaude dist-tags
npm install -g @twigpine/openclaude@latest
```

**更新锁恢复：** 全局更新会在 OpenClaude 配置目录中用 `.update.lock` 文件（`OPENCLAUDE_CONFIG_DIR`，或 `~/.openclaude`）。已有锁文件永远不会自动删除，哪怕已经过期，以避免多个包管理器重叠安装。如果更新被中断，先确认所有 OpenClaude 更新进程及其包管理器子进程都已停止；再只删除该目录下的 `.update.lock`，然后重试 `openclaude update`。更新正在进行时不要删锁。

### 启动

```bash
openclaude
```

在 OpenClaude 内部：

- 运行 `/provider`，按引导设置提供商并保存配置档
- 运行 `/onboard-github`，完成 GitHub Models 入门引导
- 运行 `/search`，选择网页搜索后端（默认为 Exa），或添加搜索 API 密钥

> **注意：** OpenClaude 不会自动加载项目的 `.env` 文件。建议使用 `/provider` 命令进行设置，它会把提供商配置档和凭据保存在 `.openclaude-profile.json` 中。如果你偏好环境变量，请显式导出，或运行 `openclaude --provider-env-file .env` 加载提供商/设置变量。运行时或调试开关请从 shell 或启动器导出。

### 恢复或分支已有会话

按会话 ID 恢复已有会话，或继续当前目录下最近的一次会话：

```bash
openclaude --resume <session-id>
openclaude --continue
```

加 `--fork-session` 可把会话历史分支到一个新会话 ID，而不是复用原记录：

```bash
openclaude --resume <session-id> --fork-session
openclaude --continue --fork-session
```

分支会话只是把对话历史分叉，不会创建文件系统隔离，不会复制工作区，也不会创建 git worktree 分支。

### 管理已保存会话

在 OpenClaude 内部运行 `/sessions`，可列出本项目已保存的会话。按回车后可选**恢复**、**删除**（会要求确认，默认选取消），或**返回**列表。快捷删除：在一行上按 `d`，再按一次 `d` 即可删除；中间按其他键会取消。删除会把记录文件及其附属文件从磁盘移除且不可恢复。你当前所在的会话不在列表里，也不能删除。

在 `/resume` 中输入搜索词，然后向下选中 **Search deeply using a background model** 再按回车，会用后台搜索模型搜索会话内容，该模型可与当前聊天模型不同。这一显式操作会把对话摘录和会话元数据发给模型提供商，包括本地过滤匹配不到的已加载会话。普通过滤仍只在本地进行。深度搜索在当前过滤条件下最多考虑 100 个已加载会话，更久远的历史可能不会包含在内。记录提取最多用 100 条消息（长会话用前 50 条和后 50 条），然后只保留提取出的前 2000 个字符。摘录之外匹配的内容可能漏检。随着更多历史加载，结果会持续刷新；修改搜索词或过滤条件会清除上一次搜索结果。搜索失败时，列表会显示错误，并允许用同一搜索词重试。

### 后台会话

让长时间的非交互提示词脱离当前终端在后台运行：

```bash
openclaude --bg "fix failing tests"
openclaude --bg --name auth-refactor "refactor auth middleware"
openclaude ps
openclaude logs auth-refactor
openclaude logs auth-refactor -f
openclaude kill auth-refactor
openclaude wait auth-refactor --timeout 30m --json
```

等待一个本地后台会话到达终态，适合 shell 脚本和 CI 任务。`wait` 等待期间不输出。不加 `--json` 时，结束时输出一行结局（`exited with code 0`、`failed with exit code <code>`、`failed after <signal>`、`was killed`，或 `became stale without an observable child outcome`）；加 `--json` 时输出一行以换行结尾的 JSON 结果（结构版本 1），包含键 `version`、`id`、`status`、`exitCode`、`signal`、`terminalReason`、`finishedAt`、`waitResult`、`error` 和 `waitSignal`。等待者在输出超时结果时若收到 SIGINT 或 SIGTERM，会追加一条已中断结果。请把最后一行 JSON 视为最终结果。选择器可以是会话 ID、会话名，或无歧义的 ID 前缀，解析一次后就固定下来，复用同名会话不会改指一个正在等待的监听者。`--timeout` 接受带 `ms`、`s`、`m` 或 `h` 后缀的正整数时长（最大 2147483647ms）；不写时 `wait` 会一直等到会话结束。退出码由命令自己控制：子进程以代码 0 退出为 0；子进程失败、被信号终止、被杀死或状态过期为 1；参数无效、选择器未知或有歧义、构建禁用了后台会话、或等待内部错误（JSON 里 `waitResult`/`error` 为 `internal_error`）为 2；超时边界判定完成后进程状态仍不可读（宽限轮询后）为 3；会话元数据缺失、不可读、格式错误或被替换为 4；等待超时且未确认终态为 124；等待客户端收到 SIGINT 为 130，收到 SIGTERM 为 143。没有 `--follow` 标志；`openclaude logs <id-or-name> -f` 仍是日志命令。

后台会话是本地子进程。OpenClaude 不启动守护进程或网络服务，权限、提供商、模型和设置标志传给子进程的方式，与前台 `--print` 运行时完全相同。会话元数据和日志存在解析后的 OpenClaude 配置目录下，通常是 `~/.openclaude/bg-sessions/`；`OPENCLAUDE_CONFIG_DIR` 可把 OpenClaude 指向别的目录。`CLAUDE_CONFIG_DIR` 对 OpenClaude 后台会话存储无效。会话名可在旧会话到达终态后复用；同名旧日志请用会话 ID 查看。自然结束的会话在进程返回 0 时记为 `exited`，返回非 0 或处理过终止信号时记为 `failed`。进程消失但没有观测到结局时，结果保守记为 `stale`；显式成功的 `openclaude kill` 记为 `killed`，且对同一进程 `killed` 优先于自然的 `exited` 或 `failed` 结局。终态单独存在 `bg-sessions/terminal/` 下；删除该目录会让已结束会话回落到按存活性推导的状态。OpenClaude 在 Windows 上不推断 POSIX 信号名。不可观测的强杀、主机崩溃和断电在任何平台都会记为 `stale`。

`openclaude logs <id-or-name> -f` 会跟随启动时选中的会话，即使其后同名被复用也不会改跟。它会排空最后日志字节，并在该会话到达 `exited`、`failed`、`killed` 或 `stale` 时停止。会话元数据缺失或不可读时跟随者继续运行，按中断键可停掉。该命令仍只是日志查看器，不返回子进程退出码。

`openclaude attach <id-or-name>` 目前只报告匹配的会话，并指向 `openclaude logs <id> -f`；本地后台会话的完整终端重连尚未实现。

`openclaude agents <prompt>` 与 `--bg` 一样分派一个后台智能体会话，并用标志配置启动的会话：

```bash
openclaude agents "review the auth module" --model gpt-4o --permission-mode acceptEdits
openclaude agents "run the test suite" --add-dir ../lib --mcp-config ./mcp.json
```

支持的分派标志为：`--add-dir`、`--settings`、`--mcp-config`、`--plugin-dir`、`--permission-mode`、`--model`、`--effort`、`--dangerously-skip-permissions` 和 `-n/--name`。不带提示词的 `openclaude agents` 仍列出已配置的智能体。

### OpenClaude 配置切换

OpenClaude 默认把自己的配置存放在 `~/.openclaude` 和 `~/.openclaude.json` 下。它不读取 `~/.claude`、项目 `.claude/` 目录或 `CLAUDE_CONFIG_DIR`；新用户可以用一份空的 OpenClaude 配置开始，无需安装 Claude Code。

如果你以前用 `.claude` 路径使用过 OpenClaude，请有意识地迁移：只把你自己为 OpenClaude 创建的设置、命令、智能体、技能、定时任务或其他文件复制到对应的 `.openclaude` 位置。不要整包复制 `.claude`，也不要复制 Claude Code 的凭据或认证文件。做提供商认证时，优先重新跑一遍 OpenClaude 的提供商设置，或者导出对应提供商的环境变量。

### 最快的 OpenAI 设置

macOS / Linux：

```bash
export OPENCLAUDE_USE_OPENAI=1
export OPENAI_API_KEY=sk-your-key-here
export OPENAI_MODEL=gpt-4o

openclaude
```

Windows PowerShell：

```powershell
$env:OPENCLAUDE_USE_OPENAI="1"
$env:OPENAI_API_KEY="sk-your-key-here"
$env:OPENAI_MODEL="gpt-4o"

openclaude
```

### 最快的本地 Ollama 设置

macOS / Linux：

```bash
export OPENCLAUDE_USE_OPENAI=1
export OPENAI_BASE_URL=http://localhost:11434/v1
export OPENAI_MODEL=qwen2.5-coder:7b

openclaude
```

Windows PowerShell：

```powershell
$env:OPENCLAUDE_USE_OPENAI="1"
$env:OPENAI_BASE_URL="http://localhost:11434/v1"
$env:OPENAI_MODEL="qwen2.5-coder:7b"

openclaude
```

对 Ollama，OpenClaude 使用 Ollama 原生聊天 API，并在每个聊天请求中请求 32768 token 的上下文窗口，避免同一会话的历史被 Ollama 的 OpenAI 兼容垫片悄悄截断。若需要别的请求级上下文大小，可设置 `OPENCLAUDE_OLLAMA_NUM_CTX` 或 `OLLAMA_CONTEXT_LENGTH`。可用 `ollama ps` 验证，见[高级设置](https://github.com/Twigpine/openclaude/blob/main/docs/advanced-setup.md#ollama-context-length)。

## 设置指南

对新手友好的指南：

- [非技术用户设置](https://github.com/Twigpine/openclaude/blob/main/docs/non-technical-setup.md)
- [Windows 快速开始](https://github.com/Twigpine/openclaude/blob/main/docs/quick-start-windows.md)
- [macOS / Linux 快速开始](https://github.com/Twigpine/openclaude/blob/main/docs/quick-start-mac-linux.md)

高级和源码构建指南：

- [高级设置](https://github.com/Twigpine/openclaude/blob/main/docs/advanced-setup.md)
- [智能自动路由](https://github.com/Twigpine/openclaude/blob/main/docs/smart-routing.md)
- [智能体路由与步数限制](https://github.com/Twigpine/openclaude/blob/main/docs/agent-routing.md)
- [无头 gRPC 服务](https://github.com/Twigpine/openclaude/blob/main/docs/grpc-server.md)
- [仓库地图（代码库智能）](https://github.com/Twigpine/openclaude/blob/main/docs/repo-map.md)
- [技能](https://github.com/Twigpine/openclaude/blob/main/docs/skills.md)
- [Android 安装](https://github.com/Twigpine/openclaude/blob/main/ANDROID_INSTALL.md)

## 支持的提供商

| 提供商                     | 设置方法                                                                                                                           | 说明                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| OpenAI 兼容                | `/provider` 或环境变量                                                                                                             | 可配 OpenAI、OpenRouter、DeepSeek、Groq、Mistral、LM Studio 等兼容 `/v1` 的服务                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| Z.AI GLM Coding Plan       | `/provider` 或 OpenAI 兼容环境变量                                                                                                 | 在 `https://api.z.ai/api/coding/paas/v4` 使用 `OPENAI_API_KEY`，默认 `glm-5.2`，并可选支持视觉输入的 `glm-5.3-flash`                                                                                                                                                                                                                                                                                                                                                                                                            |
| AI/ML API                  | `/provider` 或 `AIMLAPI_API_KEY`（[设置指南](https://github.com/Twigpine/openclaude/blob/main/docs/aimlapi-setup.md)）             | 使用 `https://api.aimlapi.com/v1`，从 `AIMLAPI_API_KEY` 自动识别 OpenAI 兼容路线，发送 OpenClaude 归因请求头，并从公开 `/models` 目录发现可聊天模型                                                                                                                                                                                                                                                                                                                                                                             |
| Merge Gateway              | `/provider` 或 `MERGE_GATEWAY_API_KEY`（[设置指南](https://github.com/Twigpine/openclaude/blob/main/docs/merge-gateway-setup.md)） | 位于 `https://api-gateway.merge.dev/v1/openai` 的多提供商模型路由器，支持 Chat Completions、Responses、已认证模型发现和路由策略                                                                                                                                                                                                                                                                                                                                                                                                 |
| Concentrate                | `/provider` 或 `CONCENTRATE_API_KEY`                                                                                               | 位于 `https://api.concentrate.ai/v1` 的统一 OpenAI 兼容网关，默认 `deepseek-v4-flash`，自动发现聊天模型目录                                                                                                                                                                                                                                                                                                                                                                                                                     |
| LLMTR                      | `/provider` 或 OpenAI 兼容环境变量                                                                                                 | 位于 `https://llmtr.com/v1` 的多模型网关；`/provider` 和 `--provider llmtr` 默认 `deepseek/deepseek-v4-flash`，裸环境变量设置须设 `OPENAI_BASE_URL=https://llmtr.com/v1` 和 `OPENAI_MODEL`；路线选定后接受 `LLMTR_API_KEY` 或 `OPENAI_API_KEY`，并从公开目录发现可调用工具的 Chat Completions 模型                                                                                                                                                                                                                              |
| Command Code               | `/provider` 或 OpenAI 兼容环境变量                                                                                                 | 位于 `https://api.commandcode.ai/provider/v1` 的混合 OpenAI 兼容网关；`/provider` 和 `--provider commandcode` 默认 `deepseek/deepseek-v4-flash`，裸环境变量设置须设 `OPENAI_BASE_URL=https://api.commandcode.ai/provider/v1` 和 `OPENAI_MODEL`；路线选定后须用 `CMD_API_KEY`、`COMMANDCODE_API_KEY` 或官方 `COMMAND_CODE_API_KEY`，并从公开目录发现 Chat Completions 模型。该 Chat Completions 集成不支持 Claude 模型                                                                                                           |
| ApiSmart                   | `/provider` 或 `APISMART_API_KEY`                                                                                                  | 使用 `https://gw.apismart.ai/v1`，默认 `DEEPSEEK_V4_FLASH`，支持可选的 `APISMART_MODEL` 以及已认证模型发现                                                                                                                                                                                                                                                                                                                                                                                                                      |
| API Route                  | `/provider` 或 `API_ROUTE_API_KEY`                                                                                                 | 使用 `https://global.api-route.com/v1`，默认 `claude-sonnet-4-6`，支持可选的 `API_ROUTE_MODEL` 以及已认证模型发现                                                                                                                                                                                                                                                                                                                                                                                                               |
| GMI Cloud                  | `/provider`、`--provider gmi-cloud` 或环境变量                                                                                     | 在 `https://api.gmi-serving.com/v1` 使用 `GMI_API_KEY`，默认 `Qwen/Qwen3.8-Max`；`--provider gmi-cloud` 还读取可选的 `GMI_MODEL`，模型列表来自已认证发现                                                                                                                                                                                                                                                                                                                                                                        |
| OrcaRouter                 | `/provider`，或用 `--provider orcarouter` 加 `ORCAROUTER_API_KEY`                                                                  | 位于 `https://api.orcarouter.ai/v1` 的 OpenAI 兼容模型路由网关，默认 `openai/gpt-5.5`，支持 `orcarouter/auto` 智能路由和已认证模型发现。已有环境变量配置须把 `OPENAI_API_KEY` 换成 `ORCAROUTER_API_KEY`，即使自定义认证头已提供请求凭据也一样。自定义请求头仍受支持。                                                                                                                                                                                                                                                           |
| Runcrate                   | `/provider`，或用 `--provider runcrate` 加 `RUNCRATE_API_KEY`                                                                      | 位于 `https://api.runcrate.ai/v1` 的 OpenAI 兼容聚合网关，默认 `deepseek-ai/DeepSeek-V4.1-Flash`，含精选的开源模型（DeepSeek、GLM、Qwen、GPT-OSS）。已有环境变量配置须把 `OPENAI_API_KEY` 换成 `RUNCRATE_API_KEY`。自定义请求头仍受支持。                                                                                                                                                                                                                                                                                       |
| Hicap                      | `/provider` 或 OpenAI 兼容环境变量                                                                                                 | 使用 `api-key` 认证，从未认证的 `/models` 发现模型，并对 `gpt-` 模型支持 Responses 模式                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Requesty                   | `/provider` 或 OpenAI 兼容环境变量                                                                                                 | 位于 `https://router.requesty.ai/v1` 的 OpenAI 兼容网关（区域入口：`https://router.eu.requesty.ai/v1`、`https://router.us.requesty.ai/v1`、`https://router.ap.requesty.ai/v1`）；`/provider` 和 `--provider requesty` 默认 `openai/gpt-5-mini`，裸环境变量设置须设 `OPENCLAUDE_USE_OPENAI=1`、`OPENAI_BASE_URL` 和 `OPENAI_MODEL`；路线选定后接受 `REQUESTY_API_KEY` 或 `OPENAI_API_KEY`，但 `REQUESTY_API_KEY` 只发往以上四个 Requesty 地址（其他 `OPENAI_BASE_URL` 用 `OPENAI_API_KEY`），并从公开 `/models` 目录发现聊天模型 |
| Straitly                   | `/provider` 或 OpenAI 兼容环境变量                                                                                                 | 位于 `https://api.straitly.ai/v1` 的 OpenAI 兼容网关，可用 100 多个模型；`/provider` 和 `--provider straitly` 默认 `deepseek/deepseek-v4-1-flash-1017`，裸环境变量设置须设 `OPENCLAUDE_USE_OPENAI=1`、`OPENAI_BASE_URL` 和 `OPENAI_MODEL`；路线选定后接受 `STRAITLY_API_KEY` 或 `OPENAI_API_KEY`，`STRAITLY_API_KEY` 只发往 `https://api.straitly.ai/v1`（其他 `OPENAI_BASE_URL` 用 `OPENAI_API_KEY`），并从公开 `/models` 目录发现聊天模型                                                                                     |
| Fireworks AI               | `/provider` 或环境变量                                                                                                             | 一线提供商，含 276 个精选模型（DeepSeek、Qwen、Llama、Gemma 等）；使用 `FIREWORKS_API_KEY`                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| LongCat                    | `/provider` 或环境变量                                                                                                             | 美团 LongCat 的 OpenAI 兼容 API，位于 `https://api.longcat.chat/openai/v1`；使用 `LONGCAT_API_KEY`，默认 `LongCat-2.0`                                                                                                                                                                                                                                                                                                                                                                                                          |
| ClinePass                  | `/provider` 或环境变量                                                                                                             | 带用量上限（5 小时、每周、每月）的 AI 模型网关；在 `https://api.cline.bot/api/v1` 使用 `CLINE_API_KEY`                                                                                                                                                                                                                                                                                                                                                                                                                          |
| Gemini                     | `/provider` 或环境变量                                                                                                             | 仅支持 API 密钥                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| Gemini on Vertex AI        | `--provider gemini-vertex` 或环境变量                                                                                              | 原生 Gemini 请求，使用 Google ADC 或访问令牌；[设置](https://github.com/Twigpine/openclaude/blob/main/docs/advanced-setup.md#gemini-on-vertex-ai-native)                                                                                                                                                                                                                                                                                                                                                                        |
| GitHub Models              | `/onboard-github`                                                                                                                  | 带凭据保存的交互式入门引导                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Codex OAuth                | `/provider`                                                                                                                        | 在浏览器打开 ChatGPT 登录页，并安全保存 Codex 凭据                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| Codex                      | `/provider`                                                                                                                        | 使用已有的 Codex CLI 认证、OpenClaude 安全存储或环境变量凭据                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| Twigpine OpenGateway       | 启动默认值、`/provider` 或环境变量                                                                                                 | 位于 `https://api.twigpine.com/v1` 的智能网关；需在 https://twigpine.com/console/gateway/keys 获取 API 密钥，并按 `OPENAI_MODEL` 路由 Xiaomi MiMo 等合作方模型                                                                                                                                                                                                                                                                                                                                                                  |
| OpenCode Zen               | `/provider` 或环境变量                                                                                                             | 按量付费的 AI 网关；通过 `https://opencode.ai/zen/v1` 使用 `OPENCODE_API_KEY`；与 OpenCode Go 共享密钥                                                                                                                                                                                                                                                                                                                                                                                                                          |
| OpenCode Go                | `/provider` 或环境变量                                                                                                             | 10 美元/月的开源模型订阅；从 `https://opencode.ai/zen/go/v1` 发现实时目录；使用 `OPENCODE_API_KEY`；与 OpenCode Zen 共享密钥                                                                                                                                                                                                                                                                                                                                                                                                    |
| Xiaomi MiMo                | `/provider` 或环境变量                                                                                                             | 位于 `https://mimo.mi.com` 的 OpenAI 兼容 API；使用 `MIMO_API_KEY`，默认 `mimo-v2.5-pro`                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| NEAR AI                    | `/provider` 或环境变量                                                                                                             | 统一网关（Claude、GPT、Gemini 加 TEE 开源模型）；在 `https://cloud-api.near.ai/v1` 使用 `NEARAI_API_KEY`                                                                                                                                                                                                                                                                                                                                                                                                                        |
| Cloudflare Workers AI      | `/provider` 或环境变量                                                                                                             | OpenAI 兼容 API，位于 `https://api.cloudflare.com/client/v4/accounts/<ACCOUNT_ID>/ai/v1`；使用 `CLOUDFLARE_API_TOKEN`。把 `<ACCOUNT_ID>` 换成你的 Cloudflare 账号 ID。                                                                                                                                                                                                                                                                                                                                                          |
| Ollama                     | `/provider` 或环境变量                                                                                                             | 本地推理，无需 API 密钥                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Atomic Chat                | `/provider`、环境变量或 `bun run dev:atomic-chat`                                                                                  | 本地模型提供商；自动检测已加载模型                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| Rapid-MLX                  | `/provider` 或 `--provider rapid-mlx`                                                                                              | 位于 `http://localhost:8000/v1` 的本地 Apple Silicon 服务器；无需 API 密钥；只在显式选中时使用（不会占用 vLLM 等本地服务器的 8000 端口）                                                                                                                                                                                                                                                                                                                                                                                        |
| Bedrock / Vertex / Foundry | 环境变量                                                                                                                           | Anthropic 系云路线；Vertex 指 Vertex AI 上的 Claude，不是任意 Model Garden 模型                                                                                                                                                                                                                                                                                                                                                                                                                                                 |

## 功能一览

- **工具驱动的编程工作流**：Bash、文件读写编辑、grep、glob、智能体、任务、MCP 和斜杠命令
- **流式响应**：实时 token 输出和工具进度
- **工具调用**：模型调用、工具执行和后续回复组成多步工具循环
- **图片**：支持视觉的提供商可用 URL 和 base64 图片输入。用 Ctrl+V 从剪贴板粘贴（Windows 上为 Alt+V）。1080p/4K 截图仍可照常附加。若处理失败且图片超过 5MB 负载上限或 8000px API 边长上限，提示词会显示该错误，而不是“未找到图片”。对包含 20 张以上图片的 Anthropic 请求（包括保留的会话历史和工具结果），本地图片必须 fits 在 2000×2000 像素内。在 Amazon Bedrock 和 Google Cloud Vertex AI 上，文档块也计入 20 个上限。OpenClaude 会在发送前尝试缩放；若处理仍无法产出合规图片，它会报可行动的错误，而不是悄悄丢掉附件。请缩小受影响图片，或开启图片（或文档）更少的新会话。
- **提供商配置档**：引导式设置，加上用户级提供商配置档案支持
- **本地和远程模型后端**：云 API、本地服务器和 Apple Silicon 本地推理
- **代码库智能（仓库地图）**：按 PageRank 重要性排名的仓库结构图，在 `REPO_MAP` 标志开启或设置了 `REPO_MAP` 环境变量时自动注入上下文。用 `/repomap` 查看（默认 2048 token）。详见 [docs/repo-map.md](https://github.com/Twigpine/openclaude/blob/main/docs/repo-map.md)。
- **带招牌动作的伙伴**：一位真彩色像素风英雄住在提示词旁，会对你的工作做出反应。详见下文。

## 认识你的伙伴

运行 `/buddy` 孵化一个伙伴，一位真彩色像素风英雄站在你的提示词旁，提交消息时会使出招牌动作（每种形态都有自己的动作）。在完整彩色精灵图中，它的情绪跟随智能体：模型流式输出时思考，工具运行时忙碌，一轮结束时跳起来，长任务后庆祝，请求失败时缩一下，安静五分钟后打盹。线稿和单行兜底不显示情绪。

在支持 Kitty 图形协议的终端（iTerm2 3.6+、kitty、Ghostty、WezTerm；不在 tmux 或 screen 内）里，伙伴会画成约 4 行高的平滑抗锯齿图片，而不是像素精灵。CLI 启动时会询问终端；`/buddy images off` 可保留像素精灵。

```text
/buddy                  hatch（首次运行）或摸摸你的伙伴
/buddy set twig         松貂，OpenClaude 的旗舰主角，扔橡子
/buddy set robin        绿色弓箭手，每次回车射一箭
/buddy set nova         小宇航员，充能整宽，能量波
/buddy set inky         章鱼，长臂重拳又收回
/buddy set merlin       闪烁的星光流
/buddy set kage         旋转的手里剑
/buddy set ember        带真实热力渐变的火龙
/buddy set corsair      带烟迹的炮弹
/buddy set keynote      穿皮夹克的舞台演讲者，抛出发光芯片
/buddy dance            跳几秒钟舞
/buddy images off       始终用像素精灵（on 可恢复）
/buddy name Pip         给你的伙伴改名
/buddy set random       回到你抽到的英雄
```

形态也接受旧 ID（`robinhood`、`kaio`、`strawhat`）。伙伴尊重 `prefersReducedMotion`（无动画、无回车动作），在低色终端会优雅降级为线稿，并可用 `/buddy mute` 静默。完整精灵（24 列 × 10 行）和回车动作需要终端至少 100 列宽；更窄的终端只显示一行脸。

## 提供商说明

OpenClaude 支持多家提供商，但各家的行为并不完全一致。

- Anthropic 专有功能在其他提供商可能不存在
- 工具质量很大程度取决于所选模型
- 较小的本地模型可能难以应付长程多步工具流程
- 部分提供商的输出上限低于 CLI 默认值，OpenClaude 会尽可能适配
- AI/ML API 走 OpenAI 兼容路线，默认 `gpt-4o`，且只展示其公开目录中能聊天的模型
- Twigpine OpenGateway 是全新安装时的启动默认，需要从 https://twigpine.com/console/gateway/keys 获取 API 密钥。它使用一个 OpenAI 兼容基础 URL（`https://api.twigpine.com/v1`；旧的 `opengateway.gitlawb.com` 地址仍可用），默认 `auto`，即网关智能路由。`/model` 会从实时列表的缓存副本列出网关在用模型，并在其之上垫一个目录底线：`auto`、`mimo-v2.6-pro`、`mimo-v2.6-flash`；列表缓存与刷新方式、刷新失败时的行为见[高级设置](https://github.com/Twigpine/openclaude/blob/main/docs/advanced-setup.md#twigpine-opengateway)。不要把基础 URL 固定到 `/v1/xiaomi-mimo`。
- Z.AI GLM Coding Plan 使用 `https://api.z.ai/api/coding/paas/v4`，默认 `glm-5.2`。在这条直连路线上，`GLM-5.3-Flash` 可选为 `glm-5.3-flash`，并接受图片输入。其 OpenClaude 努力档位为 `low`、`high` 和 `xhigh`，其中 `xhigh` 向 Z.AI 请求 `max`；`GLM-5.3` 以及已有的 GLM-5.2 查询控制仍受支持。偶然承载同名模型的网关不享有这些能力。
- Xiaomi MiMo 在直连 OpenAI 兼容路线上使用 `api-key` 头认证，目前在 OpenClaude 内不支持 `/usage` 报告
- GitHub Copilot 默认串行化子智能体执行，以降低高级请求消耗，调优见[智能体路由与步数限制](https://github.com/Twigpine/openclaude/blob/main/docs/agent-routing.md#github-copilot-sub-agent-optimization)

为得到最佳效果，请选用工具/函数调用能力强的模型。

## 智能体

把不同智能体路由到不同模型（成本优化、按模型强项拆分工作），用 `maxSteps` 限制子智能体的工具步数，并调优 GitHub Copilot 子智能体行为。通过设置、智能体 frontmatter 和环境变量配置：

- 在 `~/.openclaude/settings.json` 用 `agentModels` + `agentRouting` 为每个智能体覆盖提供商/模型
- 只路由模型、复用当前提供商凭据的路线
- 内置智能体（`Explore` 和 `Plan`[需功能开关]、`verification`[功能开关：需 `VERIFICATION_AGENT` + `tengu_hive_evidence`]、`code-reviewer`[需内联 diff]）可按类型名路由

完整指南见[智能体路由与步数限制](https://github.com/Twigpine/openclaude/blob/main/docs/agent-routing.md)。

## 网页搜索与抓取

[Exa](https://exa.ai) 是默认网页搜索后端。开箱无设置时，非 Anthropic 模型上的 `WebSearch` 用 Exa 的免密钥免费层，带有每秒和每日上限。运行 `/search` 选择后端、添加 API 密钥或测试搜索：

```text
/search              # 选择后端
/search key exa      # 添加 Exa API 密钥（隐藏输入），享受更高上限
/search remove-key   # 删除已保存的 Exa 密钥
/search status       # 显示哪个后端在处理搜索
/search test         # 跑一次测试搜索
/search anysearch    # 选择 AnySearch（免密钥可用）
/search key anysearch # 可选地在隐藏输入里添加 AnySearch API 密钥
/search keenable     # 选择 Keenable（免密钥可用）
/search key keenable # 可选地在隐藏输入里添加 Keenable API 密钥
```

自动链中你已配密钥的其他后端（Tavily、Brave、Firecrawl 等）排在 Exa 免费层之前，DuckDuckGo 是最后兜底。当当前提供商为 Ollama 时，OpenClaude 在免费层之前使用已登录的本地 Ollama 网页搜索端点。设置 `OLLAMA_API_KEY` 可启用托管 Ollama 端点作为兜底。若搜索不应在无密钥时走 Exa，请设 `EXA_FREE_TIER=0`。全部后端与选项见[网页搜索提供商](https://github.com/Twigpine/openclaude/blob/main/src/tools/WebSearchTool/README_SEARCH_PROVIDERS.md)。

如果你把 AI/ML API 用作模型提供商，`/search aimlapi`（或 `WEB_SEARCH_PROVIDER=aimlapi`）会用你已配的 AI/ML API 凭据，通过 AI/ML API Toolbox 的 `web/search` 工具跑搜索：`AIMLAPI_API_KEY`，或当 `OPENAI_BASE_URL` 是标准端点 `https://api.aimlapi.com/v1` 时用 `OPENAI_API_KEY`。每搜一次按可变价格向你的 AI/ML API 余额扣费，每次运行申请 0.025 美元成本上限。它只在你显式选中时使用，永不加入 `auto` 顺序。凭据限制和请求细节见[网页搜索提供商](https://github.com/Twigpine/openclaude/blob/main/src/tools/WebSearchTool/README_SEARCH_PROVIDERS.md#aiml-api-toolbox-websearch)。

AnySearch 可用 `/search anysearch` 或 `WEB_SEARCH_PROVIDER=anysearch` 显式选用。`ANYSEARCH_API_KEY` 可选；匿名访问服务上限更低。设 `ANYSEARCH_MAX_RESULTS` 为 1 到 10 的整数（默认 10）可控制请求结果数。AnySearch 不改变 `auto` 搜索顺序。

Keenable 可用 `/search keenable` 或 `WEB_SEARCH_PROVIDER=keenable` 显式选用。`KEENABLE_API_KEY` 可选；免密钥访问按 IP 限流。Keenable 不改变 `auto` 搜索顺序。

> **注意：** DuckDuckGo 兜底靠抓取搜索结果实现，可能被限流、拦截，或受 DuckDuckGo 服务条款约束。

对 Anthropic 原生后端和 Codex 响应，OpenClaude 保留提供商原生网页搜索行为，除非你用 `/search` 选特定后端（例如 `/search exa`）。

显式选 Ollama 搜索用 `WEB_SEARCH_PROVIDER=ollama`。本地 Ollama 路线使用已配好的 `OPENAI_BASE_URL` 或 `OLLAMA_BASE_URL`；托管搜索只把 `OLLAMA_API_KEY` 发往 `https://ollama.com/api/web_search`。

`WebFetch` 可用，但它的基本 HTTP 加 HTML 转 markdown 路径在 JS 渲染站点或拦截纯 HTTP 请求的站点上仍会失败。

如想用 Firecrawl 驱动的搜索/抓取行为，设置一个 [Firecrawl](https://firecrawl.dev) API 密钥：

```bash
export FIRECRAWL_API_KEY=your-key-here
```

启用 Firecrawl 后：

- `WebSearch` 可在非 Claude 模型的默认免费路径仍为 Exa 免费层时，先用 Firecrawl 搜索 API
- `WebFetch` 改用 Firecrawl 的 scrape 端点而非裸 HTTP，能正确处理 JS 渲染页

[firecrawl.dev](https://firecrawl.dev) 的免费层包含 500 学分。密钥可选。

`WebFetch` 也可用你的 AI/ML API 密钥透过 [AI/ML API](https://aimlapi.com) Toolbox 抓取页面。抓取一页是一次付费的 Toolbox 运行（约 0.0013 美元；每次申请 0.005 美元成本上限），因此只在你选中时使用：

```bash
export AIMLAPI_API_KEY=your-aimlapi-key
export WEB_FETCH_PROVIDER=aimlapi
```

`WEB_FETCH_PROVIDER=aimlapi` 对 `WebFetch` 的优先级高于 Firecrawl 密钥。只设 `AIMLAPI_API_KEY` 而不设它，不会改变页面抓取方式。见 [AI/ML API 设置](https://github.com/Twigpine/openclaude/blob/main/docs/aimlapi-setup.md#webfetch-through-the-aiml-api-toolbox)。

## 无头 gRPC 服务

OpenClaude 可作为带双向流的无头 gRPC 服务运行，把智能体能力集成进其他应用、CI/CD 管线或自定义界面。用 `npm run dev:grpc` 启动；仓库附带一个测试 CLI 客户端。配置和根据 `src/proto/openclaude.proto` 生成客户端，见[无头 gRPC 服务](https://github.com/Twigpine/openclaude/blob/main/docs/grpc-server.md)。

## 开发

源码构建请用 Node.js `>=24.22.1`（推荐默认 Node 26）和 Bun `1.4.4`。

```bash
bun install
bun run build
node dist/cli.mjs
```

日常命令：

- `bun run dev`，从源码构建并启动
- `bun test`，完整单元测试套件（Bun 内置运行器）
- `bun test path/to/file.test.ts`，针对你改动区域的聚焦运行
- `bun run test:coverage`，覆盖率报告到 `coverage/lcov.info`，另有可视报告 `coverage/index.html`（`bun run test:coverage:ui` 只重建界面）
- `bun run smoke`，冒烟检查
- `bun run doctor:runtime`、`bun run verify:privacy`；PR 意图扫描请用[本地推送前验证契约](https://github.com/Twigpine/openclaude/blob/main/CONTRIBUTING.md#validation)里的新鲜上游、显式引用流程

聚焦套件：`bun run test:provider`、`bun run test:provider-recommendation`。

想给启动器模块的编译缓存做基准测试，先构建 CLI 再跑：

```bash
bun run build
bun run benchmark:startup
```

基准测试和构建好的 OpenClaude 启动器都需要 Node `>=24.22.1`，推荐默认 Node 26。

基准测试默认跑 30 次独立进程热运行和 10 次隔离空缓存运行。它报告中位数、四分位距、绝对中位差、首次填充缓存运行、首次预热、Node/OS/CPU 细节、包大小和提交号。直接测 bundle 的计时只作次级诊断；完整启动器结果才是决策信号。用 `bun run benchmark:startup -- --warm-runs 40 --cold-runs 10` 可请求更大样本集。基准测试记录结果而不做 CI 时间阈值强制。

OpenClaude 把 Node 标准编译缓存开关的控制权留给环境。设 `NODE_DISABLE_COMPILE_CACHE=1` 可禁用该优化，包括需要未缓存编译的 V8 覆盖率运行。

在开 PR 或更新 PR 前，请先跑权威的[本地推送前验证契约](https://github.com/Twigpine/openclaude/blob/main/CONTRIBUTING.md#validation)。下面命令适合窄范围迭代，但不能替代该项必需的前置检查：

- `bun run build`
- `bun run smoke`
- 当改动影响共享运行时或提供商逻辑时跑 `bun run test:coverage`
- 对你改的文件和流程跑聚焦的 `bun test ...`

## 仓库结构

- `src/`，核心 CLI/运行时
- `scripts/`，构建、验证与维护脚本
- `docs/`，设置、贡献者和项目文档
- `vscode-extension/openclaude-vscode/`，VS Code 扩展
- `.github/`，仓库自动化、模板和 CI 配置
- `bin/`，CLI 启动器入口

## VS Code 扩展

仓库在 [`vscode-extension/openclaude-vscode`](https://github.com/Twigpine/openclaude/tree/main/vscode-extension/openclaude-vscode) 附带一个 VS Code 扩展，支持 OpenClaude 启动集成、感知提供商的控制中心、编辑器内聊天、主题支持，以及可选的 **Microsoft Foundry / Azure OpenAI** 配置（端点、API 版本、部署、通过 Secret Storage 存的 API 密钥），注入启动的终端。见该目录的 [README](https://github.com/Twigpine/openclaude/blob/main/vscode-extension/openclaude-vscode/README.md)。

## 安全

如认为发现了安全问题，见 [SECURITY.md](https://github.com/Twigpine/openclaude/blob/main/SECURITY.md)。

## 社区

- 用 [GitHub Discussions](https://github.com/Twigpine/openclaude/discussions) 发问答、点子和社区讨论
- 用 [GitHub Issues](https://github.com/Twigpine/openclaude/issues) 报已确认的缺陷和可行动的功能工作
- 加入 [Discord](https://discord.gg/k68zFR6AcB) 与社区实时聊天
- 在 X 上关注 [@twigpine](https://x.com/twigpine) 获取动态和公告

## 贡献

欢迎贡献。较大的改动请先开 issue，让范围在动手前明确。构建、测试和 PR 前验证命令见[开发](#开发)。

## 免责声明

OpenClaude 是独立的社区项目，与 Anthropic 无隶属关系，未经其背书或赞助。

OpenClaude 起源于 Claude Code 代码库，此后已大幅改造以支持多提供商和开放使用。“Claude”和“Claude Code”是 Anthropic PBC 的商标。详见 [LICENSE](LICENSE)。

## 许可证

OpenClaude 贡献者修改的部分为 MIT；派生的 Claude Code 仍归 Anthropic。详见 [LICENSE](LICENSE)。

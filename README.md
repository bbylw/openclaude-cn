# OpenClaude 中文站

本站是 [OpenClaude](https://github.com/Twigpine/openclaude) 的中文落地页，内容同步自上游 [Twigpine/openclaude](https://github.com/Twigpine/openclaude)（当前版本 v0.38.0）与官方文档站 [openclaude.twigpine.com](https://openclaude.twigpine.com/docs/)。上游 CLI 源码不在本仓库。

## 快速开始

```bash
npm install -g @twigpine/openclaude@latest
openclaude
```

在 OpenClaude 内部：

- `/provider` 引导式提供商设置与配置保存
- `/onboard-github` GitHub Models 入门引导
- `/search` 选择网页搜索后端（默认 Exa）或添加搜索 API key

> 需要 Node.js `>=24.22.1`（Node 26 为推荐/默认版本）。Bun 仅在源码构建和本地开发时需要。

## 站点技术栈

本站单页结构不变，工具链已迁到最新版：

| 工具         | 版本                                                    |
| ------------ | ------------------------------------------------------- |
| vite-plus    | ^1.10.0                                                 |
| pnpm         | 12.29.0（`packageManager` 锁定）                        |
| Tailwind CSS | ^4.3.5（`@tailwindcss/vite`）                           |
| Node.js      | >=24.11.0（vite-plus 要求；`.node-version` 为 24.22.1） |

主题（brand 色板、字体、动画）放在 `src/style.css` 的 `@theme` 中；复制按钮与滚动显现逻辑放在 `src/main.ts`，页面通过 `<script type="module" src="/src/main.ts">` 引入。

## 开发

```bash
pnpm install
pnpm dev      # 本地开发（vp dev）
pnpm build    # 生产构建（vp build，输出 dist/）
pnpm preview  # 预览构建结果
pnpm check    # vp check（lint + format 检查）
```

## 内容要点

- 安装命令、GitHub、npm、文档链接全部指向 Twigpine 上游与官方文档站
- 提供商表按上游文档站分组整理：订阅登录（Codex OAuth、xAI OAuth、GitHub Models）、网关（Twigpine OpenGateway、AI/ML API、OpenRouter 等）、厂商直连（OpenAI、Gemini、DeepSeek、Kimi、GLM、MiMo 等）、本地（Ollama、LM Studio、Atomic Chat）
- 200+ 模型、Code-mode、后台会话（`--bg` / `ps` / `logs` / `wait`）等新功能已补入页面
- 网页搜索默认后端为 Exa（DuckDuckGo 为最后兜底），Firecrawl 为可选增强

## 部署

仓库根目录保留 `CNAME`（`openclaude.ndjp.net`），构建时由 Vite 复制到 `dist/`。推送到 `main` 分支后，`.github/workflows/deploy.yml` 会自动用 pnpm 执行 `pnpm build` 并发布 `dist/` 到 GitHub Pages。在 GitHub 仓库设置里，请确保 Pages 的部署来源选为 GitHub Actions。

## 许可证

见 [LICENSE](LICENSE)。OpenClaude 为独立社区项目，与 Anthropic 无关联；"Claude" 与 "Claude Code" 是 Anthropic PBC 的商标。

> 汉化自 https://github.com/Twigpine/openclaude ，文档参考 https://openclaude.twigpine.com/docs/

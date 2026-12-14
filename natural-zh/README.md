# 中文自然表达

启用 `natural-zh` 后，中文回答会按读者和场合调整措辞、语序、分段和排版。内容、详略和格式由具体任务决定。各宿主读取同一份正文。[查看提示词](提示词.md)

| 宿主 | 接入方式 |
|---|---|
| Codex | 合并 marketplace 后安装并启用 `natural-zh`，再审阅并信任插件的会话钩子。见[项目级安装说明](../codex-plugin-add.md)。 |
| Claude Code | 用 `/plugin marketplace add https://github.com/Y2138/zz-agent-plugins` 添加来源，再用 `/plugin install natural-zh@zz-agent-plugins` 安装，随后开启新会话。 |
| ZCode | 在插件市场添加 `Y2138/zz-agent-plugins` 或选择本地仓库根目录。从个人市场安装并启用 `natural-zh`，开启新会话。 |
| DeepSeek Harness | 将 `natural-zh` bundle 添加到要使用的 profile，由它追加系统提示。见下方命令。 |
| Pi Coding Agent | 启动时传入 `pi --append-system-prompt /路径/natural-zh/提示词.md`。也可将正文合并到 Pi 实际加载的 `AGENTS.md`。 |
| 其他宿主 | 将正文追加到宿主支持的系统提示或指令文件，例如 `AGENTS.md`。已有会话启动注入时，可以让它读取并返回这份正文。每个宿主选一种入口即可。 |

Codex、Claude Code 和 ZCode 共用 `SessionStart` 钩子，需要 `PATH` 中有 `node`。钩子将提示词作为会话上下文返回。也可以把提示词正文合并到宿主读取的指令文件。

### DeepSeek Harness

`natural-zh` bundle 支持 DeepSeek Harness `0.3.0-rc.1`。桌面端可从插件页安装。本地 CLI 安装时先退出桌面端，并传入插件的绝对路径。

```bash
dsh plugin --profile desktop add "link:/absolute/path/to/zz-agent-plugins/natural-zh"
```

也可从 Git 仓库安装插件子目录。

```bash
dsh plugin --profile desktop add "https://github.com/Y2138/zz-agent-plugins.git#path:/natural-zh"
```

## 参考来源

会话提示词独立编写，参考了以下项目的表达原则。

- 简化表达时保留原意、条件和责任归属。[说人话](https://github.com/MrGeDiao/shuorenhua)
- 按用途选语体，保持事实和证据强度。[去 AI 味](https://github.com/LifelongLazyLearner/qu-ai-wei)
- 按上下文判断重复、排比和标点是否起作用。[Humanizer-zh](https://github.com/op7418/humanizer-zh)
- 按已有材料决定篇幅，让每段带来新信息。[活人感写作](https://github.com/KKKKhazix/human-writing)
- 留意生硬语序、空转铺垫和机械重复。[Lieflat Less AI Tone](https://github.com/larashero3-dotcom/lieflat-less-ai-tone) · [上游许可证（CC BY-NC 4.0）](https://github.com/larashero3-dotcom/lieflat-less-ai-tone/blob/main/LICENSE)

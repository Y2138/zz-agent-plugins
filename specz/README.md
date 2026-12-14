# Specz 插件

当前版本 `2.7.0`

Specz 在跨会话开发、交接或审批时保存工程状态。普通单次任务直接执行。实现涉及哪些模块由任务需要和代码事实决定。

## 恢复工作

说“继续上次的广告预算联调”或直接提供账本路径。路径未知时，Specz 在当前项目的 `specs/` 或业务流程指定的目录读取候选摘要，结合工单、目标和分支确认任务。可在仓库根目录手动查看候选。

```bash
node specz/skills/specz/scripts/discover.mjs ./specs
```

默认列出进行中、阻塞及状态待核对的任务，追加 `--all` 可回访已完成任务。缺少 Node 时可直接读取各任务的 `状态.md`。同名任务由关联信息区分，仍有歧义时再请用户选择。

## 保存进度

主执行者维护 `specs/<中文任务名>/状态.md`。每个交付结果只记录一次进展和验证证据，Git 信息只包含工作分支、基准提交和本任务提交。既有业务流程可继续使用阶段字段。

| 写回节点 | 保存内容 |
|---|---|
| 建账 | 目标、验收、已确认决策和起点 |
| 关键变化 | 独立结果、影响下一步的变化、难从代码还原的中间成果 |
| 暂停或交接 | 在恢复提示中写明中断位置、待核对的操作与下一步 |
| 交付 | 覆盖实际交付版本的证据和完成状态，清除过期提示 |

相邻节点合并写入。审批、审计和高风险操作按需补充批准依据与风险处置。详见[状态模板](skills/specz/references/状态模板.md)和[治理模式](skills/specz/references/治理模式.md)。

## 设计文档

需要独立设计时，`specz` 委派 `specz-brief` 更新已有文档或在账本旁生成 `评审说明.md`。用户也可显式调用 `specz-brief`，默认写入 `docs/<中文方案名>-评审说明.md`。

[评审模板](skills/specz-brief/references/评审文档模板.md)以设计摘要和功能主线为基础。交互、工程契约、数据库、专项验证和上线回退按需展开。实际执行进度与验证结果保存在账本或已有报告中。

## 安装

Claude Code：

```text
/plugin marketplace add https://github.com/Y2138/zz-agent-plugins
```

Codex 按仓库根目录 `codex-plugin-add.md` 合并 marketplace，不覆盖已有插件配置。

ZCode 在插件市场添加 `Y2138/zz-agent-plugins`，从个人市场安装并启用 `specz`。Codex、Claude Code 和 ZCode 均提供任务恢复与设计文档技能。

Pi Coding Agent 从仓库根目录安装时会同时发现 Specz 与 Specx 的 skills；只有 Specx 保留 workflow reminder extension。

### DeepSeek Harness

`specz` bundle 支持 DeepSeek Harness `0.3.0-rc.1`，安装后向 `ctx.skills` 注册两个技能。

- `specz`：模型和用户都可调用，进入状态协议主流程。
- `specz-brief`：仅用户显式调用（输入 `/specz-brief`）；模型侧不进入技能目录，由 `specz` 按 `../specz-brief/SKILL.md` 直接读取。

本地路径安装（路径必须是绝对路径；桌面端可在插件页安装，使用 CLI 时先完全退出桌面端）：

```bash
dsh plugin --profile desktop add "link:/absolute/path/to/zz-agent-plugins/specz"
```

从 Git 仓库安装 `specz` 子目录：

```bash
dsh plugin --profile desktop add "https://github.com/Y2138/zz-agent-plugins.git#path:/specz"
```

安装会作为 bundle 追加到当前 profile，不覆盖已有插件；也可在插件页停用或移除。技能正文直接复用本目录的 `skills/`，不复制文件；`references/` 与 `specz-brief` 通过技能资源目录按需读取。

# PRD Designz

面向 PRD 到 UI 工作流的设计与原型 skill 集。

## Skills

- **design-md**：从需求创建 DESIGN.md 和高保真 HTML 原型，适用于新产品或页面设计方向。
- **extract-design-md**：从已有前端项目、运行页面、截图或样式配置中提取轻量 DESIGN.md。
- **project-ui-prototyper**：使用已有项目 UI 规则，从 PRD、需求、截图、线框图或草图生成与项目一致的 DESIGN.md 和 HTML 原型。

## 推荐流程

- 新产品或新页面：使用 `design-md` 建立设计方向并生成原型。
- 存量项目：先用 `extract-design-md` 提取 `DESIGN.md`，再用 `project-ui-prototyper` 生成项目一致原型。

## 使用场景

- 从需求建立新产品设计方向
- 将现有产品 UI 系统提炼为可移植的 `DESIGN.md`
- 将 PRD 页面、产品草图或线框图转化为匹配已有项目 UI 系统的原型

## 安装

### DeepSeek Harness

`prd-designz` bundle 支持 DeepSeek Harness `0.3.0-rc.1`，安装后向 `ctx.skills` 注册 3 个技能，模型和用户均可调用。

- `design-md`
- `extract-design-md`
- `project-ui-prototyper`

本地路径安装（路径必须是绝对路径；桌面端可在插件页安装，使用 CLI 时先完全退出桌面端）：

```bash
dsh plugin --profile desktop add "link:/absolute/path/to/zz-agent-plugins/prd-designz"
```

从 Git 仓库安装 `prd-designz` 子目录：

```bash
dsh plugin --profile desktop add "https://github.com/Y2138/zz-agent-plugins.git#path:/prd-designz"
```

安装会作为 bundle 追加到当前 profile，不覆盖已有插件；也可在插件页停用或移除。技能正文直接复用本目录的 `skills/`，`assets/`、`examples/` 与 `references/` 通过技能资源目录按需读取。

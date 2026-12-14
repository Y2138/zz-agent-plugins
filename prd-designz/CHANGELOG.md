# Changelog

## 0.3.1

- 支持在 DeepSeek Harness `0.3.0-rc.1` 中安装和加载三个设计与原型技能。

## 0.3.0 - 2026-12-03

- 精简为 `design-md`、`extract-design-md`、`project-ui-prototyper` 三个技能。
- 移除 `project-ui-skill-builder`，不再生成项目专属原型 skill 和 React/Tailwind assets。
- 将 `project-design-md` 重命名为 `extract-design-md`，继续负责从存量项目提取轻量 `DESIGN.md`。
- `design-md` 保留为新项目设计主入口；存量项目按 `extract-design-md` → `project-ui-prototyper` 使用。
- 同步更新 DeepSeek Harness 注册、双端清单、README 与 marketplace 描述。

## 0.2.0 - 2026-12-03

- 新增 DeepSeek Harness 插件接入：提供 bundle patch、技能 provider、locale 与图标。
- 安装后向 `ctx.skills` 注册 `design-md`、`project-design-md`、`project-ui-skill-builder`、`project-ui-prototyper` 四个技能，模型和用户均可调用。
- 支持从本地目录或 GitHub 子目录以 bundle 方式安装，技能正文、`references/`、`assets/` 与 `examples/` 直接复用 `skills/`。
- 优化 `design-md`：新增 Fact Ledger，要求涉及品牌、产品、技术、人物、地点、机构、数据时先验证事实再进入设计决策。
- 强化内容型视觉作品的图片门禁：静态科普网站、设计海报、品牌官网、产品展示页需要真图时必须先建立 Image Ledger。
- 强化设计方向顾问：新增随机设计哲学、获奖/高水准作品结构、顶级设计师/机构方法三锚点，避免默认收敛到安全极简。
- 更新 `design-md` reference 与测试提示，覆盖事实遵循、真图优先和方向多样性场景。

## 0.1.1 - 2026-06-02

- 更新 `design-md`：新增品牌官网、营销页、产品展示场景的可选创意增强流程。
- 新增 `references/creative-enhancement.md`：按需加载 visual thesis、首屏契约、section 契约和动效预算。
- 保持 `design-md` 主流程轻量：创意增强决策写入现有 DESIGN.md 章节，不新增 DESIGN.md 结构。

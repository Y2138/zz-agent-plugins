# Teachz

给 Teachz 一个主题或一份资料，就可以制作互动课、教案和课堂演示，也可以直接开始逐题辅导。默认按零基础成人设计约十分钟的互动课。插件独立运行，生成的单文件 HTML 可离线使用。

## 使用示例

| 想做的事 | 可以这样说 |
|---|---|
| 自己动手学 | 用 Teachz 教我读懂市盈率，让我试着改变股价和每股收益。 |
| 准备授课 | 用 Teachz 给初中生做一份 15 分钟的概率教案，只有硬币和黑板。 |
| 现场演示 | 用 Teachz 给产品经理做一套能投屏的 HTTP 缓存演示，配讲者提示。 |
| 跟着学 | 用 Teachz 带我逐段读这篇文章，每次出一道题，等我回答再继续。 |

随包样例可以在自学与投屏之间切换。先试「只降价」，再试「盈利也下降」，观察同一股价下的两种结果。[市盈率互动课](skills/teachz/assets/市盈率.html)

## 安装

四个宿主共用 `skills/teachz/`，包含教学指令和样例。生成文件需要宿主具备写入权限。

| 宿主 | 接入方式 |
|---|---|
| Codex | 按[项目级安装说明](../codex-plugin-add.md)合并市场，安装并启用 `teachz`，输入 `$teachz` 和主题。 |
| Claude Code | 用 `/plugin marketplace add https://github.com/Y2138/zz-agent-plugins` 添加来源，再用 `/plugin install teachz@zz-agent-plugins` 安装。用 `/teachz:teachz` 调用。 |
| ZCode | 在插件市场添加本地仓库根目录或 `Y2138/zz-agent-plugins`，在个人市场安装 Teachz，选择 `teachz` 技能。 |
| DeepSeek Harness | 项目级 Agent Skills 接入。将本插件的 `skills/teachz/` 整个目录合并到项目 `.agents/skills/teachz/`，保留其他技能。进入项目后选择 `teachz`。 |

## 设计参考

教学流程借鉴了交互探索、精读复述、持续辅导、课堂评估和网页演示的设计思路。[Explorable](https://github.com/mbappewu/explorable) · [Article Study](https://github.com/yunshu0909/yunshu_skillshub/tree/master/learning/article-study) · [Teach](https://github.com/mattpocock/skills/tree/main/skills/productivity/teach) · [K-12 Teacher Skills](https://github.com/anthropics/k12-teacher-skills) · [Frontend Slides](https://github.com/zarazhangrui/frontend-slides)

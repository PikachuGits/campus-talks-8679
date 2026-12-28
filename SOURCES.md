# 校招宣讲日程 · 材料来源与授权

## 创作过程

按实际前端项目的委托、变更、实现和验收流程独立拟制。场景及数据为合成示例，未导入客户生产资料、真实个人记录、有效凭证或外站图片。原生网页只调用浏览器与系统能力，未打包外部字体、地图、音视频或第三方脚本。测试截图为本地渲染的自制页面。

- 样本按「按预计抵达时刻逐场核对并定位下一场」设计。固定现在为 14:00。五场分别在 10、15、30、45、60 分钟后开始。把各场独立比较，恰好准点也可入场。 原始样例选择 15、30、46 等整数，以有效选择、临界变化及后续状态构成八步流程。独立期望由业务规则手算，见 [量表](rubric/acceptance.md)。
- 校园海报用原创 SVG 几何图层搭建，钟楼指针表示两点，配建筑立面、连廊、树冠和折纸。五枚单位几何标记只用于区分样本。 双尺寸设计标注沿用同一原创场景路径。插图为合成视觉，不依赖真实位置或运营方授权。
- 作答与评测隔离。交付网页由自制源文件、样本和 SVG 编译，不包含期望表、测试库或外部服务。

「本单许可」详见 [LICENSE.md](LICENSE.md)。就创作方有权授予的部分，授权本单客户、平台及其授权的使用者用作 AI 模型训练、评测、改写加工、汇编及所需再分发。其他人取得副本不自动获得上述权利。第三方工具与声明按其原条款。

## 开发与测试环境

Node.js 22.22.3、npm 10.9.8 和 Chromium 160.0.8195.19 为本地实测环境，不含这些软件的可执行文件。根目录与 reference/ 的 npm 锁定同一依赖树，安装时向上游取得库与其完整声明。附带的许可证、通知和第三方说明原件逐一来自已安装的对应 npm 包。未分发 node_modules。

| 包与来源 | 用途 | 上游条款及通知 |
|---|---|---|
| [playwright 1.66.0](https://registry.npmjs.org/playwright/-/playwright-1.66.0.tgz) | 测试驱动，Microsoft 等，Apache-2.0 | [LICENSE](licenses/playwright/LICENSE) · [NOTICE](licenses/playwright/NOTICE) · [第三方](licenses/playwright/ThirdPartyNotices.txt) |
| [playwright-core 1.66.0](https://registry.npmjs.org/playwright-core/-/playwright-core-1.66.0.tgz) | 测试间接依赖，Microsoft 等，Apache-2.0 | [LICENSE](licenses/playwright-core/LICENSE) · [NOTICE](licenses/playwright-core/NOTICE) · [第三方](licenses/playwright-core/ThirdPartyNotices.txt) |

## 文件台账

[完整性索引](rubric/files.json)用于发现误改，不替代授权。

| 文件 | 作者 | 来源及制作 | 版本 | 条款 |
|---|---|---|---|---|
| `.gitignore` | 本题创作方，AI 辅助 | 本题构建、测试或工作流配置 | 1.0 | 本单许可 |
| `.npmrc` | 本题创作方，AI 辅助 | 本题构建、测试或工作流配置 | 1.0 | 本单许可 |
| `ACCEPTANCE.md` | 本题创作方，AI 辅助 | 本题交接、验收、说明或许可 | 1.0 | 本单许可 |
| `LICENSE.md` | 本题创作方，AI 辅助 | 本题交接、验收、说明或许可 | 1.0 | 本单许可 |
| `README.md` | 本题创作方，AI 辅助 | 本题交接、验收、说明或许可 | 1.0 | 本单许可 |
| `SOURCES.md` | 本题创作方，AI 辅助 | 本题交接、验收、说明或许可 | 1.0 | 本单许可 |
| `brief/README.md` | 本题创作方，AI 辅助 | 根据招聘求职场景拟制的模拟委托 | 1.0 | 本单许可 |
| `dist/index.html` | 本题创作方，AI 辅助 | 由本题源码、场景图与 JSON 构建的独立成品 | 1.0 | 本单许可 |
| `inputs/README.md` | 本题创作方，AI 辅助 | 按本题业务常量与边界编制的合成资料 | 1.0 | 本单许可 |
| `inputs/cases.json` | 本题创作方，AI 辅助 | 按本题业务常量与边界编制的合成资料 | 1.0 | 本单许可 |
| `inputs/desktop.svg` | 本题创作方，AI 辅助 | 自绘场景路径及布局几何标注 | 1.0 | 本单许可 |
| `inputs/phone.svg` | 本题创作方，AI 辅助 | 自绘场景路径及布局几何标注 | 1.0 | 本单许可 |
| `inputs/rules.json` | 本题创作方，AI 辅助 | 按本题业务常量与边界编制的合成资料 | 1.0 | 本单许可 |
| `inputs/scene.svg` | 本题创作方，AI 辅助 | 自绘场景路径及布局几何标注 | 1.0 | 本单许可 |
| `licenses/playwright-core/LICENSE` | Microsoft 等上游作者 | playwright-core npm 安装目录随附原文 | 1.66.0 | 上游原条款 |
| `licenses/playwright-core/NOTICE` | Microsoft 等上游作者 | playwright-core npm 安装目录随附原文 | 1.66.0 | 上游原条款 |
| `licenses/playwright-core/ThirdPartyNotices.txt` | Microsoft 等上游作者 | playwright-core npm 安装目录随附原文 | 1.66.0 | 上游原条款 |
| `licenses/playwright/LICENSE` | Microsoft 等上游作者 | playwright npm 安装目录随附原文 | 1.66.0 | 上游原条款 |
| `licenses/playwright/NOTICE` | Microsoft 等上游作者 | playwright npm 安装目录随附原文 | 1.66.0 | 上游原条款 |
| `licenses/playwright/ThirdPartyNotices.txt` | Microsoft 等上游作者 | playwright npm 安装目录随附原文 | 1.66.0 | 上游原条款 |
| `package-lock.json` | 本题创作方，AI 辅助 | npm 包元数据及公开校验值，不含第三方实现 | 1.0 | 本单许可 |
| `package.json` | 本题创作方，AI 辅助 | 本题构建、测试或工作流配置 | 1.0 | 本单许可 |
| `reference/.npmrc` | 本题创作方，AI 辅助 | 本题构建、测试或工作流配置 | 1.0 | 本单许可 |
| `reference/README.md` | 本题创作方，AI 辅助 | 本题交接、验收、说明或许可 | 1.0 | 本单许可 |
| `reference/dist/index.html` | 本题创作方，AI 辅助 | 由本题源码、场景图与 JSON 构建的独立成品 | 1.0 | 本单许可 |
| `reference/package-lock.json` | 本题创作方，AI 辅助 | npm 包元数据及公开校验值，不含第三方实现 | 1.0 | 本单许可 |
| `reference/package.json` | 本题创作方，AI 辅助 | 本题构建、测试或工作流配置 | 1.0 | 本单许可 |
| `reference/src/page.css` | 本题创作方，AI 辅助 | 原创页面结构、系统字排版或交互逻辑 | 1.0 | 本单许可 |
| `reference/src/page.html` | 本题创作方，AI 辅助 | 原创页面结构、系统字排版或交互逻辑 | 1.0 | 本单许可 |
| `reference/src/page.js` | 本题创作方，AI 辅助 | 原创页面结构、系统字排版或交互逻辑 | 1.0 | 本单许可 |
| `reference/tools/build.mjs` | 本题创作方，AI 辅助 | 本题构建、测试或工作流配置 | 1.0 | 本单许可 |
| `reference/tools/serve.mjs` | 本题创作方，AI 辅助 | 本题构建、测试或工作流配置 | 1.0 | 本单许可 |
| `rubric/README.md` | 本题创作方，AI 辅助 | 本题交接、验收、说明或许可 | 1.0 | 本单许可 |
| `rubric/acceptance.md` | 本题创作方，AI 辅助 | 本题交接、验收、说明或许可 | 1.0 | 本单许可 |
| `rubric/audit.mjs` | 本题创作方，AI 辅助 | 本题构建、测试或工作流配置 | 1.0 | 本单许可 |
| `rubric/evidence/clean.log` | 本题创作方，AI 辅助 | 解压副本的本地安装、构建、交互及故障检查输出 | 1.0 | 本单许可 |
| `rubric/evidence/key/1280/T1.jpg` | 本题创作方，AI 辅助 | 本地 Chromium 测试页面截图 | 1.0 | 本单许可 |
| `rubric/evidence/key/1280/T2.jpg` | 本题创作方，AI 辅助 | 本地 Chromium 测试页面截图 | 1.0 | 本单许可 |
| `rubric/evidence/key/1280/T3.jpg` | 本题创作方，AI 辅助 | 本地 Chromium 测试页面截图 | 1.0 | 本单许可 |
| `rubric/evidence/key/1280/T4.jpg` | 本题创作方，AI 辅助 | 本地 Chromium 测试页面截图 | 1.0 | 本单许可 |
| `rubric/evidence/key/1280/first-difference.json` | 本题创作方，AI 辅助 | 脚本采集的操作记录、期望及首偏差 | 1.0 | 本单许可 |
| `rubric/evidence/key/1280/steps.json` | 本题创作方，AI 辅助 | 脚本采集的操作记录、期望及首偏差 | 1.0 | 本单许可 |
| `rubric/evidence/key/390/T1.jpg` | 本题创作方，AI 辅助 | 本地 Chromium 测试页面截图 | 1.0 | 本单许可 |
| `rubric/evidence/key/390/T2.jpg` | 本题创作方，AI 辅助 | 本地 Chromium 测试页面截图 | 1.0 | 本单许可 |
| `rubric/evidence/key/390/T3.jpg` | 本题创作方，AI 辅助 | 本地 Chromium 测试页面截图 | 1.0 | 本单许可 |
| `rubric/evidence/key/390/T4.jpg` | 本题创作方，AI 辅助 | 本地 Chromium 测试页面截图 | 1.0 | 本单许可 |
| `rubric/evidence/key/390/first-difference.json` | 本题创作方，AI 辅助 | 脚本采集的操作记录、期望及首偏差 | 1.0 | 本单许可 |
| `rubric/evidence/key/390/steps.json` | 本题创作方，AI 辅助 | 脚本采集的操作记录、期望及首偏差 | 1.0 | 本单许可 |
| `rubric/evidence/normal/1280/T1.jpg` | 本题创作方，AI 辅助 | 本地 Chromium 测试页面截图 | 1.0 | 本单许可 |
| `rubric/evidence/normal/1280/T2.jpg` | 本题创作方，AI 辅助 | 本地 Chromium 测试页面截图 | 1.0 | 本单许可 |
| `rubric/evidence/normal/1280/T3.jpg` | 本题创作方，AI 辅助 | 本地 Chromium 测试页面截图 | 1.0 | 本单许可 |
| `rubric/evidence/normal/1280/T4.jpg` | 本题创作方，AI 辅助 | 本地 Chromium 测试页面截图 | 1.0 | 本单许可 |
| `rubric/evidence/normal/1280/T5.jpg` | 本题创作方，AI 辅助 | 本地 Chromium 测试页面截图 | 1.0 | 本单许可 |
| `rubric/evidence/normal/1280/T6.jpg` | 本题创作方，AI 辅助 | 本地 Chromium 测试页面截图 | 1.0 | 本单许可 |
| `rubric/evidence/normal/1280/T7.jpg` | 本题创作方，AI 辅助 | 本地 Chromium 测试页面截图 | 1.0 | 本单许可 |
| `rubric/evidence/normal/1280/T8.jpg` | 本题创作方，AI 辅助 | 本地 Chromium 测试页面截图 | 1.0 | 本单许可 |
| `rubric/evidence/normal/1280/first-difference.json` | 本题创作方，AI 辅助 | 脚本采集的操作记录、期望及首偏差 | 1.0 | 本单许可 |
| `rubric/evidence/normal/1280/steps.json` | 本题创作方，AI 辅助 | 脚本采集的操作记录、期望及首偏差 | 1.0 | 本单许可 |
| `rubric/evidence/normal/390/T1.jpg` | 本题创作方，AI 辅助 | 本地 Chromium 测试页面截图 | 1.0 | 本单许可 |
| `rubric/evidence/normal/390/T2.jpg` | 本题创作方，AI 辅助 | 本地 Chromium 测试页面截图 | 1.0 | 本单许可 |
| `rubric/evidence/normal/390/T3.jpg` | 本题创作方，AI 辅助 | 本地 Chromium 测试页面截图 | 1.0 | 本单许可 |
| `rubric/evidence/normal/390/T4.jpg` | 本题创作方，AI 辅助 | 本地 Chromium 测试页面截图 | 1.0 | 本单许可 |
| `rubric/evidence/normal/390/T5.jpg` | 本题创作方，AI 辅助 | 本地 Chromium 测试页面截图 | 1.0 | 本单许可 |
| `rubric/evidence/normal/390/T6.jpg` | 本题创作方，AI 辅助 | 本地 Chromium 测试页面截图 | 1.0 | 本单许可 |
| `rubric/evidence/normal/390/T7.jpg` | 本题创作方，AI 辅助 | 本地 Chromium 测试页面截图 | 1.0 | 本单许可 |
| `rubric/evidence/normal/390/T8.jpg` | 本题创作方，AI 辅助 | 本地 Chromium 测试页面截图 | 1.0 | 本单许可 |
| `rubric/evidence/normal/390/first-difference.json` | 本题创作方，AI 辅助 | 脚本采集的操作记录、期望及首偏差 | 1.0 | 本单许可 |
| `rubric/evidence/normal/390/steps.json` | 本题创作方，AI 辅助 | 脚本采集的操作记录、期望及首偏差 | 1.0 | 本单许可 |
| `rubric/evidence/report.json` | 本题创作方，AI 辅助 | 脚本采集的操作记录、期望及首偏差 | 1.0 | 本单许可 |
| `rubric/evidence/reset/1280/T1.jpg` | 本题创作方，AI 辅助 | 本地 Chromium 测试页面截图 | 1.0 | 本单许可 |
| `rubric/evidence/reset/1280/T2.jpg` | 本题创作方，AI 辅助 | 本地 Chromium 测试页面截图 | 1.0 | 本单许可 |
| `rubric/evidence/reset/1280/T3.jpg` | 本题创作方，AI 辅助 | 本地 Chromium 测试页面截图 | 1.0 | 本单许可 |
| `rubric/evidence/reset/1280/T4.jpg` | 本题创作方，AI 辅助 | 本地 Chromium 测试页面截图 | 1.0 | 本单许可 |
| `rubric/evidence/reset/1280/T5.jpg` | 本题创作方，AI 辅助 | 本地 Chromium 测试页面截图 | 1.0 | 本单许可 |
| `rubric/evidence/reset/1280/T6.jpg` | 本题创作方，AI 辅助 | 本地 Chromium 测试页面截图 | 1.0 | 本单许可 |
| `rubric/evidence/reset/1280/T7.jpg` | 本题创作方，AI 辅助 | 本地 Chromium 测试页面截图 | 1.0 | 本单许可 |
| `rubric/evidence/reset/1280/T8.jpg` | 本题创作方，AI 辅助 | 本地 Chromium 测试页面截图 | 1.0 | 本单许可 |
| `rubric/evidence/reset/1280/first-difference.json` | 本题创作方，AI 辅助 | 脚本采集的操作记录、期望及首偏差 | 1.0 | 本单许可 |
| `rubric/evidence/reset/1280/steps.json` | 本题创作方，AI 辅助 | 脚本采集的操作记录、期望及首偏差 | 1.0 | 本单许可 |
| `rubric/evidence/reset/390/T1.jpg` | 本题创作方，AI 辅助 | 本地 Chromium 测试页面截图 | 1.0 | 本单许可 |
| `rubric/evidence/reset/390/T2.jpg` | 本题创作方，AI 辅助 | 本地 Chromium 测试页面截图 | 1.0 | 本单许可 |
| `rubric/evidence/reset/390/T3.jpg` | 本题创作方，AI 辅助 | 本地 Chromium 测试页面截图 | 1.0 | 本单许可 |
| `rubric/evidence/reset/390/T4.jpg` | 本题创作方，AI 辅助 | 本地 Chromium 测试页面截图 | 1.0 | 本单许可 |
| `rubric/evidence/reset/390/T5.jpg` | 本题创作方，AI 辅助 | 本地 Chromium 测试页面截图 | 1.0 | 本单许可 |
| `rubric/evidence/reset/390/T6.jpg` | 本题创作方，AI 辅助 | 本地 Chromium 测试页面截图 | 1.0 | 本单许可 |
| `rubric/evidence/reset/390/T7.jpg` | 本题创作方，AI 辅助 | 本地 Chromium 测试页面截图 | 1.0 | 本单许可 |
| `rubric/evidence/reset/390/T8.jpg` | 本题创作方，AI 辅助 | 本地 Chromium 测试页面截图 | 1.0 | 本单许可 |
| `rubric/evidence/reset/390/first-difference.json` | 本题创作方，AI 辅助 | 脚本采集的操作记录、期望及首偏差 | 1.0 | 本单许可 |
| `rubric/evidence/reset/390/steps.json` | 本题创作方，AI 辅助 | 脚本采集的操作记录、期望及首偏差 | 1.0 | 本单许可 |
| `rubric/evidence/stale/1280/T1.jpg` | 本题创作方，AI 辅助 | 本地 Chromium 测试页面截图 | 1.0 | 本单许可 |
| `rubric/evidence/stale/1280/T2.jpg` | 本题创作方，AI 辅助 | 本地 Chromium 测试页面截图 | 1.0 | 本单许可 |
| `rubric/evidence/stale/1280/T3.jpg` | 本题创作方，AI 辅助 | 本地 Chromium 测试页面截图 | 1.0 | 本单许可 |
| `rubric/evidence/stale/1280/T4.jpg` | 本题创作方，AI 辅助 | 本地 Chromium 测试页面截图 | 1.0 | 本单许可 |
| `rubric/evidence/stale/1280/first-difference.json` | 本题创作方，AI 辅助 | 脚本采集的操作记录、期望及首偏差 | 1.0 | 本单许可 |
| `rubric/evidence/stale/1280/steps.json` | 本题创作方，AI 辅助 | 脚本采集的操作记录、期望及首偏差 | 1.0 | 本单许可 |
| `rubric/evidence/stale/390/T1.jpg` | 本题创作方，AI 辅助 | 本地 Chromium 测试页面截图 | 1.0 | 本单许可 |
| `rubric/evidence/stale/390/T2.jpg` | 本题创作方，AI 辅助 | 本地 Chromium 测试页面截图 | 1.0 | 本单许可 |
| `rubric/evidence/stale/390/T3.jpg` | 本题创作方，AI 辅助 | 本地 Chromium 测试页面截图 | 1.0 | 本单许可 |
| `rubric/evidence/stale/390/T4.jpg` | 本题创作方，AI 辅助 | 本地 Chromium 测试页面截图 | 1.0 | 本单许可 |
| `rubric/evidence/stale/390/first-difference.json` | 本题创作方，AI 辅助 | 脚本采集的操作记录、期望及首偏差 | 1.0 | 本单许可 |
| `rubric/evidence/stale/390/steps.json` | 本题创作方，AI 辅助 | 脚本采集的操作记录、期望及首偏差 | 1.0 | 本单许可 |
| `rubric/expected.json` | 本题创作方，AI 辅助 | 独立手算答案及按序操作表 | 1.0 | 本单许可 |
| `rubric/files.json` | 本题创作方，AI 辅助 | SHA-256 完整性索引，自身不列入摘要 | 1.0 | 本单许可 |
| `rubric/test.mjs` | 本题创作方，AI 辅助 | 本题构建、测试或工作流配置 | 1.0 | 本单许可 |
| `rubric/uniqueness.md` | 本题创作方，AI 辅助 | 本题交接、验收、说明或许可 | 1.0 | 本单许可 |
| `verify.mjs` | 本题创作方，AI 辅助 | 本题构建、测试或工作流配置 | 1.0 | 本单许可 |

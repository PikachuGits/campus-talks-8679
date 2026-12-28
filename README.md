# 校招宣讲日程

**招聘求职 · Visual Coding 网站开发 · 中等 · #00399**

毕业生从宿舍出发，希望在路上就能找到还赶得上的宣讲。 选择从现在到会场要花的分钟数，核对抵达时刻、下一场、各场提前量或迟到量，再打开场地指引。

[打开独立网页](dist/index.html) · [从源码运行](reference/README.md) · [验收对应](ACCEPTANCE.md) · [来源与权利](SOURCES.md)

![校招宣讲日程 桌面操作](rubric/evidence/normal/1280/T2.jpg)

## 如何使用

答题者只拿 [brief](brief/README.md) 和 [inputs](inputs/README.md) 两个同级目录。评测方另外保留 [参考成品](reference/dist/index.html)、[八步量表](rubric/acceptance.md) 和 [独立答案](rubric/expected.json)。

把可到达分钟从 15 调到 30，可赶上场次由 4场 变为 3场。再选择 46，应显示 1场。 还可以展开「零帆科技」查看进场方向。本地演示不向外部系统提交数据。键盘 Enter 或空格也可选，重复当前值不增加历史，重置只留初始记录。

## 复验

解压后可直接双击 dist/index.html 离线使用。根目录 node verify.mjs 在临时副本完成安装、构建、正常操作和反例复核。也可在根目录执行以下步骤。

```sh
npm ci
npx playwright install chromium
npm run build
npm test
```

使用 Node.js 22、npm、Chromium。首次安装需网络或相应缓存及操作系统浏览器依赖。两处锁文件一致。每次运行测试在 reports/ 下新建单独记录。原包内容审计会检出输入、截图或源码的变化，改值请用独立副本。详细说明见 [reference](reference/README.md)。

## 五项验收与证据

> 1. 一道完整的「招聘求职·Visual Coding 网站开发·中等」题：原始需求、输入素材、参考成品、rubric 四部分齐全，放一个目录/仓库。

brief/ 原始委托和 inputs/ 的 cases.json、rules.json、场景 SVG、两版布局标注可独立发放。reference/ 含源文件、可操作成品和说明，rubric/ 留给评测方。

> 2. 参考成品能在干净环境启动运行，与原始需求逐条对应，达可交付水准。

解压后打开 dist/index.html，或在题包根运行 node verify.mjs。把可到达分钟从 15 调到 30，可赶上场次由 4场 变为 3场。再选择 46，应显示 1场。 逐步对照 rubric/evidence/normal/ 中的两组截图和 JSON。

> 3. rubric 对视觉、功能、定量结果各有可判定（是/否）的达标条件。

rubric/acceptance.md 分列视觉、功能、定量与 T1–T8。另测动态抵达时间、五场时间差以及下一场指向，并用旧结果、键盘漏响应、复位残留及缺证反例检查验收逻辑。

> 4. 附素材来源与授权说明（覆盖训练并允许改写）。

SOURCES.md 列出逐文件来源。自拟委托、合成样本、原创 SVG 和代码采用 AI 辅助。原创材料授权本单客户、平台及其授权的使用者用于训练、评测、改写加工及必要再分发。许可详见 LICENSE.md 与 licenses/。

> 5. 属指定场景与题型，不与其他单重复。

rubric/uniqueness.md 对照同场景选题的业务输入、算法、布局、操作与可判错样例。本题关注按预计抵达时刻逐场核对并定位下一场。若用严格大于判断，30 分钟会漏掉准点的 14:30，错误地只剩两场。

## 核查明细

- [干净副本构建、双端复跑与三类预置故障](rubric/evidence/clean.log) · [全量实测及修改输入后的结果](rubric/evidence/report.json)
- [桌面八步](rubric/evidence/normal/1280/steps.json) · [手机八步](rubric/evidence/normal/390/steps.json) · [桌面改选](rubric/evidence/normal/1280/T2.jpg) · [手机改选](rubric/evidence/normal/390/T2.jpg)
- [旧结果](rubric/evidence/stale/1280/first-difference.json) · [漏响应](rubric/evidence/key/390/first-difference.json) · [复位残留](rubric/evidence/reset/390/first-difference.json)
- [针对本包复核](verify.mjs) · [交付文件摘要](rubric/files.json) · [同场景选题差异](rubric/uniqueness.md) · [使用许可](LICENSE.md)

干净副本记录在归档前采集，增加此记录后更新文件摘要。解压交付包执行 node verify.mjs 可重做完整核验及故障检测。

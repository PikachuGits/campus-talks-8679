# 校招宣讲日程 · 参考网页

直接打开 [dist/index.html](dist/index.html) 即可离线操作。全部脚本、样式、图形和业务输入嵌入一个文件，移动它或放到静态子目录都可以。浏览器使用系统字体。页面状态仅在本次打开期间保留。

## 从源文件重建

请将整份题包解压到可写目录。采用 Node.js 22、npm 与 Chromium。任选题包根目录或本目录，依次运行以下命令。

```sh
npm ci
npx playwright install chromium
npm run build
npm test
npm run replay
npm run preview
```

首次安装需要访问 npm 和 Playwright 下载源，或有相应缓存。Linux 需具备 Chromium 运行库。预览监听 127.0.0.1 并打印本机地址，Ctrl+C 停止。PORT 可指定端口，npm run dev 先构建再预览。纯构建无运行库依赖，浏览器测试需要 Playwright。

## 从输入到页面

- [构建](tools/build.mjs) 读取 inputs 下的 cases.json、rules.json 和 scene.svg，检查字段、编号、默认项和值域，嵌入 [页面](src/page.html)、[样式](src/page.css) 和 [交互](src/page.js)。构建前清理两处 dist/，分别写出相同的 index.html，请勿把个人文件放入 dist/。
- 页面直接按 arrivalMinutes 生成原生按钮，按键与点击通过同一事件更新。固定现在为 14:00。五场分别在 10、15、30、45、60 分钟后开始。把各场独立比较，恰好准点也可入场。 本次业务证据为动态抵达时间、五场时间差以及下一场指向。程序仅在一次有效选择后追加历史。
- 更换输入请另用副本。副本移除已有 61 分钟选项，把原 30 改为 61，保留该行 id。双端重建后改选 61 应得 0 场，还原后 30 再次得到 3 场。 原包测试固定使用发布样本，自定义输入请先核对页面，再还原文件并重新构建。
- [测试说明](../rubric/acceptance.md)列出 T1–T8、故障注入方式和证据文件。每次运行在根目录 reports/ 下创建独立目录，原包证据不覆盖。根目录 node verify.mjs 使用一次性临时副本，结束后清理该副本。

## 预期失败命令

npm run fault 模拟旧结果，npm run fault:key 模拟 Enter 漏响应，npm run fault:reset 模拟重置残留。三者应各退出 1。npm run audit:files 对归档快照验完整性。主测试 npm test 将这些故障作为对照，只有命中预期首偏差且归档完整时才成功。

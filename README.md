# 引水石阵 · 云谷水工录

一题一关。下载并完整解压 ZIP，断网双击 **index.html**。点击两段石梁或下方按钮切换角度，打开吊闸，按空格释放，R 重试。无需构建、登录、远程字体或网络服务。

![初始画面](ready.png)

## 作为开发评测题

只把 BRIEF.md 和 starter.html 发给被测者，隔离其余目录。starter 是输入与渲染骨架，点击控件有反馈，未实现运动和结算。index.html 是独立的参考成品，完整源码内嵌。PLAYTEST.md 给评测者提供路线和评分表。

## 复验

在解压目录执行 node test.cjs（Node 24，无需 npm）。测试用内置 vm 载入本包 index.html 的 physics 段，用 fixtures.json 的输入和独立预期断言。仅对受信任的本包运行。首项不符会输出编号、期望与实际并以非零状态退出。成功退出码 0。test.log 是最终实测，iteration-1.log 为改版前回放。browser.log 和三张 PNG 为独立浏览器验收记录，按 PLAYTEST.md 可手工复验。

环境为 Windows 10.0.26300，Edge 135.0.3179.85，Node v24.24.0。桌面视口 1200×840，另测 390×840 窄屏布局。校验时在 PowerShell 使用 Get-FileHash -Algorithm SHA256 对照 SHA256SUMS。详见 SOURCES.md 和 DESIGN.md。

# 上皮守望 · HPV 微观防线 | Epithelial Guard

[在线游玩 · Play](https://3782097455ab-bot.github.io/pvz-igem/?v=guard16) · [图鉴资料来源 · References](game/references.md)

这是一款中英双语的 iGEM 科普游戏。收集 ATP，在五个部位部署免疫伙伴，体验从屏障防御、抗原呈递到长期随访的不同视角。

Choose English under ⚙ on the title screen. Start in Challenge to unlock all 50 stages in order, or tap Challenge on the stage map to switch to Free Play. Free Play leaves your campaign progress intact.

## 开始游戏

- **挑战模式**从 1-1 的收集、部署练习开始。点推荐阵容可快速选卡，点虚线位置自动布阵，点开战开始防守。图鉴角标为获得关卡，初始伙伴标记 1-1。
- **畅玩模式**从选关左上角切换。开放所有关卡与普通关的全部伙伴。特殊关保留专用操作和卡组。切回挑战可继续原来的进度。
- **存档**保存在当前浏览器的本站数据中。终章按幕保存，保留已用医生。不同设备、浏览器及本地离线副本之间不会自动同步。
- **设置**在主菜单、暂停页右上角。可切换语言、调整音量和选择本地音乐。当前发行包没有内置配乐，可按主菜单、第一至第五章、终章的顺序选入最多七首获授权的本地音乐，空位沿用第一首。本地曲目仅在当前会话可用。
- **声控**完全可选。4-10 可以按住空格或屏幕按钮。5-10 可以点击声波或按空格。麦克风只用于本机分析，关闭后停止采集。

## 五章路线

| 章节 | 防守重点 | 第十关 |
| --- | --- | --- |
| 手指表皮 | 清理皮屑，及时处理红条 | 指尖封口，连接两端 |
| 引流淋巴结 | 接收信号、清理凋亡 B 细胞 | 信号接力，沿曲线找接收者 |
| 腭扁桃体隐窝 | 预判换路，阻断冲撞 | 隐窝翻翻乐，翻开并部署 |
| 喉部声带 | 气流、黏液和纤毛清扫 | 声浪突围，躲避并蓄力 |
| 宫颈转化区 | 标记、追击与交界变化 | 无声的最后一格，传送带与八幕首领战 |

第五章结尾的人体图串起独立情境。玩家可以回顾不同部位的特点，了解高危型 HPV 持续感染的风险和随访的意义。

## 运行和验证

离线解压后保留整个目录，打开 `index.html`。仓库里 `game/index.html` 是原始资源版，`site/index.html` 是发布版。正文、教学、图鉴、战斗提示和终章对话均随界面语言切换。游戏运行无需安装 Node.js。

开发时在项目根运行 `node build.cjs`，需要 sharp。发布目录只包含入口、游戏脚本和资源。GitHub Pages 从 gh-pages 根目录提供服务。

在 game 下运行 `node release-test.cjs` 检查中英文、挑战与畅玩、各关入口、推荐阵容、首通与图鉴，需 @napi-rs/canvas。运行 `node release-browser.cjs` 检查发布版的实际鼠标和触屏操作，需 Playwright 与 Edge，加 `--online` 检查 Pages。分章脚本用于战斗推演。历史设计稿、预览 HTML 和模拟数据仅在源码目录中保留。

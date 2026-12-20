# 上皮守望 · HPV 微观防线

[开始游戏](https://3782097455ab-bot.github.io/pvz-igem/)　|　[第二章选关](https://3782097455ab-bot.github.io/pvz-igem/#chapter2)　|　[直接体验 1-10 指尖封口](https://3782097455ab-bot.github.io/pvz-igem/#sprint)　|　[HPV 大王八段推演（策划稿）](https://3782097455ab-bot.github.io/pvz-igem/大王八段推演.html)

一款以 HPV 和免疫防御为主题的中文塔防科普游戏。第一章「手指表皮」含九个布阵关和一个手指操作特别关，第二章「引流淋巴结」开放 2-1 至 2-9，另有五张自由挑战地图。第三章九关提供独立试玩，2-10、3-10、第四章至第五章和最终首领仍在策划。

<img src="play-qr.png" alt="扫码打开上皮守望" width="164">

## 第二章 · 引流淋巴结

[进入第二章](https://3782097455ab-bot.github.io/pvz-igem/#chapter2)　|　[部署、波次与模拟数据](game/第二章玩法与节奏.md)

主线接续 1-10，其他关卡可以先练习。练习不写通关进度。2-2 和 2-5 首通解锁两位新伙伴。从四路起步，2-4 加入投球干扰者，2-5 增为五路，2-6 起六路。图鉴用绿签区分接应、胞葬和留存任务。场景表现免疫系统接收外周信息的过程。

![本章角色动作](game/第二章-动作演示.gif)

## 第三章 · 腭扁桃体隐窝（独立试验）

[打开试验场](https://3782097455ab-bot.github.io/pvz-igem/#crypt)　|　[九关时间表与工具对照](game/第三章布局与模拟.md)

五路八列。3-1 至 3-3 单弯，3-4 起金色岔口绕行、青色岔口返回原路，3-8 和 3-9 在波间变位。探灯让直射越过褶皱，回流球囊将移动敌人推远。两件工具出现在战斗卡槽下方，不占卡位。试验场可直接跳关，不写入主线进度。

[第二、三章组织学与特别关灵感](game/淋巴结与隐窝.md)　|　[新单位与工具演示](game/第三章-图鉴动效.gif)　|　[折返实战](game/第三章-折返.png)

3-3 起可带黏液网，3-5 加入 A 群链球菌，3-6 起可带中性粒细胞。菌链和 HPV 在此为并列的口咽教学例子。

## 怎么玩

1. 点「开始游戏」，首次推荐点「推荐阵容」和「确认阵容」，再点虚线格部署伙伴。
2. 开战后拾取金色 ATP，点击浆细胞可抛射。红条感染格要交给能处理它们的细胞。
3. 在特别关里点掉游离颗粒，划过裂口的两端进行修补。也可以依次点两端。提前体验不影响主线记录。

空格暂停，F 切换全屏。手机建议横屏。进度保存在当前浏览器，使用同一设备与浏览器再次打开同一站点即可继续。清理站点数据、无痕访问或换设备可能失去本地进度。在线版和本地文件版各自记录进度。

## 项目内容

- [game](game/) 包含第一章、第二章与第三章试验场源码、PNG/SVG 素材、截图、测试和说明。下载仓库并完整解压后，直接打开 game/index.html 即可离线玩。
- [site](site/) 是轻量网页发布版，使用 WebP 图片。GitHub Pages 发布 gh-pages 分支根目录。
- [archive](archive/) 保存早期策划、动画拆分、分层素材以及第 02 至 09 版原型。历史版本仅供回顾。
- [第一章节奏表](game/第一章节奏表.md) · [测试说明](game/开始与测试.md) · [后续四章](game/后四章与大王.md) · [部位与文献](https://3782097455ab-bot.github.io/pvz-igem/五个部位与破膜演示.html)

## 开发和发布

在 game 目录运行 `node test.cjs --sweep` 可重跑战斗模拟，需要安装 @napi-rs/canvas。游戏本身不依赖 Node.js。第二章运行 `node node-test.cjs --sweep` 和 `node node-plan.cjs` 可以重建测试数据与时间表。第三章使用 `node test.cjs --crypt` 对照两件工具开启与关闭的结果。在线版由仓库根目录的 build.cjs 构建，需要 Node.js 和 sharp。

```sh
npm install --no-save --no-package-lock sharp
node build.cjs
git add game site build.cjs
git commit -m "Update game and Pages build"
git push origin main
git subtree push --prefix=site origin gh-pages
```

角色技能、消耗、区域切换与战斗数值经过游戏化处理，不能用于诊断和治疗。五处场景用于观察不同组织与免疫过程，不代表 HPV 依次在这些部位之间传播。

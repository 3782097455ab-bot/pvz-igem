// 在游戏目录运行 node 节奏表.cjs，读取游戏配置重新生成。
const fs=require('node:fs'), vm=require('node:vm');
const source=['arena.js','waves.js','campaign.js','combat.js','special.js','node-chapter.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n');
const {chapters,deck,cooldown,period,budgets,prizes,sprint,life,power}=vm.runInNewContext(source+'\n;({chapters,deck,cooldown,period,budgets,prizes,sprint:sprintSchedule(),life,power})',{roles:[],$:()=>({getContext:()=>({})}),localStorage:{getItem:()=>0}});
const lines=['# 第一章节奏表 · 手指表皮','','开发用。玩家只看可能遭遇的种类和近期预警。下表从当前脚本导出，每波清场才进入下一波，波间补阵 5 秒。路从上往下，列从左往右，都从 1 起算。','','## 配置总览','','|关卡|开局 ATP|建议布阵花费|卡槽|波数|移动目标总耐久¹|感染格 / 破膜预警|首通解锁|','|---|---:|---:|---:|---:|---:|---:|---|'];
const names={p:'HPV 小病毒',g:'三颗团',f:'末波旗手',special:'带屑颗粒',t:'感染格',rupture:'凋亡细胞'};
const count=(arr,k)=>arr.filter(a=>a[2]===k).length;
const hp=arr=>arr.reduce((s,[,,k])=>s+(k==='t'?0:(life[k]||0)),0);
const label=i=>deck[i][0];
const cost=spots=>spots.reduce((s,[id])=>s+deck[id][1],0);
for(const [i,[name,ids,spots,tip,waves]] of chapters.slice(0,9).entries()){
 const list=waves.flatMap(a=>a[1]);
 lines.push('|1-'+(i+1)+' '+name+'|'+[budgets[i+1],cost(spots),ids.length,waves.length,hp(list),count(list,'t')+' / '+count(list,'rupture'),prizes[i]==null?'进入特别关':label(prizes[i])].join('|')+'|')
}
lines.push('|1-10 指尖封口|免费|—|—|3|按点击计|10 处裂口|第一章通关|','','¹ 基准脚本。1-1、1-2 和每关首波固定。以后每波最多抽一组三颗团，以 42% 概率换成同路相隔 2.25 秒的两颗小病毒，减少 5 点总耐久。1-6 第二波保留整团教学。原有小病毒时间可前后浮动 0.55 秒，最早第 1 秒。红条、破膜、带屑和旗手时间固定。','','## 伙伴和工具','','|名称|ATP|再部署秒数|自动周期（秒）|用法|','|---|---:|---:|---:|---|');
deck.slice(0,13).forEach(([name,price,,tip],id)=>lines.push('|'+[name,price,cooldown[id],period[id]||'—',tip].join('|')+'|'));
lines.push('','## 计算方法','','- 按命中次数折算，单体所需直射为耐久 ÷ '+power.bolt+' 向上取整。小病毒与带屑各需 2 发，旗手 3 发，三颗团 5 发。抛射、中和抗体、巨噬近战各 '+power.arc+' 点。感染格只接受指定细胞处理，不能按总火力抵消。','- 不受阻时，小病毒到医生约 (1580−99) ÷ 85 = 17.4 秒，带屑从第 5 列出发，约 (970−99) ÷ (85×0.94) = 10.9 秒。三颗团约 22.8 秒。射手放在第 2 列时要改用 x=398 计算射界，另扣弹道飞行时间。','- 浆细胞直射约 3.33 点/秒，主动抛射长期均值 2.5 点/秒。打三颗团只靠直射约需 12 秒加飞行，开局抛射并在第 8 秒再抛可缩短。辅助 T 缩短自动间隔，不缩短抛射冷却。','- 开战 t 秒后，理论天降枚数为 max(0, 1 + floor((t−4)/7))。每颗线粒体从部署起每 9 秒出 1 枚。理想可用总额为开局额 + 25 ×（实际拾取入账枚数 + 完成的非末波数）。清屑掉球算拾取，漏收和 0.48 秒飞入时间会影响实战。按帧结算有微小偏差。','- 第一关 125 ATP 正好布一名浆细胞和一颗线粒体。若只有 50，开局买完线粒体，要等两次天降和一次生产才够 75。第一波第 2 秒已经出怪。','- 新关先按整条线路的射界算能命中几次，再检查场上相邻两个感染格是否能在 12 秒内处理，最后核对最早能支付下一次卡费的时刻。波次按类型、间隔、数量分开配置，可参阅 [Catlike Coding 的塔防波次教程](https://catlikecoding.com/unity/tutorials/tower-defense/scenarios/)。以上数值按本作实测校准。');
for(const [i,[name,ids,spots,tip,waves]] of chapters.slice(0,9).entries()){
 lines.push('','## 1-'+(i+1)+' '+name,'',tip,'','推荐携带 '+ids.map(label).join('、')+'。开局点虚线部署 '+spots.map(([id,x,y])=>label(id)+'（'+(y+1)+' 路 '+(x+1)+' 列）').join('、')+'。','','|波次|按波内秒数排序|','|---|---|');
 for(const [title,arr] of waves)lines.push('|'+title+'|'+arr.map(([s,r,k,x])=>s+' 秒 '+(r+1)+' 路'+(x==null?'':' '+(x+1)+' 列')+' '+names[k]).join(' → ')+'|')
}
lines.push('','## 1-10 指尖封口','','本关用全局时间。小病毒点一次，三颗团点两次，裂口拖一次或先后点两端。放过三组失败。裂口超时后在原地及其右方 173 像素各增加一颗，速度 180。','','|开战后秒数|路|事件|速度（像素/秒）|','|---:|---:|---|---:|');
for(const e of sprint)lines.push('|'+[+e.t.toFixed(2),e.row+1,e.k==='cut'?'第 '+(e.col+1)+' 列裂口，限 4 秒':names[e.k],e.k==='cut'?'—':e.speed].join('|')+'|');
fs.writeFileSync('第一章节奏表.md',lines.join('\n')+'\n')

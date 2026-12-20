// Run after node node-test.cjs --sweep
const fs=require('node:fs'),vm=require('node:vm');
const read=name=>fs.readFileSync(name,'utf8');
const data=vm.runInNewContext(['arena','waves','campaign','combat','node-chapter'].map(name=>read(name+'.js')).join('\n')+
 '\n;({nodeConfig,nodeTypes,life,chapters,prizes,deck,cooldown})',{$:()=>({getContext(){}}),roles:[],localStorage:{getItem:()=>0}});
const {nodeConfig,nodeTypes,life,chapters,prizes,deck,cooldown}=data;
const results=JSON.parse(read('第二章模拟.json'));
const lines=['# 第二章 · 引流淋巴结','',
 '[直接选关](index.html#chapter2)　[八种形象与动作](第二章-动作演示.gif)　[角色与首次登场](第二章-角色一览.png)','',
 '主线接续 1-10。尚未打到的关卡可提前练习，按当关进度借用伙伴，练习不影响主线存档。2-10 保留给主创。2-1 四路起步，2-2 加入三颗团，2-4 开始投球，2-5 加至五路，2-6 开始六路。末波先出现横幅，第 1 秒旗手入场，再从多条路派出小病毒。','',
 '## 为什么是淋巴结','',
 '上一章看局部上皮。本章把镜头移到引流淋巴结，观察外周送来的抗原和免疫信息。绿签物质与信号是接收、留存和清理任务。小病毒、三颗团、旗手以及投球干扰者代表演练压力。抗原出现本身并不代表感染，游戏也没有设置 HPV 在淋巴结内繁殖。','',
 '- 金色窦口接收颗粒，紫色信使到左侧 T 区等待接应。现实中淋巴可将抗原带到淋巴结，迁移性树突状细胞可在 T 细胞区参与呈递。[抗原与树突状细胞运输综述](https://pmc.ncbi.nlm.nih.gov/articles/PMC12302058/)',
 '- 蓝色滤泡有两件事要做。巨噬细胞负责清理凋亡 B 细胞，滤泡树突状细胞负责留存免疫复合物。两种树突状细胞的角色不同。[生发中心巨噬细胞活体成像](https://pubmed.ncbi.nlm.nih.gov/36705667/) · [滤泡树突状细胞与免疫复合物](https://pmc.ncbi.nlm.nih.gov/articles/PMC3773956/)',
 '- 抗原碎片冲刺、急流变速、抗体打击、信使分身、掉落 ATP、格子位置及所有计时均为游戏设计。卡面上的滤泡树突为滤泡树突状细胞的简称。','',
 '## 各关进度','','|关卡|路数|ATP|卡槽|波次|移动目标耐久合计|呈递 / 胞葬|通关解锁|','|---|---:|---:|---:|---:|---:|---|---|'];
nodeConfig.forEach(([title,n,at,ids],i)=>{
 const list=chapters[i+10][4].flatMap(v=>v[1]),count=k=>list.filter(e=>e[2]===k).length;
 lines.push('|'+['2-'+(i+1)+' '+title,n,at,ids.length,chapters[i+10][4].length,list.reduce((total,e)=>total+(life[e[2]]||0),0),count('relay')+' / '+count('apoptotic'),deck[prizes[i+10]]?.[0]||'—'].join('|')+'|')
});
lines.push('','## 四种移动目标与两类接力任务','','|目标|第一次出现|外形和动作|处置方法|','|---|---|---|---|');
const art=['金色多面体，外圈珠粒转动','蓝色水滴，三道尾流随速度摆动','红色棱片分离，留下冲刺线','紫色双翼扇动，接取后变为橙色信使','蓝紫色核碎片与膜泡，闭眼收缩','粉色球体外的 Y 形环绕，抵达滤泡后亮圈'];
Object.entries(nodeTypes).forEach(([key,[name,tip]],i)=>lines.push('|'+[name,'2-'+(1+chapters.slice(10).findIndex(a=>a[4].some(w=>w[1].some(e=>e[2]===key)))),art[i],tip].join('|')+'|'));
lines.push('','## 补给和反应时间','',
 '- 天降第一枚在开战 4 秒。2-1 至 2-4 每 7 秒一枚，从 2-5 起每 9 秒一枚。每颗线粒体每 9 秒一枚，每枚 25 ATP。两波间补 25，留 5 秒。每波首次接应和首次胞葬各掉一枚。留存的复合物点取后直接入账。','- 无阻拦时，普通颗粒到左侧约 17.4 秒。急流颗粒先以 174.25 像素/秒冲至第 5 列，再降至 71.4，合计约 15.7 秒。抗原碎片首次受击后 3 秒可冲约 612 像素。自动直射 10 点，主动抛射和近战 20 点。','- 紫色信号有 10 秒等树突状细胞，信使向左移动 3 秒，落点再等 6 秒。左两列的辅助 T 可自动接应本路和相邻路。凋亡 B 细胞在第 3 列停留 7 秒。两种任务超时累计 3 次失败。医生只管移动目标。','- 复合物在滤泡等 4 秒。滤泡树突部署在第 2 至 4 列时可接收上下邻路。自动火力优先让出可留存目标。满两枚后点卡所在格取走。','',
 '## 波次时间表','',
 '每波从零开始，清完移动目标和接力任务才会切波。普通及急流颗粒的时间独立浮动 ±0.45 秒，最早第 1 秒。其他教学落点固定。路从上往下，列从左往右。下表供开发核对，玩家不必记秒。');
const name=i=>deck[i][0];
nodeConfig.forEach(([title,n,at,ids,spots,tip],i)=>{
 const waves=chapters[i+10][4];
 lines.push('','### 2-'+(i+1)+'　'+title,'',tip,'','推荐卡（ATP / 冷却秒）　'+ids.map(k=>name(k)+' '+deck[k][1]+'/'+cooldown[k]).join('，')+'。','',
 '虚线站位　'+spots.map(([k,x,y])=>name(k)+' '+(y+1)+' 路 '+(x+1)+' 列').join('，')+'。开战剩余 '+(at-spots.reduce((s,[k])=>s+deck[k][1],0))+' ATP。','');
 for(const [label,events] of waves)lines.push('- **'+label+'**　'+events.map(([s,r,k])=>s+' 秒 '+(r+1)+' 路 '+(nodeTypes[k]?.[0]||{p:'HPV 小病毒',g:'三颗团',special:'投球干扰者',f:'末波旗手'}[k])).join(' → '));
});
lines.push('','## 自动模拟','',
 '每关每种操作速度跑 30 个种子，交替用每秒 30 帧和 60 帧。脚本按推荐站位开局，优先接应、补卡与调位，再收集 ATP、抛射和拦截。一次决策可能包含多次点击。只布阵组开战后完全不操作。时间、剩余医生、ATP 和超时次数仅统计胜局。模拟用于测试脚本和关卡节奏，无法直接预测真人通过率。','',
 '|关卡|决策间隔（秒）|通过 / 30|用时（秒）|剩余医生|剩余 ATP|任务超时|因超时失败的局数|','|---|---|---:|---|---|---|---|---:|');
for(const r of results)lines.push('|'+r.join('|')+'|');
fs.writeFileSync('第二章玩法与节奏.md',lines.join('\n')+'\n')

const ink='#233745',red='#ad3e24',mint='#167769',sand='#ffe3b5',coral='#f2a183',blue='#5595b2',rose='#dc8473',org='#fff7ed';
const path=(d,f='none',s='none',w=1,dash='')=>'<path d="'+d+'" stroke-linecap="round" stroke-linejoin="round" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'" stroke-dasharray="'+dash+'"/>';
const dot=(x,y,r,f,st='none',w=1)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke="'+st+'" stroke-width="'+w+'"/>';
const rect=(x,y,w,h,f,r=9,stroke='none')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" stroke="'+stroke+'"/>';
const txt=(x,y,t,col=ink,sz=16,anchor='middle')=>'<text x="'+x+'" y="'+y+'" fill="'+col+'" font-size="'+sz+'" text-anchor="'+anchor+'" font-weight="600">'+t+'</text>';
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const tag=(x,y,t,c=mint,r=18)=>dot(x,y,r+4,'#fff')+dot(x,y,r,c)+txt(x,y+5,t,'#fff',15);
const target=(x,y)=>rect(x-12,y-5,24,10,'#fff',4)+rect(x-10,y-3,20,6,red,3);
const arrow=(x,y)=>path('M'+(x-5)+' '+(y+5)+'l5 -6 5 6','none',red,2.5);
const tcell=(x,y,r=false)=>tag(x,y,r?'驻':'T',r?'#375e9d':mint);
function skin(k){
 let s=txt(24,31,'表面',ink,16,'start')+txt(24,276,'基底层',ink,16,'start')+txt(24,168,'分化层',ink,16,'start');
 s+=path('M94 301Q170 285 250 299T404 299T572 299','none',red,4);
 for(let j=0;j<4;j++)for(let i=0;i<8;i++){
 const y=[54,101,164,231][j],h=[36,55,60,61][j],x=101+i*58;
 s+=rect(x,y,54,h,['#f5d8b1','#f2bd9f','#f2ad93','#e89785'][j],j<1?14:18)+dot(x+27,y+h/2,6+j,'#ac5962')
 }
 s+=path('M301 222V97','none',red,2,'5 5')+arrow(301,96)+dot(301,189,7,sand,red,2);
 if(k!==2)s+=rect(279,236,44,52,'none',9,red)+target(301,238);
 if(k===0)s+=target(301,53)+dot(298,29,7,red)+dot(318,18,5,red)+txt(411,30,'表层即将更新',red,15);
 if(k===1)s+=tcell(346,54)+dot(301,123,8,sand,red,2)+txt(300,31,'下一批仍会上移',red);
 if(k===2)s+=tcell(301,278)+txt(310,31,'已上移的一批仍在',mint);
 return s+txt(333,332,'同一列 · 比较下一次更新',ink,15)
}
function lymph(k){
 let s=path('M83 86C165 -2 473 4 544 126S512 311 394 314Q322 314 289 280Q226 325 163 306C37 272 12 158 83 86Z','#f6cdba','#b46b5e',3);
 s+=path('M81 90C163 5 300 52 311 165Q320 259 197 269C64 271 18 158 81 90Z','#b9dae4','#6095af',2);
 s+=many(42,i=>dot(180+Math.sin(i*7.8)*(28+(i*19)%95),151+Math.cos(i*7.8)*(20+(i*17)%76),5,'#93bfd0'));
 s+=many(37,i=>dot(423+Math.cos(i*4.2)*(30+(i*13)%80),183+Math.sin(i*4.2)*(27+(i*7)%67),5,'#e9ae98'));
 s+=path('M268 77Q352 174 277 246','none',ink,2,'5 6')+txt(156,106,'B 细胞滤泡')+txt(420,107,'T 细胞区')+txt(292,48,'交界',ink,15)+path('M289 54L285 92','none',ink,1.5);
 s+=tag(452,222,'树','#995933');
 if(k==2)s+=tag(280,162,'B','#375e9d')+tag(325,162,'辅')+path('M264 184l-36 42','none',mint,2,'4 4')+tag(212,227,'浆','#375e9d')+many(3,i=>path('M'+(131+i*22)+' 227v-10l-6 -7m6 7 6 -7','none','#375e9d',3));
 else s+=tag(168,160,'B','#375e9d')+tag(393,158,'辅')+(k===0?path('M201 160H270M360 160H320','none',ink,2,'4 6'):txt(288,209,'未接触',red));
 return s+txt(302,333,'树 = 树突状细胞　 辅 = 辅助 T 细胞　 浆 = 浆细胞',ink,14)
}
function tonsil(k){
 let s=path('M27 54H224L249 136L202 178L150 225Q136 247 165 259L270 199L300 172L343 210L440 262Q472 265 465 233L368 144L390 54H573V308H27Z','#eeb7a2','#bf786b',2);
 s+=path('M27 54H224L249 136L202 178L150 225Q136 247 165 259L270 199L300 172L343 210L440 262Q472 265 465 233L368 144L390 54H573','none','#d58575',15);
 s+=many(46,i=>dot(i%2?64+(i*37)%75:482+i*3%68,90+(i*23)%189,5,i%3?'#aa6773':'#f5ddcb'));
 s+=path('M148 277L260 226L300 197L360 238L455 281','none',mint,3,'6 5')+dot(300,197,6,mint);
 s+=txt(304,32,'隐窝入口')+txt(117,30,'表面上皮',ink,15)+txt(303,127,'分支')+txt(300,321,'沿组织侧的巡查路径',mint,15);
 s+=target(165,254)+target(444,255);
 s+=tcell(163,282);
 if(k===1)s+=tcell(212,254,true)+txt(426,300,'未覆盖',red,15);
 if(k===2)s+=tcell(448,285,true)+txt(299,263,'两处响应',mint);
 if(!k)s+=txt(278,286,'岔口',ink,15)+path('M289 266L300 212','none',ink,1);
 return s
}
function voice(k){
 let s=path('M297 21C245 29 83 111 114 195Q156 246 303 232Q446 246 486 195C520 107 358 27 297 21Z','#f4c1a9','#bf786b',2);
 s+=path('M300 46Q217 109 163 194Q278 226 439 194Q378 95 300 46Z','#283746');
 s+=path('M300 46Q217 109 163 194M300 46Q378 95 439 194','none','#fffcee',22);
 s+=txt(74,105,'左声带')+txt(526,105,'右声带')+path('M107 109L218 133M488 109L382 133','none',ink,1.4);
 if(k===1)s+=dot(226,126,19,rose,red,2)+dot(239,131,12,rose);
 if(k===2)s+=path('M243 104Q322 72 315 130Q377 156 323 188Q293 218 178 193Z',rose,red,2);
 if(k!==2)s+=txt(302,166,'声门','#fff',16);
 s+=txt(38,278,'左',mint)+txt(38,312,'右',blue);
 for(let j=0;j<2;j++)s+=path(many(220,i=>(i?'L':'M')+(67+i*2.16)+' '+(273+j*34+(k===1&&!j?6:11)*Math.sin(i*.19+(k===1&&!j?2:0)))),'none',j?blue:mint,2.5);
 return s+txt(300,337,'上图观察呼吸时的开口　 ·　 下图比较发声时的振动',ink,13);
}
function cervix(k){
 let s=txt(112,34,'多层鳞状上皮')+txt(485,34,'单层柱状上皮')+rect(25,244,550,44,'#f4d3bd',7);
 for(let i=0;i<12;i++){
 const x=32+45*i;
 if(i<(k?8:5))for(let j=0;j<3;j++)s+=rect(x,87+j*52,42,49,i<5?'#f1b89f':'#edcb94',10)+dot(x+21,111+j*52,7,'#ae656c');
 else s+=rect(x,122,42,117,'#aed4d1',16)+dot(x+21,211,10,'#39796f');
 }
 s+=path('M255 61V277','none',ink,2.2,'6 5')+txt(248,56,'原交界',ink,14)+target(189,190);
 if(k)s+=path('M390 67V279','none',mint,3)+txt(400,58,'现交界',mint,14)+txt(322,311,'转化区',ink,16)+path('M255 286v7h135v-7','none',ink,1.6)+target(323,190);
 if(k===1)s+=tcell(389,250)+txt(130,316,'旧点仍有线索',red,15);
 if(k===2)s+=tcell(189,245,true)+tcell(324,245);
 if(k===0)s+=txt(150,307,'记住带短杠的位置',red,15);
 return s;
}
const draw=[skin,lymph,tonsil,voice,cervix];
const schedules=[
['右侧再次接触'],['拦住外侧颗粒'],['表层脱落','下一层上移'],['右列更新','左列再次上移','比较两列来源'],['第二次接触','关闭入口','左列上移','右列上移'],
['完成另一组呈递'],['T 区启动、B 细胞识别','交界接触'],['辅助 T 细胞抵达','下方滤泡会合'],['启动 CD8⁺ 支援','B 细胞完成识别','交界会合'],['两区各自准备','交界会合','细胞支援送达','交换第二轮期限'],
['沿连线走一段'],['近支出现线索','右侧深支再次亮起'],['比较两条支路','第二轮双支亮起'],['深支出现线索','入口再次出现颗粒','原深支再次亮起'],['深支出现线索','中支需要响应','另一支到达预告','回到岔口'],
['比较左右振动'],['记录左缘','对照另一张切片'],['切换到发声窗','返回呼吸窗'],['匹配细胞响应','保留隆起轮廓','再次观察发声'],['观察第一轮发声','比较第二轮两项记录','同一处再次亮起','检查对侧振动'],
['对照组织图和抗原图'],['只有正常化生','旧标记仍在'],['远端需要响应','旧坐标再次亮起'],['回看两份原始记录','比较中间一帧','按编号分配驻留位'],['第一次匹配信号','一处正常化生','两处先后出现信号','检查机动单位位置']
];
const refs=[
['Doorbar 等 · Human papillomavirus molecular biology and disease association','https://onlinelibrary.wiley.com/doi/10.1002/rmv.1822','皮肤型 HPV、良性疣和分层上皮。'],
['Multiple Roles of Brd4 in the Infectious Cycle of Human Papillomaviruses','https://pmc.ncbi.nlm.nih.gov/articles/PMC8353396/','基底层维持、细胞分化与表层颗粒形成。'],
['The Epithelial Immune Response to Human Papillomavirus Infection','https://pmc.ncbi.nlm.nih.gov/articles/PMC12114228/','上皮免疫、CD8⁺ 细胞和组织驻留记忆。'],
['Dendritic cell subsets in T cell programming: location dictates function','https://www.nature.com/articles/s41577-018-0088-1','树突状细胞所在位置与 T 细胞启动。'],
['Compartmentalization of Dendritic Cell and T cell Interactions in the Lymph Node','https://pmc.ncbi.nlm.nih.gov/articles/PMC6464380/','淋巴结分区与细胞相遇。'],
['CD4+ T cells that help B cells','https://pmc.ncbi.nlm.nih.gov/articles/PMC8324560/','辅助性 T 细胞与 B 细胞在交界等位置相互作用。'],
['Anatomy and physiology of the palatine tonsils, adenoids, and lingual tonsils','https://pmc.ncbi.nlm.nih.gov/articles/PMC8356106/','腭扁桃体的分支隐窝与淋巴上皮。'],
['IARC / NCI · Seminar on HPV-positive oropharynx cancer','https://pmc.ncbi.nlm.nih.gov/articles/PMC7909748/','隐窝上皮与 HPV 相关口咽癌。具体易感机制仍有开放问题。'],
['Modelling human papillomavirus biology in oropharyngeal keratinocytes','https://pmc.ncbi.nlm.nih.gov/articles/PMC6501899/','口咽与宫颈不能直接互套自然史。'],
['NIDCD · Recurrent respiratory papillomatosis','https://www.nidcd.nih.gov/health/recurrent-respiratory-papillomatosis','HPV 6、11 型、乳头状瘤与声带振动。'],
['Current and future management of recurrent respiratory papillomatosis','https://onlinelibrary.wiley.com/doi/full/10.1002/lio2.132','气道通畅和发声功能是不同的观察维度。'],
['An updated review of the epidemiological factors associated with recurrent respiratory papillomatosis','https://onlinelibrary.wiley.com/doi/full/10.1002/lio2.521','少见疾病的病例背景。'],
['IARC · Anatomy of the uterine cervix and the transformation zone','https://screening.iarc.fr/colpochap.php','原交界、现交界、鳞状化生与正常生理变化。'],
['Opposing Wnt signals regulate cervical squamocolumnar homeostasis and emergence of metaplasia','https://www.nature.com/articles/s41556-020-00619-0','宫颈两种上皮与组织重塑。部分证据来自小鼠与类器官；不据此制定人体数值。'],
['Human malignancies associated with persistent HPV infection','https://pmc.ncbi.nlm.nih.gov/articles/PMC11144980/','宫颈与扁桃体不同上皮环境的比较。'],
['Understanding and learning from the success of prophylactic human papillomavirus vaccines','https://pmc.ncbi.nlm.nih.gov/articles/PMC6309166/','中和抗体阻碍新感染的作用。'],
['Recent developments in immunotherapy of cancers caused by human papillomaviruses','https://pmc.ncbi.nlm.nih.gov/articles/PMC8044335/','MHC I 呈递抗原肽、T 细胞识别的概念依据。没有把免疫疗效套进游戏。'],
['Molecular Biology of the Cell · Catalysis and the Use of Energy by Cells','https://www.ncbi.nlm.nih.gov/books/NBK26838/','ATP 的能量载体功能。']
];
const $=s=>document.getElementById(s);
const pages=['atlas','rules','table','sources'];
let map=0,lvl=0,round=0;
const num=(m,i)=>(m+1)+'-'+(i+1);
const chips=a=>a.map(t=>'<span class="chip">'+t+'</span>').join('');
function bind(id,fn){Array.from($(id).children).forEach((b,i)=>b.onclick=()=>fn(i))}
function buttons(id,list,selected,fn,cls='on'){
 $(id).innerHTML=list.map((v,i)=>'<button class="'+(i===selected?cls:'')+'" aria-pressed="'+(i===selected)+'">'+v+'</button>').join('');
 bind(id,fn);
}
function page(i){
 pages.forEach((s,k)=>{$(s).hidden=k!==i;const b=$('nav').children[k];b.className=i===k?'on':'';b.setAttribute('aria-pressed',String(i===k))});
 window.scrollTo(0,0);
}
bind('nav',page);
function diagram(k){
 const m=maps[map];
 $('drawing').innerHTML=draw[map](k);
 $('drawing').setAttribute('aria-label',m.name+' · '+m.results[k]);
 buttons('compare',m.actions,k,diagram);
 $('readout').innerHTML='<b>'+m.actions[k]+'　</b>'+m.results[k];
}
function chapter(i,j=0){
 map=i;const m=maps[i];
 buttons('mapnav',maps.map((a,n)=>'<span>0'+(n+1)+'　'+a.verb+'</span>'+a.name),i,chapter,'active');
 $('title').textContent=m.name;
 $('explain').innerHTML='<div class="over">'+m.sub+'</div><h2>'+m.focus+'</h2><p>'+m.anat+' '+m.refs.map(a=>'<sup><a href="'+refs[a-1][1]+'" target="_blank" rel="noreferrer">['+a+']</a></sup>').join('')+'</p><p><b>地图规则　</b>'+m.rule+'</p><p><b>细胞部署　</b>'+m.inter+'</p><div class="note">'+m.demo+'</div><p class="tiny">'+m.boundary+'</p>';
 $('chapter').textContent=m.name+' · 五关';
 diagram(0);level(j);
}
function detail(m,i,r=0){
 const [name,unlocks,ATP,beats,interval,difficulty,setup,goal,idea,opening]=maps[m].levels[i];
 const seed=2026+100*m+10*i+r*137;
 const scale=[1,.96,1.04,1.08,.92][r%5];
 const seconds=+(interval*scale).toFixed(1);
 const slots=[opening,...schedules[m*5+i],'回看 · '+goal];
 const timing=slots.map((what,k)=>{
 const key=k===0||k===slots.length-1;
 const delta=key||r===0?0:((seed+17*k*k+3*k)%5-2)*.4;
 return {at:+(15+k*seconds+delta).toFixed(1),what,fixed:key}
 });
 return {id:num(m,i),map:maps[m].name,name,unlocks:unlocks.map(j=>cells[j][0]),ATP,beats,interval:seconds,difficulty,setup,goal,idea,seed,timing}
}
function level(j){
 lvl=j;round=0;
 buttons('levels',maps[map].levels.map((a,k)=>'<small>'+num(map,k)+'　'+(a[1].length?'引入新卡':'已有卡组')+'</small>'+a[0]),lvl,level);
 refresh();
}
function refresh(){
 const s=detail(map,lvl,round);
 $('levelinfo').innerHTML='<div class="split"><h3>'+s.id+'　'+s.name+'</h3><div>'+chips(['开局 '+s.ATP+' ATP',s.beats+' 拍','间隔约 '+s.interval+' 秒','难度 '+s.difficulty+' / 4'])+'</div></div><div class="two"><div><p><b>开局　</b>'+s.setup+'</p><p><b>新卡　</b>'+(s.unlocks.join('、')||'无，使用已学的组合。')+'</p></div><div><p><b>目标　</b>'+s.goal+'</p><p><b>设计用意　</b>'+s.idea+'</p></div></div>';
 $('rounds').innerHTML=s.timing.map((t,k)=>'<div><small>第 '+(k+1)+' 拍　'+t.at+' s</small>'+t.what+'</div>').join('');
 $('seed').textContent='时序编号 '+s.seed+'　·　中段允许小幅提前或延后';
}
function download(x,n){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(x,null,2)],{type:'application/json'}));a.download='HPV-'+n+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}
$('shuffle').onclick=()=>{round++;refresh()};$('back').onclick=()=>{round=0;refresh()};
$('save').onclick=()=>download(detail(map,lvl,round),num(map,lvl)+'-'+round);
$('export').onclick=()=>download({edition:2,units:cells.map(([name,cost,unlock,action,interaction,note])=>({name,cost:+cost,unlock,action,interaction,note})),chapters:maps.map((m,i)=>({name:m.name,anatomy:m.anat,rule:m.rule,interaction:m.inter,boundary:m.boundary,levels:m.levels.map((_,j)=>detail(i,j))})),refs},'tissue-25');
$('cards').innerHTML=cells.map(([a,b,c,d,e,f])=>'<article><div class="split"><h3>'+a+'</h3>'+chips([b+' ATP',c+' 引入'])+'</div><p>'+d+'</p><p><b>与地图互动　</b>'+e+'</p><p class="tiny">'+f+'</p></article>').join('');
$('ref').innerHTML=refs.map(([a,b,c])=>'<li><a href="'+b+'" target="_blank" rel="noreferrer">'+a+'</a>　'+c+'</li>').join('');
$('ledger').innerHTML=maps.map((m,g)=>'<h3 style="margin-top:22px">'+m.name+'</h3><div class="wrap"><table><tr><th>关卡 / 新卡</th><th>ATP · 拍数 × 秒 · 难度</th><th>局面</th><th>目标</th></tr>'+m.levels.map((a,j)=>'<tr><td><button data-go="'+(g*5+j)+'">'+num(g,j)+' '+a[0]+'</button><br><small>'+a[1].map(k=>cells[k][0]).join('、')+'</small></td><td>'+a[2]+'　'+a[3]+' × '+a[4]+'　'+a[5]+'/4</td><td>'+a[6]+'</td><td>'+a[7]+'</td></tr>').join('')+'</table></div>').join('');
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{const j=+b.dataset.go;chapter(Math.floor(j/5),j%5);page(0);$('chapter').scrollIntoView()});
$('totals').textContent='按初始拍长与准备、回放计算，25 关全程约 '+Math.round(maps.flatMap(a=>a.levels).reduce((x,a)=>x+27+a[3]*a[4],0)/60)+' 分钟，不含暂停和重试。先以每章一关的短版验证概念。';
$('print').innerHTML=maps.map((m,i)=>'<article><h2>'+m.name+'</h2><svg viewBox="0 0 600 350">'+draw[i](0)+'</svg><p>'+m.anat+'</p><p>'+m.rule+'</p><p>'+m.inter+'</p><p>'+m.boundary+'</p></article>').join('');
chapter(0);page(0);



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
const pages=['atlas','play','rules','table','sources'];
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
 $('chapter').textContent=m.name+' · 7 个常规关 ＋ 1 个特别关';
 diagram(0);level(j);
}
function detail(m,i,r=0){
 const [name,unlocks,ATP,beats,interval,difficulty,setup,goal,idea,opening]=maps[m].levels[i];
 const seed=2026+100*m+10*i+r*137;
 const scale=[1,.96,1.04,1.08,.92][r%5];
 const seconds=+(interval*scale).toFixed(1);
 const slots=[opening,...maps[m].steps[i],'回看 · '+goal];
 const timing=slots.map((what,k)=>{
 const key=k===0||k===slots.length-1;
 const delta=key||r===0?0:((seed+17*k*k+3*k)%5-2)*.4;
 return {at:+(15+k*seconds+delta).toFixed(1),what,fixed:key}
 });
 return {id:num(m,i),map:maps[m].name,name,unlocks:unlocks.map(j=>cells[j][0]),ATP,beats,interval:seconds,difficulty,setup,goal,idea,seed,timing,pressure:maps[m].pressure[i],suggested:maps[m].roles[i].map(n=>cells[n][0]),tip:maps[m].tips[i]}
}
function jump(i,k){
 page(0);chapter(i,k);$('chapter').scrollIntoView()
}
function bonus(n){page(1);startBonus(n)}
function level(j){
 lvl=j;round=0;
 const list=maps[map].levels.map((a,k)=>'<small>'+num(map,k)+'　'+(a[1].length?'引入新卡':k===6?'整合':'复用')+'</small>'+a[0]);
 list.push('<small>'+num(map,7)+'　特别关 · 可试玩</small>'+specials[map][0]);
 buttons('levels',list,lvl,k=>k===7?bonus(map):level(k));
 refresh();
}
function refresh(){
 const s=detail(map,lvl,round);
 $('levelinfo').innerHTML='<div class="split"><h3>'+s.id+'　'+s.name+'</h3><div>'+chips(['开局 '+s.ATP+' ATP',s.beats+' 拍','间隔约 '+s.interval+' 秒','难度 '+s.difficulty+' / 4'])+'</div></div><div class="two"><div><p><b>开局　</b>'+s.setup+'</p><p><b>新卡　</b>'+(s.unlocks.join('、')||'无，使用已学的组合。')+'</p></div><div><p><b>目标　</b>'+s.goal+'</p><p><b>设计用意　</b>'+s.idea+'</p></div></div>';
 $('levelinfo').innerHTML+='<div class="tray"><b>本关压力　'+s.pressure+'</b>'+chips(s.suggested.length?s.suggested:['免费观察点'])+'<p>'+s.tip+'</p></div>';
 $('rounds').innerHTML=s.timing.map((t,k)=>'<div><small>第 '+(k+1)+' 拍　'+t.at+' s</small>'+t.what+'</div>').join('');
 $('seed').textContent='时序编号 '+s.seed+'　·　中段允许小幅提前或延后';
}
function download(x,n){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(x,null,2)],{type:'application/json'}));a.download='HPV-'+n+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}
$('shuffle').onclick=()=>{round++;refresh()};$('back').onclick=()=>{round=0;refresh()};
$('save').onclick=()=>download(detail(map,lvl,round),num(map,lvl)+'-'+round);
let bonusIndex=0,state={},audioCtx;
const btn=(id,label,sel=false,off=false)=>'<button data-act="'+id+'" class="'+(sel?'on':'')+'" '+(off?'disabled':'')+'>'+label+'</button>';
const frame=(shape,h=300)=>'<svg viewBox="0 0 600 '+h+'" aria-hidden="true">'+shape+'</svg>';
const tile=(a,b,c=false)=>'<div class="'+(c?'live':'')+'"><strong>'+a+'</strong>'+b+'</div>';
const badge=(a,k)=>'<i class="'+(k?'good':'')+'">'+a+'</i>';
function startBonus(n){
 bonusIndex=n;state={k:0,arr:[],pick:-1,pos:1,sprint:true,msg:'',done:false};
 buttons('which',maps.map((m,i)=>(i+1)+'　'+m.name),n,startBonus);
 $('bonusName').textContent=(n+1)+'-8　'+specials[n][0]+' · '+specials[n][1];
 $('mission').textContent=specials[n][2]+' '+specials[n][3];
 renderBonus()
}
function renderBonus(act=''){
 const n=bonusIndex,s=state;
 const result=[skinRun,nodeRun,routeRun,voiceRun,evidenceRun][n](s,act);
 if(result!==null)$('game').innerHTML=result;
 $('reason').className=s.done?'win':s.msg?'note':'';
 $('reason').innerHTML=(s.done?'<b>完成　</b>':'')+s.msg+(s.done?'<br>'+specials[n][4]:'');
 $('toNext').innerHTML=btn('map','查看本章七关')+(s.done&&n<4?btn('next','下一个特别关 →',true):'')
}
$('game').onclick=e=>{const b=e.target.closest('[data-act]');if(b&&!b.disabled&&!state.done)renderBonus(b.dataset.act)};
$('toNext').onclick=e=>{if(e.target.dataset.act==='map')jump(bonusIndex,6);if(e.target.dataset.act==='next')startBonus(bonusIndex+1)};
$('redo').onclick=()=>startBonus(bonusIndex);
function skinRun(s,a){
 if(a==='undo')s.arr.pop();
 else if(a&&s.arr.length<4)s.arr.push(+a);
 const labels=['入口放抗体','基底派 T 细胞','表层派 T 细胞','清理凋亡残片'];
 let source=true,miss=0,debris=0,funds=125,batch=0,notice='';
 s.arr.forEach((v,i)=>{
 funds-=[25,50,50,25][v];
 notice='';
 if(v===1&&source){source=false;debris++;notice='基底目标已响应，留下一个待清理的残片。'}
 else if(v===2){debris++;notice='表层得到响应，基底状态没有改变。'}
 else if(v===3){notice=debris?'完成清理。':'当前没有残片。';debris=0}
 if([0,2].includes(i)){if(v!==0){miss++;notice='这拍有外来颗粒漏过，试试把抗体留到接触时。'}else notice='已拦下本拍到达的外来颗粒。'}
 else if(v===0)notice='本拍没有外来颗粒，一次性抗体未命中。';
 if(i%2===1&&source){batch++;notice+=' 基底又向上补入一批标记。'}
 });
 s.k=s.arr.length;
 s.done=s.k===4&&!source&&!debris&&!miss&&!batch;
 s.msg=s.done?'两个外来颗粒都被拦下，基底没有再补入新标记，残片也清理完了。':s.k===4?'本轮漏过 '+miss+' 枚，新增 '+batch+' 批标记，剩余 '+debris+' 枚残片。可以撤回重排。':notice;
 return '<div class="two"><div>'+frame(skin(!source?2:batch?1:0),350)+'</div><div><div class="key">剩余 '+funds+' ATP　·　已操作 '+s.k+' / 4</div><div class="score">'+['外来颗粒','表层换代','外来颗粒','表层换代'].map((e,i)=>badge((i+1)+' '+e,i===s.k)).join('')+'</div><p>开局预算固定。第 2 拍结算前处理基底来源，两次入口都要守住，最后清完残片。</p>'+labels.map((l,i)=>btn(i,l+' · '+[25,50,50,25][i],false,s.done||s.k===4||funds<[25,50,50,25][i])).join('')+'<div class="tiny">已选　'+(s.arr.map(i=>labels[i]).join(' → ')||'还没有操作')+'</div>'+btn('undo','撤回一拍',false,!s.arr.length||s.done)+'</div></div>'
}
function nodeRun(s,a){
 const rules=[
 ['接收 VLP 模型',[], '模型展示外壳抗原，不含 HPV 的病毒 DNA。'],
 ['T 区启动辅助 T 细胞',[0],'常规树突状细胞完成呈递，匹配的辅助 T 细胞准备好了。'],
 ['滤泡展示完整抗原',[0],'滤泡树突状细胞保留抗原，匹配的 B 细胞可以识别。'],
 ['B 细胞接触抗原',[2],'B 细胞识别完整抗原，准备与辅助 T 细胞会合。'],
 ['交界会合',[1,3],'会合完成。部分后代分化为浆细胞，产生相应抗体。'],
 ['跳至未来的一次接触',[4],'模拟中，准备过的防线可拦下匹配颗粒，原有的感染标记没有被抹去。']
 ];
 const has=i=>s.arr.includes(i);
 if(a!==''){let i=+a;let need=rules[i][1].filter(k=>!has(k));if(need.length)s.msg='这里还需要先完成「'+need.map(k=>rules[k][0]).join('」和「')+'」。已完成的步骤保留。';else{s.arr.push(i);s.msg=rules[i][2];s.done=i===5}}
 return '<div class="two"><div>'+frame(lymph(has(4)?2:has(1)||has(3)?1:0),350)+'</div><div><h3>把两条准备线接起来</h3>'+[0,2,3,1,4,5].map(i=>btn(i,(has(i)?'✓ ':'')+rules[i][0],has(i),has(i))).join('')+'<div class="score">'+s.arr.map((a,i)=>badge((i+1)+' '+rules[a][0],true)).join('')+'</div></div></div>'+(s.done?'<div class="tiles">'+tile('未预置匹配抗体','此模拟未在入口拦下颗粒')+tile('已有匹配抗体','同一次接触，在入口拦截')+tile('原有感染细胞','两组均仍保留标记',true)+'</div><small>只改变是否预置抗体，未模拟其他免疫保护、保护率与真实接种时间。</small>':'<small>本局使用固定组件，T 区和滤泡两路可以交换先后。图中标出的是位置示意。</small>')
}
function routeRun(s,a){
 const calls=[[0,1],[0,1],[2,1],[1,2]],labels=['左支','中支','右支'];
 if(a.startsWith('home')){s.pick=+a.slice(4);s.pos=1;s.msg='驻留位置已选。机动细胞从中支出发，按下面的目标位置推进。'}
 if(a.startsWith('walk')){
 const d=+a.slice(4),dist=Math.abs(d-s.pos),now=calls[s.k];
 if(dist===2&&!s.sprint)s.msg='跨两段的加步机会已经用过。可重新开始，把机会留给最远的一次。';
 else if(!now.includes(s.pick)||!now.includes(d)||d===s.pick)s.msg='这次没有同时覆盖两个目标。当前拍未结算，可以调整；如果驻留位置不合适请重开。';
 else{if(dist===2)s.sprint=false;s.pos=d;s.k++;s.done=s.k===4;s.msg=s.done?'四次双支同时响应成功。':'两支均有覆盖。下一拍从'+labels[d]+'出发。'}
 }
 return '<div class="score">'+calls.map((c,i)=>badge((i<s.k?'✓ ':'')+'第 '+(i+1)+' 拍　'+c.map(x=>labels[x][0]).join('＋'),i===s.k)).join('')+'</div><div class="tiles">'+labels.map((l,i)=>tile(l,(s.pick===i?'驻留在此':'')+(s.pos===i?'　机动在此':'')+'<br>'+(s.pick<0?btn('home'+i,'在此驻留'):btn('walk'+i,'机动到这里',false,s.done)),!s.done&&calls[s.k].includes(i))).join('')+'</div><p><b>移动路径　</b>左支 ↔ 中支 ↔ 右支。每拍只能留守或走一段；跨两段自动消耗一次加步。<b>剩余 '+Number(s.sprint)+' 次。</b></p><small>橙底是当前拍的目标。驻留位置固定。试着找到能让机动细胞只跨两段一次的走法。</small>'
}
function voiceRun(s,a){
 const asym=[1,4,9,3,6,2],opening=[9,7,6,8,2,5];
 if(a==='sound'){
 try{audioCtx=audioCtx||new (window.AudioContext||window.webkitAudioContext)();audioCtx.resume();const t=audioCtx.currentTime;
 [196,196+asym[s.k]*1.4].forEach(f=>{const osc=audioCtx.createOscillator(),gain=audioCtx.createGain();osc.frequency.value=f;gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(.045,t+.04);gain.gain.linearRampToValueAtTime(0,t+.85);osc.connect(gain);gain.connect(audioCtx.destination);osc.start(t);osc.stop(t+.9)})}
 catch{s.msg='当前设备不能播放音频，观察曲线即可完成。'}
 }
 if(a==='v')s.arr[0]=s.k;
 if(a==='b')s.arr[1]=s.k;
 if(a==='check'){s.done=s.arr[0]===2&&s.arr[1]===4;s.msg=s.done?'第 3 帧的振动差最大，第 5 帧的呼吸开口最小。':'还可以调整。对比两条曲线相差多少，再单独看中央开口。'}
 const log=()=>'<div class="tray">振动记录　'+(s.arr[0]!=null?'第 '+(s.arr[0]+1)+' 帧':'未保存')+'　／　开口记录　'+(s.arr[1]!=null?'第 '+(s.arr[1]+1)+' 帧':'未保存')+'</div>';
 const meter=()=>frame(rect(30,25,540,246,'#f6f0e5',16)+many(2,j=>path(many(185,i=>(i?'L':'M')+(55+i*1.43)+' '+(120+32*Math.sin(i*.105+(j?asym[s.k]*.3:0)))),'none',j?blue:mint,4))+txt(188,212,'振动差　'+asym[s.k],ink,20)+dot(445,117,72,'#edb7a2')+'<ellipse cx="445" cy="117" rx="'+(opening[s.k]*5)+'" ry="62" fill="#233745" stroke="#fff" stroke-width="9"/>'+txt(445,212,'开口　'+opening[s.k],ink,20)+txt(298,251,'两组数值都是演示刻度，不是临床测量值。',ink,15));
 if(a==='slide'){$('meter').innerHTML=meter();$('tmark').textContent='第 '+(s.k+1)+' 帧';return null}
 return '<div class="two"><div id="meter">'+meter()+'</div><div><div id="tmark" class="key">第 '+(s.k+1)+' 帧</div><input aria-label="观察时点" type="range" min="0" max="5" step="1" value="'+s.k+'" '+(s.done?'disabled':'')+'><div class="tiny">1　→　6　拖动切换时点。合成双音仅编码振动差异。</div>'+btn('sound','试听本帧',false,s.done)+btn('v','记录振动',false,s.done)+btn('b','记录开口',false,s.done)+log()+btn('check','比较记录',true,s.done)+'</div></div>'
}
$('game').oninput=e=>{if(e.target.type==='range'){state.k=+e.target.value;renderBonus('slide')}};
function evidenceRun(s,a){
 const files=[['乙','初次','高危 HPV 未检出'],['甲','后续组织检查','病理提示癌前病变，未见浸润癌'],['甲','初次','检出某高危型 HPV，细胞学未见异常'],['乙','后续组织检查','病例乙的病理记录'],['甲','复查','仍检出该型，细胞学出现异常'],['丙','复查','同日的另一份细胞学记录']];
 if(a==='check'){s.done=s.arr.join(',')==='2,4,1';s.msg=s.done?'甲的初次阳性与细胞学未见异常可以同时成立。到后面的取材时点才有这份组织病理结论。':'先核对样本属于谁，再按初次、复查、组织检查排序。点击选中的记录可撤回。'}
 else if(a!==''){const n=+a;if(s.arr.includes(n))s.arr=s.arr.filter(i=>i!==n);else if(s.arr.length<3)s.arr.push(n);s.msg=''}
 return '<h3>只重建甲的时间线 · 点击一份记录，放入右侧下一个空位</h3><div class="two"><div class="files">'+files.map(([id,time,t],i)=>btn(i,id+' · '+time+'　'+t,s.arr.includes(i),s.done||(!s.arr.includes(i)&&s.arr.length===3))).join('')+'</div><div>'+['初次','复查','后续组织检查'].map((l,i)=>'<div class="tray" style="margin-bottom:8px"><b>'+l+'</b>'+(s.arr[i]!=null?files[s.arr[i]].join(' · '):'待放入')+'</div>').join('')+btn('check','叠合记录',true,s.done||s.arr.length!==3)+'</div></div><small>虚构病例。检测、细胞学与组织病理回答不同问题。此路径不代表每次阳性都需要活检或都会发生病变。再次点选可取回记录。</small>'
}
refs.push(
['Origins, Biology, and Diseases of Tissue Macrophages','https://pmc.ncbi.nlm.nih.gov/articles/PMC10786183/','巨噬细胞与凋亡细胞清理。'],
['The type I interferon response during viral infections','https://pmc.ncbi.nlm.nih.gov/articles/PMC7169250/','局部抗病毒状态。'],
['B cell responses – Cell interaction dynamics and decisions','https://pmc.ncbi.nlm.nih.gov/articles/PMC6538279/','滤泡内抗原展示、B 细胞和抗体分泌。'],
['Human NK cells: From development to effector functions','https://pmc.ncbi.nlm.nih.gov/articles/PMC8054151/','NK 细胞的激活与抑制信号。'],
['NK cells and chemokines','https://pmc.ncbi.nlm.nih.gov/articles/PMC7150052/','趋化信号与免疫细胞迁移。'],
['NCI · Human Papillomavirus Vaccines','https://www.cancer.gov/about-cancer/causes-prevention/risk/infectious-agents/hpv-vaccine-fact-sheet','类病毒颗粒、接种预防与既有感染。'],
['NCI · HPV and Pap Test Results','https://www.cancer.gov/types/cervical/screening/abnormal-hpv-pap-test-results','宫颈筛查异常与后续评估。']);
function uses(k){
 const list=[];
 maps.forEach((m,i)=>m.roles.forEach((a,n)=>{if(a.includes(k)&&!m.levels[n][1].includes(k))list.push([i,n])}));
 return list
}
const formatBonus=i=>{const [name,type,goal,procedure,takeaway,keys,time]=specials[i];return {id:num(i,7),name,type,goal,procedure,takeaway,cards:keys.map(k=>cells[k][0]),estimatedSeconds:time}};
function collection(){
 return {edition:3,units:cells.map(([name,cost,unlock,action,interaction,note],i)=>({name,cost:+cost,unlock,action,interaction,note,reuse:uses(i).map(([m,k])=>num(m,k))})),chapters:maps.map((m,i)=>({name:m.name,anatomy:m.anat,rule:m.rule,interaction:m.inter,boundary:m.boundary,levels:m.levels.map((_,j)=>detail(i,j)),special:formatBonus(i)})),refs}
}
$('export').onclick=()=>download(collection(),'tissue-40');
$('cards').innerHTML=cells.map(([a,b,c,d,e,f],i)=>'<article><div class="split"><h3>'+a+'</h3>'+chips([b+' ATP',c+' 引入'])+'</div><p>'+d+'</p><p><b>与地图互动　</b>'+e+'</p><p class="tiny">'+f+'</p><p><b>后续建议上场 '+uses(i).length+' 关</b><br>'+uses(i).map(([g,k])=>'<button class="jump" data-go="'+(g*8+k)+'">'+num(g,k)+'</button>').join('')+'</p></article>').join('');
$('ref').innerHTML=refs.map(([a,b,c])=>'<li><a href="'+b+'" target="_blank" rel="noreferrer">'+a+'</a>　'+c+'</li>').join('');
$('ledger').innerHTML=maps.map((m,g)=>'<h3 style="margin-top:22px">'+m.name+'</h3><div class="wrap"><table><tr><th>关卡 / 新卡</th><th>ATP · 拍数 × 秒 · 难度</th><th>主要压力与推荐组合</th><th>目标</th></tr>'+m.levels.map((a,j)=>'<tr><td><button data-go="'+(g*8+j)+'">'+num(g,j)+' '+a[0]+'</button><br><small>'+a[1].map(k=>cells[k][0]).join('、')+'</small></td><td>'+a[2]+'　'+a[3]+' × '+a[4]+'　'+a[5]+'/4</td><td>'+m.pressure[j]+'<br><small>'+(m.roles[j].map(k=>cells[k][0]).join('、')||'仅用观察点')+'</small></td><td>'+a[7]+'</td></tr>').join('')+'<tr style="background:#fae8d4"><td><button data-go="'+(g*8+7)+'">'+num(g,7)+' '+specials[g][0]+'</button></td><td>特别关 · '+specials[g][1]+'</td><td>'+specials[g][2]+'</td><td>'+specials[g][4]+'</td></tr></table></div>').join('');
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{const j=+b.dataset.go;const m=Math.floor(j/8);if(j%8===7)bonus(m);else jump(m,j%8)});
const duration=maps.flatMap(a=>a.levels).reduce((x,a)=>x+27+a[3]*a[4],0);
$('totals').textContent='35 个常规关约 '+Math.round(duration/60)+' 分钟，5 个特别关约 '+Math.round(specials.reduce((a,s)=>a+s[6],0)/60)+' 分钟。时长按配置估算，不含暂停与重试。特别关可跳过，不锁下一章。';
$('print').innerHTML=maps.map((m,i)=>'<article><h2>'+m.name+'</h2><svg viewBox="0 0 600 350">'+draw[i](0)+'</svg><p>'+m.anat+'</p><p>'+m.rule+'</p><p>'+m.inter+'</p><p>'+m.boundary+'</p></article>').join('');
startBonus(0);chapter(0);page(0);

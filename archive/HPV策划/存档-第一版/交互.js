'use strict';
const $=id=>document.getElementById(id), tag=s=>'<span class="tag">'+s+'</span>';
const sections=[...document.querySelectorAll('section')];
const titles=['核心体验','HPV 入门','卡牌与对手','25 关沙盘','矢量图实验','资料与验证'];
$('nav').innerHTML=titles.map(t=>'<button>'+t+'</button>').join('');
function go(i){
 if(i<0)i=0;
 sections.forEach((e,k)=>{e.hidden=i!==k;$('nav').children[k].setAttribute('aria-pressed',i===k)});
 window.scrollTo(0,0);
}
Array.from($('nav').children).forEach((b,i)=>b.onclick=()=>{go(i);location.hash='p'+i});
window.onhashchange=()=>go(sections.findIndex((s,i)=>location.hash==='#p'+i));
go(sections.findIndex((s,i)=>location.hash==='#p'+i));
const examples=[
['颗粒还在细胞外，哪种防守能在这里起作用？',['调来匹配的中和抗体','派出专门识别感染细胞的巡卫'],0,'匹配抗体结合颗粒，可以阻碍它进入细胞。图中将这一过程简化为一次拦截。','此时图上没有已感染的细胞供巡卫识别。再选一次，看看另一张卡的作用。'],
['细胞已经感染，表面显示了相应的抗原片段。',['再加一排中和抗体','由匹配的 T 细胞识别并参与清除'],1,'标记进入修复。抗体仍能保护其他尚未感染的细胞。细胞免疫与体液免疫各有作用。','新来的抗体能拦截外面的颗粒，却无法靠加量清掉细胞内的感染。'],
['案例中一次宫颈高危 HPV 检测阳性，能说明什么？',['已经确诊宫颈癌','检出高危型，应结合其他信息评估'],1,'阳性提供风险线索，不代表已有癌症。后续结合分型、细胞学、既往结果等，由专业人员评估。','高危是与癌症风险有关的型别分类，单次检出不能诊断癌症或推断感染来源。']
];
function scene(i,ok){
 const text=(x,y,t,size=16)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+size+'" fill="#153e46" font-weight="bold">'+t+'</text>';
 const cell=(x,y,col)=>'<rect x="'+x+'" y="'+y+'" width="84" height="53" rx="18" fill="'+col+'" stroke="#277a73" stroke-width="2"/><ellipse cx="'+(x+42)+'" cy="'+(y+27)+'" rx="15" ry="11" fill="#397f7c"/>';
 if(i===2)return '<rect x="65" y="24" width="350" height="210" rx="14" fill="white"/>'+text(240,60,'宫颈筛查记录　 /　虚构案例')+'<path d="M91 82H390" stroke="#abc9bb"/>'+text(240,125,'高危 HPV　阳性',24)+text(240,161,'仅一次结果 · 其他信息未知',15)+text(240,205,ok?'下一步　进一步评估':'能下诊断吗？',17);
 let svg='';
 for(let j=0;j<5;j++){svg+=cell(19+89*j,187,'#7cc8b7');svg+=cell(19+89*j,128,i===1&&j===2?(ok?'#f8e4af':'#ffb197'):'#a1dece')}
 if(!i)svg+='<use href="#cap" transform="translate(240 79) scale(.9)"/>'+(ok?'<use href="#fork" transform="translate(203 88) rotate(75)" style="filter:drop-shadow(0 1px 2px #396)"/><use href="#fork" transform="translate(275 82) rotate(-90)" style="filter:drop-shadow(0 1px 2px #396)"/>':'')+text(240,31,ok?'已结合 · 阻碍进入':'细胞外的 HPV 颗粒',18);
 else svg+=text(240,33,ok?'局部修复中':'表面出现识别线索',18)+(ok?'<circle cx="240" cy="81" r="29" fill="#2e8273"/><path d="M228 82l9 9 16 -21" fill="none" stroke="white" stroke-width="5"/>':'<path d="M226 129v-15h28v15" fill="#f17760"/><path d="M240 62v40m-7-9 7 9 7-9" stroke="#b75546" stroke-width="3" fill="none"/>');
 return svg;
}
function lab(i){
 const [q,answers,k,a,b]=examples[i];$('q').textContent=q;$('scene').innerHTML=scene(i,false);
 $('steps').innerHTML=['细胞外','细胞内','看报告'].map((s,j)=>'<button aria-pressed="'+(i===j)+'">'+s+'</button>').join('');
 Array.from($('steps').children).forEach((btn,j)=>btn.onclick=()=>lab(j));
 $('feedback').innerHTML='';$('opts').innerHTML=answers.map(t=>'<button>'+t+'</button>').join('');
 Array.from($('opts').children).forEach((btn,j)=>btn.onclick=()=>{
 $('scene').innerHTML=scene(i,k===j);
 Array.from($('opts').children).forEach((el,n)=>el.setAttribute('aria-pressed',n===j));
 $('feedback').innerHTML='<div class="answer">'+(j===k?a:b)+'</div>';
 });
}
lab(0);
const name=i=>1+Math.floor(i/5)+'-'+(i%5+1);
$('cardlist').innerHTML=cards.map(([t,r,p,c,e,d],i)=>'<div class="box"><span class="price">'+p+' 点 · '+c+' 秒</span>'+tag(name(stages.findIndex(s=>s[1].includes(i)))+' 解锁')+'<h3>'+t+' · '+r+'</h3><p>'+e+'</p><small>'+d+'</small></div>').join('');
$('hazards').innerHTML=hazards.map(([t,p,v,e,d,f])=>'<div class="box">'+tag(p+' 预算')+tag(v?v+' 格/秒':t==='回访档案'?'战后案例':'固定标记')+'<h3>'+t+'</h3><p>'+e+'</p><p><b>应对　</b>'+d+'</p><small>'+f+'</small></div>').join('');
let selected=0,round=0;
function plan(i,r=0){
 const [title,unlocked,pool,n,budget,gap,rate,difficulty,first,goal,lesson]=stages[i],chapter=Math.floor(i/5);
 const seed=1207+i*307+r*8191;let x=seed;
 const random=()=>((x=(Math.imul(x,1664525)+1013904223)>>>0)/4294967296);
 const pick=a=>a[Math.floor(random()*a.length)];
 const lanes=i===0?[3]:i<3?[2,3,4]:[1,2,3,4,5];
 let report=false;
 const waves=Array.from({length:n},(_,w)=>{
 let remain=w?budget:Math.max(hazards[first][1],Math.ceil(budget*.7)),shift=false,marks=[];
 const events=[];const start=15+w*gap;
 while(remain>0){
 const choices=pool.filter(h=>hazards[h][1]<=remain&&!(h===7&&report)&&!([2,6].includes(h)&&shift)&&!([3,4].includes(h)&&marks.length>=Math.min(lanes.length,2)));
 const tutorial=!w&&!events.length;
 const id=tutorial?first:pick(choices);const [label,cost,speed]=hazards[id];
 let lane=pick(lanes),dest=null;
 if(id===3||id===4){lane=tutorial?3:pick(lanes.filter(l=>!marks.includes(l)));marks.push(lane)}
 if(id===2||id===6){shift=true;if(tutorial)lane=3}
 if(id===6)dest=tutorial?2:pick([lane-1,lane+1].filter(l=>lanes.includes(l)));
 if(id===7){report=true;lane=null}
 const sec=start+events.length*2;
 events.push({id,label,lane,dest,sec,preview:([2,6].includes(id)?sec-6:null),speed:+(speed*rate).toFixed(3)});
 remain-=cost;
 }
 return {wave:w+1,start,events};
 });
 return {stage:name(i),title,chapter:maps[chapter][0],goal,lesson,unlocked,pool,budget,gap,rate,difficulty,seed,waves};
}
function show(){
 const i=selected,c=Math.floor(i/5),m=maps[c],l=plan(i,round),s=stages[i];
 $('maps').innerHTML=maps.map((a,j)=>'<button aria-pressed="'+(c===j)+'">'+(j+1)+' '+a[0]+'</button>').join('');
 Array.from($('maps').children).forEach((b,j)=>b.onclick=()=>{selected=j*5;round=0;show()});
 $('mapdesc').innerHTML='<b>'+m[1]+'　 /　'+m[2]+'</b><p>'+m[3]+m[4]+'</p><small>'+m[5]+'</small>';
 $('levels').innerHTML=stages.slice(c*5,c*5+5).map((a,j)=>'<button aria-pressed="'+(i%5===j)+'">'+name(c*5+j)+' '+a[0]+'</button>').join('');
 Array.from($('levels').children).forEach((b,j)=>b.onclick=()=>{selected=c*5+j;round=0;show()});
 const stat=(a,b)=>'<div class="stat"><small>'+a+'</small><b>'+b+'</b></div>';
 $('detail').innerHTML='<h3>'+l.stage+'　'+l.title+'</h3><div class="line stack">'+stat('难度',l.difficulty+' / 5')+stat('波数',l.waves.length)+stat('单波预算',l.budget)+stat('间隔',l.gap+' 秒')+stat('移速倍率','× '+l.rate)+
 '</div><p><b>本关新增　</b>'+(l.unlocked.map(k=>cards[k][0]).join('、')||'沿用已学卡组')+'</p><p><b>事件池　</b>'+l.pool.map(k=>tag(hazards[k][0])).join('')+'</p><p><b>本关任务　</b>'+l.goal+'</p><p><b>关后一句　</b>'+l.lesson+'</p>';
 $('seed').textContent='种子 '+l.seed+' · 固定首个事件，后续在约束内变化';
 $('waves').innerHTML='<tr><th>波次</th><th>开波</th><th>按出场先后排列 · 相邻事件间隔 2 秒</th></tr>'+l.waves.map(w=>'<tr><td>'+w.wave+'</td><td>'+w.start+' 秒</td><td>'+w.events.map(e=>e.label+(e.lane?'〔'+e.lane+(e.dest?'→'+e.dest:'')+' 行〕':'〔暂停阅读〕')).join('　')+'</td></tr>').join('');
 $('warning').textContent='首个事件为'+hazards[s[8]][0]+'。'+hazards[s[8]][4]+'  '+(l.pool.includes(7)?'档案触发后转到独立阅读界面，读完再回战场。':'')+' 这是生成预览，不代表已完成难度平衡。';
}
$('reroll').onclick=()=>{round++;show()};$('reset').onclick=()=>{round=0;show()};
function save(obj,file){
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(obj,null,2)],{type:'application/json'}));a.download=file+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);
}
$('save').onclick=()=>save(plan(selected,round),'HPV-'+name(selected)+'-'+round);
$('exportall').onclick=()=>save({cards,hazards,maps,stages:stages.map((_,i)=>plan(i))},'HPV-25');
$('all').innerHTML=maps.map((m,c)=>'<h3>'+m[0]+'</h3><p>'+m.slice(2).join('　')+'</p>'+stages.slice(c*5,c*5+5).map((s,j)=>'<div class="box"><b>'+name(5*c+j)+' '+s[0]+'</b>　'+s[3]+' 波 / 预算 '+s[4]+' / 间隔 '+s[5]+' 秒 / ×'+s[6]+' / 难度 '+s[7]+'<p>新卡　'+(s[1].map(k=>cards[k][0]).join('、')||'无')+'　事件　'+s[2].map(k=>hazards[k][0]).join('、')+'</p>'+s[9]+'<br>'+s[10]+'</div>').join('')).join('');
show();
const model=$('model'),parts=[...model.querySelectorAll('g')];
function move(g,x,y){g.setAttribute('transform','translate('+x+' '+y+')');g.dx=x;g.dy=y}
function point(e){return new DOMPoint(e.clientX,e.clientY).matrixTransform(model.getScreenCTM().inverse())}
let drag=null;
parts.forEach(g=>{
 move(g,0,0);g.style.cursor='grab';
 g.onpointerdown=e=>{drag={g,p:point(e),x:g.dx,y:g.dy};g.setPointerCapture(e.pointerId);$('part').textContent='当前部件 · '+g.dataset.name};
 g.onpointermove=e=>{if(!drag||drag.g!==g)return;const p=point(e),b=g.getBBox();
 move(g,Math.min(410-b.x-b.width,Math.max(10-b.x,drag.x+p.x-drag.p.x)),Math.min(240-b.y-b.height,Math.max(10-b.y,drag.y+p.y-drag.p.y)))};
 g.onlostpointercapture=()=>drag=null;
});
$('restore').onclick=()=>{parts.forEach(g=>move(g,0,0));$('part').textContent='三组已对齐'};
$('apart').onclick=()=>{parts.forEach((g,i)=>move(g,[0,-75,75][i],[28,-18,-18][i]));$('part').textContent='每一组都可以单独拖动'};
const refs=[
['WHO · 人乳头状瘤病毒与癌症','https://www.who.int/zh/news-room/fact-sheets/detail/human-papilloma-virus-and-cancer','常见性、自然史、预防与筛查'],
['美国国家癌症研究所 · HPV and Cancer','https://www.cancer.gov/about-cancer/causes-prevention/risk/infectious-agents/hpv-and-cancer','传播、相关部位及持续感染风险'],
['美国 CDC · HPV Infection','https://www.cdc.gov/std/treatment-guidelines/hpv.htm','感染来源、咨询与治疗边界'],
['美国 CDC · Clinical Overview of HPV','https://www.cdc.gov/hpv/hcp/clinical-overview/','预防性疫苗不能治疗已存在的感染'],
['美国国家癌症研究所 · HPV Vaccines','https://www.cancer.gov/about-cancer/causes-prevention/risk/infectious-agents/hpv-vaccine-fact-sheet','类病毒颗粒与免疫保护'],
['Understanding and learning from the success of prophylactic HPV vaccines','https://pmc.ncbi.nlm.nih.gov/articles/PMC6309166/','抗体与中和作用'],
['Regulation of the life cycle of HPVs by differentiation and the DNA damage response','https://pmc.ncbi.nlm.nih.gov/articles/PMC3951404/','上皮分层和感染周期'],
['The Epithelial Immune Response to Human Papillomavirus Infection','https://pmc.ncbi.nlm.nih.gov/articles/PMC12114228/','局部免疫和 T 细胞作用'],
['Human papillomavirus oncoproteins: pathways to transformation','https://www.nature.com/articles/nrc2886','E6、E7 与细胞调控'],
['NHGRI · Central Dogma','https://www.genome.gov/genetics-glossary/Central-Dogma','DNA、RNA 与蛋白质'],
['MDN · SVG 分组','https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Element/g','矢量对象与组变换'],
['iGEM · Rules and Policies','https://competition.igem.org/about/rules-and-policies','参赛归属、伦理与 AI 政策入口'],
['Lanternwall','https://github.com/aapostoliadis/lanternwall','现有本地参考项目，MIT 许可']
];
$('refs').innerHTML=refs.map(([t,u,d])=>'<li><a href="'+u+'" target="_blank" rel="noreferrer">'+t+'</a>　'+d+'</li>').join('');

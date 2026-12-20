'use strict';
const {units,chapters,cards,types,refs}=design;
const $=id=>document.getElementById(id),tabs=['atlas','rules','units','table','sources'];
const badges=arr=>arr.map(s=>'<span class="pill">'+s+'</span>').join(' ');
const token=k=>'<span class="token '+k+'">'+types[k][0]+'</span>';
const link=(m,l)=>'<button class="link" data-to="'+m+'-'+l+'">'+chapters[m].levels[l].id+'</button>';
let m=0,l=0,w=0;
function tab(t){tabs.forEach((id,i)=>{$(id).hidden=i!==t;const b=$('nav').children[i];b.classList.toggle('on',i===t);b.setAttribute('aria-pressed',i===t)});window.scrollTo(0,0)}
Array.from($('nav').children).forEach((b,i)=>b.onclick=()=>tab(i));
function choices(id,list,index,fn,cls='on'){
 $(id).innerHTML=list.map((s,i)=>'<button class="'+(index===i?cls:'')+'" aria-pressed="'+(index===i)+'">'+s+'</button>').join('');
 Array.from($(id).children).forEach((b,i)=>b.onclick=()=>fn(i))
}
function chapter(i,k=0){
 m=i;const c=chapters[i];
 choices('mapnav',chapters.map((c,n)=>'<span>0'+(n+1)+'　'+c.feature+'</span>'+c.name),m,n=>chapter(n),'active');
 $('info').innerHTML='<div class="over">第 '+(m+1)+' 章　/　'+c.feature+'</div><h2>'+c.name+'</h2><p>'+c.mechanic+'</p>';
 $('reserve').innerHTML='<b>'+c.reserved.id+'</b><span>你的设计位　·　留空</span>';
 $('anatomy').innerHTML='<details class="guide"><summary>组织依据与简化</summary>'+c.anat+' '+c.refs.map(k=>'<a target="_blank" rel="noreferrer" href="'+refs[k-1][1]+'">['+k+']</a>').join('')+'<p>'+c.boundary+'</p></details>';
 level(k)
}
function level(k){
 l=k;const c=chapters[m],s=c.levels[k];
 choices('levels',c.levels.map(x=>'<small>'+x.id+'　'+(x.unlock.length?'新卡':x.mode)+'</small>'+x.name),k,level);
 $('intro').innerHTML='<div class="mission"><div class="split"><h2>'+s.id+'　'+s.name+'</h2><div>'+badges([s.belt?'传送带':s.atp+' ATP',s.waves.length+' 波','间隔 '+s.interval+' 秒'])+'</div></div><p>'+s.setup+'</p></div>';
 $('tactic').innerHTML='<div class="guide"><p><b>'+(s.belt?'本关供卡':'建议带卡')+'　</b>'+s.suggested.map(i=>cards[i]).join('、')+'</p>'+(s.unlock.length?'<p><b>学会使用　</b>'+s.unlock.map(i=>units[i].name+'（'+units[i].cost+' ATP）').join('、')+'</p>':'')+'<p><b>战术取舍　</b>'+s.play+'</p></div>';
 wave(0)
}
function wave(z){
 w=z;const s=chapters[m].levels[l],phase=s.waves[w],ls=phase.events;
 choices('wave',s.waves.map((v,i)=>'第 '+(i+1)+' 波'),w,wave);
 $('cycle').textContent=w===s.waves.length-1?'回到首波':'下一波 →';
 const border=l===0?5:Math.min(6,4+w);
 const effect=[w===s.waves.length-1?'末波 · 不再补入':'波末表层更新','左三列 · 联动支援',l===6&&w>=2?'下方岔口开放':'第 4 列换路',w%2?'呼吸 · 中央优先':'发声 · 边缘优先','现交界 · 第 '+border+' 列'][m];
 $('headline').innerHTML='<b>守住左侧</b><span>'+phase.time+' 秒　'+effect+'</span><span>← 右侧来袭</span>';
 let b='<span></span>'+Array.from({length:8},(_,n)=>'<span class="num">'+(n+1)+'</span>').join('');
 for(let r=1;r<=5;r++){
 b+='<span class="num">'+r+'</span>';
 for(let col=1;col<=8;col++){
 const hit=ls.filter(e=>e.lane===r&&e.col===col);
 let t='',cl='cell';if(m===0&&l<2&&Math.abs(r-3)>l)cl+=' quiet';
 if(m===0&&(col===5||col===7))t=col===5?'基底':'表层';
 if(m===1&&col<4)t=['','T 区','交界','滤泡'][col];
 if(m===2&&col===4)t=l===6&&w>=2&&r<=2?'关闭':'换路';
 if(m===3&&col===2)t=['','','上缘','开口','下缘',''][r];
 if(m===4){if(col===4&&l>0)cl+=' old';if(col===border)cl+=' current';if(col===4&&l>0&&border>4)t='原位';if(col===border)t='交界'}
 if(t)cl+=' zone';
 if(hit.length)cl+=' hot';
 b+='<div class="'+cl+'">'+(hit.length?hit.map(e=>token(e.kind)).join(''):t)+'</div>'
 }}
 $('board').innerHTML=b;
 const order=ls.map(e=>e.lane+' 路 '+types[e.kind][1]).join('　·　');
 $('board').setAttribute('aria-label',order);
 $('legend').textContent=[...new Set(ls.map(e=>e.kind))].map(k=>types[k][0]+' = '+types[k][1]).join('　')+'　 /　仅颗粒移动，其他信号原地结算';
 $('order').innerHTML='<p class="guide"><b>本波新增　</b>'+order+'</p>';
 $('supply').innerHTML=s.belt?'<div class="supply"><b>首轮牌序　</b>先到两张，开波后每 5 秒一张，满五张暂停。<div>'+badges(s.belt.map((k,i)=>(i+1)+' '+cards[k]))+'</div></div>':s.preplaced?'<div class="supply"><b>接手时已有　</b>'+s.preplaced+'</div>':'';
}
$('cycle').onclick=()=>wave((w+1)%chapters[m].levels[l].waves.length);
$('cards').innerHTML=units.slice().sort((a,b)=>a.unlock.localeCompare(b.unlock)).map(u=>{
 const uses=chapters.flatMap((c,i)=>c.levels.flatMap((s,j)=>s.suggested.includes(u.id)&&s.id!==u.unlock?[link(i,j)]:[]));
 return '<article><div class="split"><h3>'+u.name+'</h3>'+badges([u.cost+' ATP',u.unlock+' 引入'])+'</div><p>'+u.action+'</p><p><b>怎么用　</b>'+u.example+'</p><p class="micro">'+u.note+'</p><div class="micro">后续可复用 '+uses.length+' 关</div>'+uses.join('')+'</article>'
}).join('');
$('threats').innerHTML=Object.entries(types).map(([k,a])=>'<article><h3>'+token(k)+'　'+a[1]+'</h3><p>'+a[2]+'</p></article>').join('');
$('ledger').innerHTML=chapters.map((c,i)=>'<h3>'+(i+1)+'　'+c.name+'</h3><div class="wrap"><table><tr><th>关卡</th><th>开局 / 波数</th><th>本关变化</th><th>应对与协作</th></tr>'+c.levels.map((x,k)=>'<tr><td>'+link(i,k)+' '+x.name+'<br><small>'+x.mode+'</small></td><td>'+(x.belt?'按序发牌':x.atp+' ATP')+'<br>'+x.waves.length+' 波 · '+x.interval+' 秒</td><td>'+x.setup+'</td><td>'+x.play+'<br><small>'+x.suggested.map(i=>cards[i]).join('、')+'</small></td></tr>').join('')+'</table></div><div class="slot"><span>'+c.reserved.id+'</span>由你设计　·　未设定内容</div>').join('');
const levels=chapters.flatMap(c=>c.levels);
$('totals').textContent=levels.length+' 个主线防守关，合计 '+levels.reduce((a,b)=>a+b.waves.length,0)+' 波。每张图各有一次传送带、一次残局接防和一次综合防守。第 10 关各自留空，不计入波次。点击关号查看站位。';
document.addEventListener('click',e=>{const b=e.target.closest('[data-to]');if(!b)return;const [i,k]=b.dataset.to.split('-').map(Number);tab(0);chapter(i,k);if(window.innerWidth<941)$('intro').scrollIntoView()});
$('export').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(design,null,2)],{type:'application/json'}));a.download='HPV-45.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)};
$('med').innerHTML=chapters.map(c=>'<article><h3>'+c.name+'</h3><p>'+c.anat+' ['+c.refs.join(', ')+']</p><p>'+c.boundary+'</p></article>').join('');
$('ref').innerHTML=refs.map(([a,b,c])=>'<li><a href="'+b+'" target="_blank" rel="noreferrer">'+a+'</a>　'+c+'</li>').join('');
chapter(0);tab(0);

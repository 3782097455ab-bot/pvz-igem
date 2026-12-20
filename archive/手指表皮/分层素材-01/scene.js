const map={"width":1671,"height":941,"columns":[202,398,594,780,970,1160,1350,1550],"rows":[254,389,522,656,792],"assets":{"bg":{"label":"手指表皮底图","src":"assets/bg.png","bounds":[1671,941,0,0,1671,941]},"tcell":{"label":"CD8⁺ 效应 T 细胞","src":"assets/tcell.png","bounds":[1254,1254,108,180,1164,1074]},"macro":{"label":"巨噬细胞","src":"assets/macro.png","bounds":[1586,992,180,108,1410,906]},"antibody":{"label":"中和抗体","src":"assets/antibody.png","bounds":[1254,1254,150,168,1104,1092]},"ifn":{"label":"Ⅰ 型干扰素","src":"assets/ifn.png","bounds":[1484,1060,108,186,1362,918]},"virion":{"label":"HPV 颗粒","src":"assets/virion.png","bounds":[1254,1254,156,180,1092,1098]},"hit":{"label":"HPV 命中状态","src":"assets/hit.png","bounds":[1254,1254,138,180,1092,1098]},"tile":{"label":"受感染的表皮细胞","src":"assets/tile.png","bounds":[1494,1052,60,78,1416,954]},"atp":{"label":"ATP","src":"assets/atp.svg","bounds":[100,100]},"shield":{"label":"防线","src":"assets/shield.svg","bounds":[80,90]},"alert":{"label":"响应提示","src":"assets/alert.svg","bounds":[64,54]},"impact":{"label":"命中闪光","src":"assets/impact.svg","bounds":[240,240]},"marker":{"label":"感染标记","src":"assets/marker.svg","bounds":[110,24]},"basal":{"label":"基底接触点","src":"assets/basal.svg","bounds":[196,136]}},"pieces":[{"id":"shield1","layer":"hud","key":"shield","x":55,"y":254,"w":57,"z":4,"rot":0,"linkedTo":""},{"id":"shield2","layer":"hud","key":"shield","x":55,"y":389,"w":57,"z":4,"rot":0,"linkedTo":""},{"id":"shield3","layer":"hud","key":"shield","x":55,"y":522,"w":57,"z":4,"rot":0,"linkedTo":""},{"id":"shield4","layer":"hud","key":"shield","x":55,"y":656,"w":57,"z":4,"rot":0,"linkedTo":""},{"id":"shield5","layer":"hud","key":"shield","x":55,"y":792,"w":57,"z":4,"rot":0,"linkedTo":""},{"id":"tile1","layer":"infection","key":"tile","x":970,"y":656,"w":184,"z":2,"rot":0,"linkedTo":""},{"id":"basal1","layer":"infection","key":"basal","x":970,"y":656,"w":187,"z":3,"rot":0,"linkedTo":""},{"id":"marker1","layer":"infection","key":"marker","x":970,"y":616,"w":86,"z":4,"rot":0,"linkedTo":""},{"id":"tcell1","layer":"friendly","key":"tcell","x":205,"y":253,"w":131,"z":10,"rot":0,"linkedTo":""},{"id":"alert1","layer":"effects","key":"alert","x":263,"y":216,"w":42,"z":13,"rot":12,"linkedTo":"tcell1"},{"id":"antibody1","layer":"friendly","key":"antibody","x":970,"y":257,"w":83,"z":10,"rot":0,"linkedTo":""},{"id":"alert2","layer":"effects","key":"alert","x":1009,"y":210,"w":42,"z":13,"rot":0,"linkedTo":"antibody1"},{"id":"virion1","layer":"virus","key":"virion","x":1345,"y":251,"w":108,"z":10,"rot":0,"linkedTo":""},{"id":"tcell2","layer":"friendly","key":"tcell","x":780,"y":389,"w":130,"z":10,"rot":0,"linkedTo":""},{"id":"virion2","layer":"virus","key":"virion","x":1430,"y":389,"w":99,"z":11,"rot":2,"linkedTo":""},{"id":"virion3","layer":"virus","key":"virion","x":1550,"y":386,"w":99,"z":10,"rot":-6,"linkedTo":""},{"id":"macro1","layer":"friendly","key":"macro","x":227,"y":521,"w":194,"z":10,"rot":0,"linkedTo":""},{"id":"antibody2","layer":"friendly","key":"antibody","x":594,"y":525,"w":86,"z":10,"rot":0,"linkedTo":""},{"id":"tcell3","layer":"friendly","key":"tcell","x":951,"y":524,"w":129,"z":10,"rot":0,"linkedTo":""},{"id":"hit1","layer":"virus","key":"hit","x":1201,"y":522,"w":110,"z":11,"rot":4,"linkedTo":""},{"id":"antibody3","layer":"friendly","key":"antibody","x":1102,"y":530,"w":82,"z":14,"rot":15,"linkedTo":""},{"id":"impact1","layer":"effects","key":"impact","x":1149,"y":489,"w":126,"z":9,"rot":0,"linkedTo":"hit1"},{"id":"virion4","layer":"virus","key":"virion","x":1528,"y":522,"w":105,"z":10,"rot":0,"linkedTo":""},{"id":"tcell4","layer":"friendly","key":"tcell","x":780,"y":655,"w":130,"z":10,"rot":0,"linkedTo":""},{"id":"alert3","layer":"effects","key":"alert","x":837,"y":619,"w":43,"z":13,"rot":8,"linkedTo":"tcell4"},{"id":"virion5","layer":"virus","key":"virion","x":1550,"y":658,"w":108,"z":10,"rot":0,"linkedTo":""},{"id":"antibody4","layer":"friendly","key":"antibody","x":398,"y":794,"w":84,"z":10,"rot":0,"linkedTo":""},{"id":"virion6","layer":"virus","key":"virion","x":971,"y":792,"w":108,"z":10,"rot":0,"linkedTo":""}]};
const $=s=>document.querySelector(s),stage=$('#stage');
const layers={bg:'表皮背景',friendly:'友方',virus:'HPV',infection:'感染细胞',effects:'提示与光效',hud:'界面'};
const cards=[['antibody',25,59],['tcell',50,76],['macro',25,94],['ifn',25,86]];
const img=k=>'<img src="'+map.assets[k].src+'" alt="'+map.assets[k].label+'" draggable="false">';
function geom(k){
  const [W,H,x=0,y=0,r=W,b=H]=map.assets[k].bounds;
  return {aspect:(b-y)/(r-x),scale:W/(r-x),offset:'translate('+(-50*(r+x)/W)+'%,'+(-50*(b+y)/H)+'%)'};
}
const paused=()=>$('.pause').ariaPressed==='true';
function choose(i){
  document.querySelectorAll('.card').forEach((el,j)=>el.ariaPressed=String(i===j));
}
cards.forEach(([key,cost,w],i)=>{
  const card=document.createElement('button'),g=geom(key);
  card.className='card';card.title=map.assets[key].label;
  card.innerHTML='<div class="portrait">'+img(key)+'</div><span class="cost">'+img('atp')+cost+'</span>';
  const icon=card.querySelector('img');
  icon.style.width=100*w*g.scale/map.width+'cqw';icon.style.transform=g.offset;
  card.onclick=()=>{if(!paused())choose(i)};
  $('.deck').append(card);
});
choose(0);
const positions={},nodes={};
function position(p,x=p.x,y=p.y){
  positions[p.id]=[x,y];
  const el=nodes[p.id];el.style.left=100*x/map.width+'%';el.style.top=100*y/map.height+'%';
  for(const link of map.pieces.filter(q=>q.linkedTo===p.id&&nodes[q.id]))position(link,x+link.x-p.x,y+link.y-p.y);
}
for(const p of map.pieces){
  const el=document.createElement('div'),g=geom(p.key);
  const movable=['friendly','virus'].includes(p.layer);
  el.className='piece '+(movable?'move character':p.key==='impact'?'flare':'');
  el.id=p.id;el.dataset.layer=p.layer;el.innerHTML=img(p.key);
  el.style.width=100*p.w/map.width+'%';el.style.height=100*p.w*g.aspect/map.height+'%';el.style.zIndex=p.z;
  const im=el.firstChild;
  im.style.width=100*g.scale+'%';im.style.transform=g.offset+' rotate('+p.rot+'deg)';
  nodes[p.id]=el;stage.append(el);position(p);
  if(movable){
    el.title=map.assets[p.key].label+' · 拖动试摆';
    el.onpointerdown=e=>{
      if(paused()||e.button!==0)return;
      el.setPointerCapture(e.pointerId);
      const [x,y]=positions[p.id],box=stage.getBoundingClientRect();
      el.onpointermove=ev=>{
        if(!el.hasPointerCapture(ev.pointerId))return;
        const X=x+(ev.clientX-e.clientX)*map.width/box.width,Y=y+(ev.clientY-e.clientY)*map.height/box.height;
        position(p,Math.min(1663-p.w/2,Math.max(106+p.w/2,X)),Math.max(245,Math.min(798,Y)));
        sync();
      };
      el.onlostpointercapture=()=>el.onpointermove=null;
    };
  }
}
const switches={};
for(const [k,label] of Object.entries(layers)){
  const btn=document.createElement('button');btn.textContent=label;btn.ariaPressed='true';
  btn.onclick=()=>{btn.ariaPressed=String(btn.ariaPressed!=='true');sync()};
  switches[k]=btn;$('#layers').append(btn);
}
const visible=k=>switches[k].ariaPressed==='true';
function sync(){
  for(const el of stage.querySelectorAll('[data-layer]'))el.hidden=!visible(el.dataset.layer);
  for(const p of map.pieces.filter(q=>q.linkedTo)){
    nodes[p.id].hidden=!visible(p.layer)||nodes[p.linkedTo].hidden;
  }
  const [hx,hy]=positions.hit1,[ax,ay]=positions.antibody3;
  const contact=Math.hypot(hx-ax,hy-ay)<123&&visible('friendly')&&visible('virus')&&ax<hx&&Math.abs(hy-ay)<65;
  nodes.impact1.hidden=!contact||!visible('effects');
  const pose=contact?'hit':'virion',sprite=nodes.hit1.firstChild;
  if(sprite.getAttribute('src')!==map.assets[pose].src){
    sprite.src=map.assets[pose].src;
    sprite.alt=map.assets[pose].label;
    sprite.style.width=100*geom(pose).scale+'%';
    sprite.style.transform=geom(pose).offset+' rotate(4deg)';
  }
  if(contact){
    nodes.impact1.style.left=(hx+ax-5)*50/map.width+'%';
    nodes.impact1.style.top=(hy+ay-74)*50/map.height+'%';
  }
  nodes.hit1.title=map.assets[contact?'hit':'virion'].label;
  const only=Object.keys(layers).every(k=>visible(k)===(k==='bg'));
  $('#blank').ariaPressed=String(only);$('#blank').textContent=only?'显示全部':'只看底图';
  if(!visible('hud'))setPause(false);
}
function all(bgOnly=false){
  for(const k of Object.keys(layers))switches[k].ariaPressed=String(k==='bg'||!bgOnly);
  sync();
}
const tip=$('#help').textContent;
$('#save').onclick=()=>{
  const snapshot={...map,pieces:map.pieces.map(p=>({...p,x:Math.round(positions[p.id][0]),y:Math.round(positions[p.id][1])})),visibleLayers:Object.keys(layers).filter(visible),activeCard:$('.card[aria-pressed=true] img').alt};
  const link=document.createElement('a');link.download='finger-layout.json';
  link.href=URL.createObjectURL(new Blob([JSON.stringify(snapshot,null,2)],{type:'application/json'}));link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),1500);
};
function setPause(v){
  $('.pause').ariaPressed=String(v);$('.pause').title=v?'继续试摆':'暂停试摆';$('.pause').setAttribute('aria-label',$('.pause').title);
  $('#help').textContent=v?'试摆已锁定，点击右上角继续。':tip;
}
$('.pause').onclick=()=>setPause(!paused());
$('#blank').onclick=()=>all($('#blank').ariaPressed!=='true');
$('#reset').onclick=()=>{map.pieces.forEach(p=>position(p));setPause(false);choose(0);all()};
$('#full').onclick=async()=>{if(document.fullscreenElement)await document.exitFullscreen();else await stage.requestFullscreen()};
for(const [key,{label,src}] of Object.entries(map.assets)){
  const a=document.createElement('a');a.target='_blank';a.href=src;a.rel='noopener';
  a.innerHTML='<div class="thumb '+(src.endsWith('svg')?'vec':'')+'">'+img(key)+'</div>'+label;
  $('#gallery').append(a);
}
sync();

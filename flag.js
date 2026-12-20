// The atlas uses absolute source pivots. Keep this object in sync with flag-atlas.json.
const bannerAtlas={
  "image": "assets/flag.webp",
  "width": 2172,
  "height": 724,
  "units": "px",
  "origin": "top left",
  "anchor": "body center, absolute atlas coordinates",
  "frames": [
    {
      "name": "hold",
      "src": [
        0,
        0,
        678,
        724
      ],
      "pivot": [
        190,
        512
      ]
    },
    {
      "name": "brace",
      "src": [
        678,
        0,
        728,
        724
      ],
      "pivot": [
        837,
        512
      ]
    },
    {
      "name": "rally",
      "src": [
        1406,
        0,
        766,
        724
      ],
      "pivot": [
        1590,
        512
      ]
    }
  ],
  "scale": 0.35,
  "cue": [
    {
      "clip": "idle",
      "start": 0,
      "end": 1.45,
      "label": "双手持旗"
    },
    {
      "clip": "act",
      "start": 1.45,
      "end": 3.45,
      "label": "蓄势挥旗"
    },
    {
      "clip": "idle",
      "start": 3.45,
      "end": 4.05,
      "label": "双手持旗"
    },
    {
      "clip": "act",
      "start": 4.05,
      "end": 5.65,
      "label": "举旗召集"
    },
    {
      "clip": "hit",
      "start": 5.65,
      "end": 6.2,
      "label": "受击后仰"
    },
    {
      "clip": "out",
      "start": 6.2,
      "end": 7.15,
      "label": "粒子退场"
    },
    {
      "clip": "enter",
      "start": 7.15,
      "end": 8.15,
      "label": "重新入场"
    }
  ]
};
function flagSprite(c,n,x,y,angle){
 const {src:[l,t,w,h],pivot:[px,py]}=bannerAtlas.frames[n],s=bannerAtlas.scale;
 c.save();c.translate(x,y);c.rotate(angle);
 c.drawImage(imgs.flag,l,t,w,h,(l-px)*s,(t-py)*s,w*s,h*s);
 c.restore();
}
function bannerActor(c,x,y,t,clip,q,scale=1,shadow=true){
 c.save();c.translate(x,y);c.scale(scale,scale);
 q=clamp(q);
 let n=0,dx=0,dy=2.1*Math.sin(t*4.8),rot=.019*Math.sin(t*3.2),opacity=1;
 if(clip==='act'){
  n=q<.08?0:q<.33?1:q<.85?2:0;
  const brace=Math.sin(PI*clamp((q-.06)/.28)),up=Math.sin(PI*clamp((q-.27)/.64));
  dy+=brace*4-6*up;rot+=brace*.062-.058*up;
  if(q>.32&&q<.71)burst(c,-40,-36,(q-.32)/.39,'#ffcc35',7,32)
 }else if(clip==='hit'){
  n=1;dx=14*Math.sin(q*PI);dy-=7*Math.sin(q*PI);rot+=.09*Math.sin(q*PI);
 }else if(clip==='out'){
  n=1;opacity=1-q*q;dy+=26*q*q;rot+=.11*q;
  burst(c,0,0,q,'#c235b5',18,77);burst(c,81,-76,q,'#fed156',14,92)
 }else if(clip==='enter'){
  dx=297*(1-q)**3;dy-=14*Math.abs(Math.sin(2*PI*q))*(1-q);
 }
 if(shadow)oval(c,dx,48,50*opacity,8,'#50203940');
 c.save();c.globalAlpha*=opacity;
 if(clip==='out'){c.beginPath();c.rect(-105,-185+260*q*q,365,300);c.clip()}
 flagSprite(c,n,dx,dy,rot);c.restore();
 if(clip==='hit'&&q<.52)pic(c,'impact',-37,0,98,98);
 c.restore()
}
function closeup(c,t){
 const timeline=bannerAtlas.cue, local=t%timeline.at(-1).end;
 const shot=timeline.find(v=>local>=v.start&&local<v.end)||timeline[0];
 const g=c.createLinearGradient(0,0,0,540);g.addColorStop(0,'#fef6e7');g.addColorStop(1,'#ffdaac');
 c.fillStyle=g;c.fillRect(0,0,960,540);
 bannerActor(c,348,357,t,shot.clip,(local-shot.start)/(shot.end-shot.start),2.01);
 panel(c,0,488,960,52,0,'#0e3645','',0);
 txt(c,'末波旗手',124,514,24,'#fff3d8');
 txt(c,shot.label,478,514,23,'#ffe07f');
 for(let j=0;j<timeline.length;j++)oval(c,756+24*j,514,6,6,shot===timeline[j]?'#ffcf53':'#69959c');
}

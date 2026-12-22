// Build an offline, chapter-selectable review copy from the same game and art as Pages.
const fs=require('node:fs'),path=require('node:path');
const from=file=>path.resolve(__dirname,'../site',file);
const read=file=>fs.readFileSync(from(file),'utf8');
const art={};
for(const f of fs.readdirSync(from('assets'))){
 if(!/\.(webp|svg)$/.test(f))continue;
 art['assets/'+f]='data:image/'+(f.endsWith('.svg')?'svg+xml':'webp')+';base64,'+fs.readFileSync(from('assets/'+f)).toString('base64')
}
const controls=`<style>
body{grid-template-rows:1fr 54px}#world{width:min(100vw,calc((100dvh - 54px)*1.7768))}
nav{display:flex;gap:6px;max-width:100%;overflow:auto;padding:4px}
nav button{font:bold 16px system-ui;white-space:nowrap;cursor:pointer;border-radius:9px;background:#16465b;color:#e4fffd;border:1px solid #699eac;padding:7px 13px}
nav button:hover,nav button:focus{background:#fede9a;color:#542e25}
</style><nav aria-label="分镜预览"></nav>
<script>
ready.then(()=>{
 const bar=document.querySelector('nav');
 function choice(label,fn){
  const b=document.createElement('button');b.textContent=label;b.onclick=()=>{fn();b.blur();render()};bar.append(b)
 }
 function review(n){
  if(page==='echo')stopMic();
  openKing();
  king.save={n,team:n?[[0,0,0],[9,3,1],[9,3,3],[1,1,2],[19,1,1],[19,1,3],[20,4,3]]:[],spent:[],atp:350,mark:1};
  kingRestore();king.elapsed=1
 }
 kingActs.forEach((a,i)=>choice((i+1)+' '+a.name,()=>review(i)));
 choice('图鉴',()=>{review(0);kingBook('king')});
 choice('结局',()=>{review(7);kingMode('win')});review(0)
})
</script>`;
const html=read('index.html').replace(/<link rel="icon"[^>]+>/,'')
 .replace(/<script defer src="([\w-]+\.js)[^"]*"><\/script>/g,(_,file)=>{
  let js=read(file);
  if(file==='motion.js')js='const reviewArt='+JSON.stringify(art)+';\n'+js.replace(/im.src=files\[k\]=(.*?);/,'im.src=files[k]=reviewArt[$1];');
  js=js.replaceAll('epiwatch.king.v1','review.king.v1').replaceAll('epiwatch.zone.10','review.zone.10');
  return '<script>'+js+'</script>'
 }).replace('</body>',controls+'</body>');
fs.writeFileSync(process.argv[2]||'5-10-无声的最后一格.html',html);

// Build the public game from the untouched local release. Run with Node.js and sharp.
const fs=require('node:fs/promises'),path=require('node:path'),sharp=require('sharp');
async function build(){
 const source='game',out='site';
 await fs.mkdir(path.join(out,'assets'),{recursive:true});
 await fs.writeFile(path.join(out,'.nojekyll'),'');
 let inSize=0,outSize=0;
 for(const file of await fs.readdir(path.join(source,'assets'))){
   const src=path.join(source,'assets',file),dst=path.join(out,'assets',file.replace(/\.png$/,'.webp'));
   if(file.endsWith('.png'))await sharp(src).webp({quality:91,alphaQuality:100,effort:4,smartSubsample:true}).toFile(dst);
   else await fs.copyFile(src,dst);
   inSize+=(await fs.stat(src)).size;outSize+=(await fs.stat(dst)).size
 }
 for(const file of await fs.readdir(source)){
  if(!/\.(html|js)$/.test(file))continue;
  let body=(await fs.readFile(path.join(source,file),'utf8')).replaceAll('.png','.webp');
  if(file==='index.html')body=body.replace('<title>','<meta name="description" content="上皮守望 · HPV 微观防线。选择伙伴，收集 ATP，守住手指表皮的十关防线。"><link rel="icon" href="assets/shield.svg"><title>').replace('id="loading"','id="loading" role="status"').replace('正在准备微观世界…','正在准备微观世界… 0%');
  if(file==='motion.js')body=body.replace('const ready=Promise.all([','let loadedImages=0;const imageKeys=[').replace('...vectors].map(async k=>{','...vectors];const ready=Promise.all(imageKeys.map(async k=>{').replace('await im.decode();',"await im.decode(); const progress=document.querySelector('#loading'); if(!progress.dataset.error)progress.textContent='正在准备微观世界… '+Math.round(++loadedImages*100/imageKeys.length)+'%';");
  if(file==='game.js')body=body.replace("$('#loading').textContent='素材加载失败，请完整解压并保留 assets 文件夹。'","$('#loading').dataset.error='1';$('#loading').textContent='素材未能加载，检查网络后刷新页面重试。'");
  await fs.writeFile(path.join(out,file),body)
 }
 console.log('Asset bytes',inSize,'->',outSize)
}
build().catch(e=>{console.error(e);process.exitCode=1});

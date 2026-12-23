// Build the public game from the local release. Run with Node.js and sharp.
const fs=require('node:fs/promises'),path=require('node:path'),sharp=require('sharp');
async function build(){
 const source='game',out='site';
 await fs.mkdir(path.join(out,'assets'),{recursive:true});
 await fs.writeFile(path.join(out,'.nojekyll'),'');
 await fs.copyFile(path.join(source,'references.md'),path.join(out,'references.md'));
 let inSize=0,outSize=0;
 for(const file of await fs.readdir(path.join(source,'assets'))){
   const src=path.join(source,'assets',file),dst=path.join(out,'assets',file.replace(/\.png$/,'.webp'));
   if(file.endsWith('.png'))await sharp(src).webp({quality:91,alphaQuality:100,effort:4,smartSubsample:true}).toFile(dst);
   else await fs.copyFile(src,dst);
   inSize+=(await fs.stat(src)).size;outSize+=(await fs.stat(dst)).size
 }
 for(const file of await fs.readdir(source)){
  if(file!=='index.html'&&!file.endsWith('.js'))continue;
  let body=(await fs.readFile(path.join(source,file),'utf8')).replaceAll('.png','.webp');
  if(file.endsWith('.js'))body=body.replace(/^\s*\/\/.*$/gm,'').replace(/\n{3,}/g,'\n\n');
  if(file==='index.html'){
   // Small startup strip is available before the other art or game scripts arrive.
   const strip=await sharp(path.join(source,'assets','doctor.png')).resize(960,320).webp({quality:88}).toBuffer();
   body=body.replace('<title>','<meta name="description" content="上皮守望 · HPV 微观防线。五章五十关，和免疫伙伴一起探索人体防线。Epithelial Guard · A bilingual HPV education game."><link rel="icon" href="assets/shield.svg"><title>')
    .replace('src="assets/doctor.webp"','src="data:image/webp;base64,'+strip.toString('base64')+'"')
    .replaceAll('.js"','.js?v=arcade18"');
  }
  await fs.writeFile(path.join(out,file),body)
 }
 console.log('Asset bytes',inSize,'->',outSize)
}
build().catch(e=>{console.error(e);process.exitCode=1});

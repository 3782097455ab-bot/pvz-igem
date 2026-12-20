const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const {createCanvas,loadImage}=require('@napi-rs/canvas');
const src=fs.readFileSync('五个部位与破膜演示.html','utf8').split('<script>')[1].split('</script>')[0];
const canvas=createCanvas(1040,220),el=()=>({children:[],appendChild(b){this.children.push(b)},classList:{toggle(){}}}),btn=[el(),el(),el()];
const html={pages:el(),tabs:el(),lane:canvas,status:el()};
(async()=>{
const assets=Object.fromEntries(await Promise.all(['mito','u9','u6','dome'].map(async k=>[k,await loadImage('assets/'+k+'.png')])));
const ctx=vm.createContext({Image:class{set src(k){}},document:{getElementById:k=>html[k],querySelectorAll:()=>btn,createElement:el},performance:{now:()=>0},requestAnimationFrame:()=>1,cancelAnimationFrame(){},assets});
vm.runInContext(src+';Object.assign(pics,assets)',ctx);
assert.equal(html.tabs.children.length,5);
for(let b of html.tabs.children){b.onclick();assert(html.pages.innerHTML.includes(b.textContent))}
for(let j=0;j<3;j++){
 btn[j].onclick();for(let t of [400,2450,4300,5500])vm.runInContext('paint('+t+')',ctx);
 console.log(html.status.textContent);
 assert(html.status.textContent.includes(['第一个单位','胞葬完成','后方伙伴保留'][j]));
}
})()

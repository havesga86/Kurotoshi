// Une index.html + css + js en un solo archivo: dist/kurotoshi.html
const fs=require('fs'),r=f=>fs.readFileSync(f,'utf8');
let h=r('index.html');const js=[...h.matchAll(/<script src="(js\/[\w-]+\.js)"><\/script>/g)].map(m=>r(m[1])).join('\n');
h=h.replace(/<script src="js\/[\w-]+\.js"><\/script>\s*/g,'').replace('<link rel="stylesheet" href="css/styles.css">',()=>'<style>\n'+r('css/styles.css')+'</style>').replace('</body>',()=>'<script>\n'+js+'</script></body>');
fs.mkdirSync('dist',{recursive:true});fs.writeFileSync('dist/kurotoshi.html',h);console.log('dist/kurotoshi.html',h.length,'bytes');
fs.writeFileSync('dist/bundle.js',js);

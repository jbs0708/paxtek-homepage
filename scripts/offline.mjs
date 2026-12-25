import { readFileSync, writeFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

// Compile a movable review copy with its fonts, images and reference documents.
const mime = {webp:'image/webp',png:'image/png',pdf:'application/pdf',
  pptx:'application/vnd.openxmlformats-officedocument.presentationml.presentation'}
const binary = path => readFileSync(join('dist',path)).toString('base64')
const read = path => readFileSync(join('dist',path),'utf8')
const files = {}
for(const directory of ['images','docs','previews']){
  for(const name of readdirSync(join('dist',directory))){
    const type=mime[name.split('.').pop()]
    if(!type)continue
    const src='/'+directory+'/'+name
    files[src]=[type,binary(src)]
  }
}
const html=read('index.html')
  .replace('/paxtek.svg',()=> 'data:image/svg+xml;base64,'+binary('paxtek.svg'))
  .replace(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/g,(_,src)=>{
    const css=read(src).replace(/url\(["']?(\/assets\/[^)"']+\.woff2?)["']?\)/g,(_,path)=>
      'url(data:font/'+path.split('.').pop()+';base64,'+binary(path)+')')
    return '<style>'+css+'</style>'
  })
  .replace(/<script type="module"[^>]*src="([^"]+)"[^>]*><\/script>/,(_,src)=>{
    const js=read(src).replace(/<\/script/ig,'<\\/script')
    return '<script>window.__PAX_FILES__='+JSON.stringify(files)+'</script>\n<script type="module">'+js+'</script>'
  })
  .replace('</body>',()=>'<script type="text/plain" id="licenses">'+read('licenses.txt')+'</script></body>')
if(!html.includes('__PAX_FILES__=')||!html.includes('data:font/')||html.includes('="/assets/'))throw new Error('Check the offline bundle for external assets.')
writeFileSync('새 시안 보기.html',html)
console.log('Offline copy ready ('+(Buffer.byteLength(html)/1024/1024).toFixed(1)+' MB)')

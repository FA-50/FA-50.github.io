// Run once per build. Each short-lived worker has its own DOM and releases it on exit.
const fs = require('node:fs'), path = require('node:path'), os = require('node:os')
const {execFileSync} = require('node:child_process')
const root=process.cwd()
function list(dir){
  const files=[]
  for(const f of fs.readdirSync(dir,{withFileTypes:true})){
    const file=path.join(dir,f.name)
    if(f.isDirectory())files.push(...list(file))
    else if(f.isFile()&&/[.](md|markdown)$/i.test(file))files.push(file)
  }
  return files
}
function render(files, scratch){
  const {JSDOM}=require(path.join(scratch,'node_modules','jsdom'))
  const w=new JSDOM('<!doctype html><html><body></body></html>',{runScripts:'outside-only'}).window
  w.console.warn=()=>{}
  w.eval(fs.readFileSync(path.join(__dirname,'vendor.js'),'utf8'))
  const result=Object.create(null)
  for(const file of files){
    const raw=fs.readFileSync(file,'utf8').replace(/^\uFEFF/,'').replace(/\r\n/g,'\n')
    const m=/^--- *\n([\s\S]*?)\n--- *(?:\n|$)/.exec(raw)
    if(!m)continue
    try{
      const body=raw.slice(m[0].length)
      const meta=w.yaml(m[1]);const html=w.preview(body,!!meta.math,meta)
      if(body.trim()&&!html.trim())throw Error('Empty render')
      result[path.relative(root,file).split(path.sep).join('/')]=html
    }catch(e){throw Error(file+' '+e.message)}
  }
  w.close()
  return result
}
if(process.argv[2]==='--batch'){
  const dir=process.argv[3]
  const files=JSON.parse(fs.readFileSync(path.join(dir,'input.json'),'utf8'))
  fs.writeFileSync(path.join(dir,'output.json'),JSON.stringify(render(files,dir)))
}else{
  const scratch=fs.mkdtempSync(path.join(os.tmpdir(),'fa50-'))
  try{
    for(const file of ['package.json','package-lock.json'])
      fs.copyFileSync(path.join(__dirname,file==='package-lock.json'?'fa50-lock.json':file),path.join(scratch,file))
    const opts={cwd:scratch,stdio:['ignore','inherit','inherit'],shell:process.platform==='win32'}
    execFileSync(process.platform==='win32'?'npm.cmd':'npm',['ci','--ignore-scripts','--no-audit','--no-fund','--prefer-offline'],opts)
    const files=list(path.join(root,'_posts')),result=Object.create(null)
    for(let i=0;i<files.length;i+=50){
      fs.writeFileSync(path.join(scratch,'input.json'),JSON.stringify(files.slice(i,i+50)))
      execFileSync(process.execPath,[__filename,'--batch',scratch],{stdio:'inherit'})
      Object.assign(result,JSON.parse(fs.readFileSync(path.join(scratch,'output.json'),'utf8')))
      console.log('FA-50 Markdown-it: '+Object.keys(result).length+'/'+files.length)
    }
    fs.writeFileSync(process.argv[2],JSON.stringify(result))
  }finally{fs.rmSync(scratch,{recursive:true,force:true,maxRetries:3})}
}

import test from 'node:test'
import assert from 'node:assert/strict'
import {spawn,spawnSync} from 'node:child_process'
import {createServer} from 'node:net'
import {once} from 'node:events'
import {readdirSync,readFileSync,mkdtempSync,rmSync,statSync} from 'node:fs'
import {join} from 'node:path'
import {tmpdir} from 'node:os'
import {setTimeout as delay} from 'node:timers/promises'
import {fileURLToPath} from 'node:url'
import {createRequire} from 'node:module'

const root=fileURLToPath(new URL('../../',import.meta.url))
const web=join(root,'apps/web')
const vite=join(createRequire(join(web,'package.json')).resolve('vite/package.json'),'../bin/vite.js')
const marker=['EC','BACKEND','CANARY'].join('_')
const env=Object.fromEntries(Object.entries(process.env).filter(([k])=>/^(path|systemroot|windir|temp|tmp|userprofile|localappdata|appdata|comspec|homedrive|homepath)$/i.test(k)))
const host='127.0.0.1'
async function freePort(){
  const s=createServer().listen(0,host)
  await once(s,'listening')
  const port=String(s.address().port)
  await new Promise(resolve=>s.close(resolve))
  return port
}
function clean(text){
  assert.ok(!text.includes(marker),'penanda terpapar')
}
test('konfigurasi fatal menolak startup dan build',()=>{
  for(const [cwd,cmd,extra] of [[root,['apps/server/src/main.ts'],{GOTALK_PROVIDER_MODE:marker}],
    [web,[vite,'build'],{VITE_API_KEY:marker}]]){
    const z=spawnSync(process.execPath,cmd,{cwd,env:{...env,...extra},encoding:'utf8',timeout:60000})
    assert.equal(z.status,1)
    clean(z.stdout+z.stderr)
    assert.match(z.stdout+z.stderr,/konfigurasi/i)
  }
})
test('port alternatif, proxy, health, error dan artefak web',async t=>{
  const server=await freePort()
  let client=await freePort()
  while(client===server)client=await freePort()
  const vars={...env,GOTALK_WEB_PORT:client,GOTALK_SERVER_PORT:server,OPENAI_API_KEY:marker}
  const output=mkdtempSync(join(tmpdir(),'gotalk-build-'))
  t.after(()=>rmSync(output,{recursive:true,force:true}))
  const result=spawnSync(process.execPath,[vite,'build','--sourcemap','--outDir',output],{cwd:web,env:vars,encoding:'utf8',timeout:120000})
  clean(result.stdout+result.stderr)
  assert.equal(result.status,0)
  const files=readdirSync(output,{recursive:true}).map(f=>join(output,f)).filter(f=>statSync(f).isFile())
  assert.ok(files.some(f=>f.endsWith('.map')))
  for(const file of files){
    const text=readFileSync(file,'utf8')
    clean(text)
    assert.doesNotMatch(text,/GOTALK_(WEB|SERVER)_PORT/)
  }
  let log=''
  for(const [cwd,cmd] of [[root,['apps/server/dist/main.js']],[web,[vite]]]){
    const child=spawn(process.execPath,cmd,{cwd,env:vars,stdio:['ignore','pipe','pipe']})
    for(const stream of [child.stdout,child.stderr])stream.on('data',b=>{log+=b})
    t.after(async()=>{
      if(child.exitCode===null&&child.signalCode===null){const stopped=once(child,'exit');child.kill();await stopped}
      clean(log)
    })
  }
  const url='http://'+host+':'+client
  let reply
  for(let n=0;n<150;n++){
    try{
      const res=await fetch(url+'/api/health',{headers:{Origin:'https://invalid.example'},signal:AbortSignal.timeout(1500)})
      if(res.ok){reply=res;break}
    }catch{}
    await delay(200)
  }
  assert.ok(reply)
  assert.equal(reply.headers.get('access-control-allow-origin'),null)
  const health=await reply.text()
  clean(health)
  assert.deepEqual(JSON.parse(health),{version:1,status:'ok',mode:'mock'})
  const failed=await fetch(url+'/api/mock/status',{method:'POST',headers:{'content-type':'application/json'},body:'{}'})
  assert.equal(failed.status,400)
  clean(await failed.text())
  for(const path of ['/','/@vite/client','/src/main.tsx','/src/App.tsx']){
    const res=await fetch(url+path)
    assert.equal(res.status,200)
    clean(await res.text())
  }
  clean(log)
})

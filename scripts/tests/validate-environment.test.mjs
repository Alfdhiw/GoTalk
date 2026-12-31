import test from 'node:test'
import assert from 'node:assert/strict'
import {readdirSync, lstatSync, mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync, symlinkSync} from 'node:fs'
import {join, dirname} from 'node:path'
import {tmpdir} from 'node:os'
import {spawnSync,execFileSync} from 'node:child_process'
import {config} from '../../apps/server/src/config.ts'
import {publicConfig} from '../../apps/web/public-config.ts'
import {pathToFileURL} from 'node:url'

const marker = ['EC','SYNTHETIC','VALUE'].join('_')
const backend='apps/server/.env.example', web='apps/web/.env.example'
const defaults=()=>config({}, {})
test('EC-T01 mock tanpa file',()=>{
  assert.deepEqual(defaults(),{server:3000,web:5173,environment:'development',provider:'mock',level:'info'})
})
for(const [name,key,value] of [
 ['EC-T06','SERVER_PORT','3e3'],['pecahan','SERVER_PORT','2.5'],['nol','WEB_PORT','0'],
 ['EC-T07','SERVER_PORT','65536'],['EC-T08','WEB_PORT','3000'],['EC-T09','ENV','production'],
 ['EC-T10','PROVIDER_MODE','live'],['EC-T11','SERVER_PORT',''],['EC-T12','LOG_LEVEL','trace'],
 ['EC-T14','SEVER_PORT',marker]
]) test(name+' ditolak',()=>assert.throws(()=>config({['GOTALK_'+key]:value},{}),e=>e.message.includes('Konfigurasi')&&!e.message.includes(marker)))
test('batas, OS dan prioritas proses',()=>{
 const x=config({HOME:'x',GOTALK_SERVER_PORT:'65535',GOTALK_WEB_PORT:'1',OPENAI_API_KEY:marker},{GOTALK_SERVER_PORT:'4200'})
 assert.deepEqual([x.server,x.web,x.provider],[65535,1,'mock'])
 assert.equal(config({PATH:'unrelated'},{}).server,3000)
})
test('isolasi Git, contoh, sumber Vite dan sensor keluaran',t=>{
 const cwd=mkdtempSync(join(tmpdir(),'gotalk-ec-'))
 t.after(()=>rmSync(cwd,{recursive:true,force:true}))
 const git=(...args)=>execFileSync('git',args,{cwd})
 const put=(file,data)=>{const dest=join(cwd,file);mkdirSync(dirname(dest),{recursive:true});writeFileSync(dest,data)}
 const source=f=>readFileSync(new URL('../../'+f,import.meta.url),'utf8')
 const validator='scripts/validate-environment.mjs'
 const paths=[validator,backend,web,'.gitignore','apps/server/src/config.ts','apps/server/src/ports.ts','apps/web/public-config.ts','scripts/check-dev.mjs']
 git('init','-q')
 for(const path of paths)put(path,source(path))
 git('add','--',...paths)
 const run=(status,reason,...args)=>{
   const before=readFileSync(join(cwd,'.git/index'))
   const z=spawnSync(process.execPath,[validator,...args],{cwd,encoding:'utf8'})
   assert.equal(z.status,status,reason)
   assert.equal((z.stdout+z.stderr).includes(marker),false)
   assert.ok((z.stdout+z.stderr).includes(reason),reason)
   assert.deepEqual(readFileSync(join(cwd,'.git/index')),before)
 }
 run(0,'PASS')
 for(const [extra,reason] of [['GOTALK_ENV=test','duplicate'],['VITE_TOKEN='+marker,'public-key']]){
   put(backend,source(backend)+'\n'+extra)
   run(1,reason)
 }
 put(backend,source(backend).replace('3000','70000'))
 run(1,'example-value')
 put(backend,source(backend))
 put(web,source(web).replace('3000','4000'))
 run(1,'proxy-mismatch')
 put(web,source(web))
 const risk='docs/with space.md',fake='API_KEY='+marker
 put(risk,fake)
 run(0,'PASS')
 run(1,'credential-pattern','--include-untracked')
 git('add','--',risk)
 put(risk,'safe')
 run(1,'credential-pattern','--staged')
 run(0,'PASS')
 git('add','--',risk)
 put(risk,fake)
 run(0,'PASS','--staged')
 run(1,'credential-pattern')
 put(risk,'safe')
 put('private/file.txt',fake)
 run(0,'PASS','--include-untracked')
 git('add','-f','--','private/file.txt')
 run(1,'private-path','--staged')
 git('rm','--cached','--','private/file.txt')
 put('.gitignore',source('.gitignore')+'\n!.env.local\n')
 run(1,'effective-ignore')
 run(0,'PASS','--staged')
 put('.gitignore',source('.gitignore'))
 run(2,'Pemeriksaan','--bad')
 const ignored=['.env','apps/web/.env.local','.env.production','.env.example','test.pem','test.key','demo.db','demo.sqlite3-wal','voice.wav','video.mp4','candidate-data/cv.pdf','reports/raw.txt','trace.har','service-account.json','logs/test.log','private/file.txt']
 for(const path of [...ignored,backend,web,'docs/Document-Registry.json','docs/official.md','safe.pdf','notes.txt']){
   const z=spawnSync('git',['check-ignore','--no-index','-q','--',path],{cwd})
   assert.equal(z.status,ignored.includes(path)?0:1,path)
 }
 const webRoot=pathToFileURL(join(cwd,'apps/web')+'/')
 put('apps/server/.env.local','GOTALK_SERVER_PORT=4700')
 put('apps/web/.env.local','GOTALK_WEB_PORT=5300\nGOTALK_SERVER_PORT=4800')
 const system=Object.fromEntries(Object.entries(process.env).filter(([k])=>!/^(gotalk|vite)_/i.test(k)))
 const pre=(values)=>spawnSync(process.execPath,['scripts/check-dev.mjs'],{cwd,env:{...system,...values}}).status
 assert.equal(pre({}),1)
 assert.equal(pre({GOTALK_SERVER_PORT:'4700'}),0)
 assert.equal(publicConfig('development',{},webRoot).web,5300)
 const probe=spawnSync(process.execPath,['--input-type=module','-e',"import {config} from './apps/server/src/config.ts';process.exitCode=config().server===4700?0:1"],{cwd,env:system})
 assert.equal(probe.status,0)
 assert.throws(()=>publicConfig('development',{VITE_API_KEY:marker},webRoot))
 for(const file of ['.env','.env.local','.env.production','.env.production.local']){
   put('apps/web/'+file,'VITE_SECRET='+marker)
   assert.throws(()=>publicConfig('production',{},webRoot))
   rmSync(join(cwd,'apps/web',file))
 }
 const outside=mkdtempSync(join(tmpdir(),'gotalk-out-'))
 t.after(()=>rmSync(outside,{recursive:true,force:true}))
 writeFileSync(join(outside,'safe.md'),fake)
 symlinkSync(outside,join(cwd,'link'),process.platform==='win32'?'junction':'dir')
 git('update-index','--add','--cacheinfo','100644',git('rev-parse',':'+risk).toString().trim(),'link/safe.md')
 run(1,'unsafe-or-missing')
})

function isolation(t) {
  const dir=mkdtempSync(join(tmpdir(),'gotalk ignore '))
  t.after(()=>rmSync(dir,{recursive:true,force:true,maxRetries:3}))
  const env=Object.fromEntries(Object.entries(process.env).filter(([k])=>!/^(GIT_|HOME$|XDG_CONFIG_HOME$)/i.test(k)))
  Object.assign(env,{GIT_CONFIG_GLOBAL:'/dev/null',GIT_CONFIG_NOSYSTEM:'1',HOME:dir,GIT_OPTIONAL_LOCKS:'0'})
  const git=(...args)=>execFileSync('git',args,{cwd:dir,env,stdio:'pipe'})
  const write=(path,text)=>{
    mkdirSync(dirname(join(dir,path)),{recursive:true})
    writeFileSync(join(dir,path),text)
  }
  const script='scripts/validate-environment.mjs'
  const paths=[script,backend,web,'.gitignore']
  git('init','-q','--template=')
  for(const path of paths)write(path,readFileSync(new URL('../../'+path,import.meta.url)))
  git('add','--',...paths)
  const original=readFileSync(join(dir,'.gitignore'),'utf8')
  const state=()=>[
    git('status','--porcelain=v1','-z','--untracked-files=all'),
    git('ls-files','--stage','-z'),readFileSync(join(dir,'.git/index')),
    ...readdirSync(dir,{recursive:true}).filter(f=>f.split(/[\\/]/)[0]!=='.git').sort()
      .flatMap(f=>lstatSync(join(dir,f)).isFile()?[f,readFileSync(join(dir,f))]:[f])
  ]
  function audit(mode,status,reason,overrides={}){
    const before=state()
    const result=spawnSync(process.execPath,[script,...(mode?[mode]:[])],{cwd:dir,env:{...env,...overrides},encoding:'utf8'})
    assert.equal(result.status,status)
    const text=result.stdout+result.stderr
    assert.ok(!text.includes(marker))
    assert.ok(text.includes(reason),reason)
    assert.deepEqual(state(),before)
  }
  return {dir,git,write,original,audit}
}

for (const app of ['web','server']) test('aturan bertingkat '+app,t=>{
  const {write,git,audit}=isolation(t)
  const file='apps/'+app+'/.gitignore'
  const target='apps/'+app+'/.env.local'
  git('check-ignore','--no-index',target)
  write(file,'!README.md\n!.env.local\n.env.local\n')
  git('add','--',file)
  for(const mode of ['','--staged'])audit(mode,0,'PASS')
  write(file,'!.env.local\n')
  git('add','--',file)
  assert.throws(()=>git('check-ignore','--no-index',target),{status:1})
  for(const mode of ['','--staged'])audit(mode,1,'effective-ignore '+target)
  write(file,'!README.md\n')
  audit('',0,'PASS')
  audit('--staged',1,'effective-ignore '+target)
})

for(const unsafe of ['index','working'])test('sqlite3 hanya lemah di '+unsafe,t=>{
  const {write,git,audit,original}=isolation(t)
  const target='sample.sqlite3'
  git('check-ignore','--no-index',target)
  write('.gitignore',original.replace(/^\*\.sqlite3\r?$/m,''))
  assert.throws(()=>git('check-ignore','--no-index',target),{status:1})
  if(unsafe==='index'){
    git('add','--','.gitignore')
    write('.gitignore',original)
  }
  audit(unsafe==='index'?'':'--staged',0,'PASS')
  audit(unsafe==='index'?'--staged':'',1,'effective-ignore '+target)
})

test('aturan baru, spasi dan isolasi exclude pengguna',t=>{
  const {write,audit,git,dir}=isolation(t)
  write('folder kerja/.gitignore','!.env.production\n')
  audit('',0,'PASS')
  audit('--include-untracked',1,'effective-ignore folder kerja/.env.production')
  write('.git/info/exclude','*.md\n*.sqlite3\n')
  write('global.cfg','[core]\n excludesFile = missing\n')
  audit('',0,'PASS',{GIT_DIR:join(dir,'missing'),GIT_INDEX_FILE:join(dir,'missing'),
    GIT_CONFIG_GLOBAL:join(dir,'global.cfg'),GIT_CONFIG_COUNT:'1',GIT_CONFIG_KEY_0:'core.excludesfile',GIT_CONFIG_VALUE_0:join(dir,'.git/info/exclude')})
  git('add','--','folder kerja/.gitignore')
  audit('--staged',1,'effective-ignore folder kerja/.env.production')
})

test('database, sidecar, cloud, data kandidat dan dokumen publik',t=>{
  const {write,git,audit,original}=isolation(t)
  const db=['db','sqlite','sqlite3'].flatMap(ext=>['','-wal','-shm','-journal'].map(s=>'sample.'+ext+s))
  const privateFiles=[...db,'.aws/credentials','candidate-data/cv.pdf','transcripts/interview.txt']
  for(const path of privateFiles)git('check-ignore','--no-index',path)
  for(const path of [backend,web,'public.pdf','notes.txt','docs/Document-Registry.json','README.md'])
    assert.throws(()=>git('check-ignore','--no-index',path),{status:1})
  for(const rule of ['!*.db-wal','!*.sqlite-shm','!*.sqlite3-journal','!.aws/','!candidate-data/','*.pdf','*.json','*.txt','*.md']){
    write('.gitignore',original+'\n'+rule+'\n')
    audit('',1,'effective-ignore')
  }
})

test('indeks konflik ditolak tanpa mutasi dan tanpa nilai',t=>{
  const {git,dir,audit,write}=isolation(t)
  write('reports/private.txt',marker)
  const blob=git('rev-parse',':.gitignore').toString().trim()
  execFileSync('git',['update-index','--index-info'],{cwd:dir,input:'100644 '+blob+' 2\tunmerged.txt\n'})
  audit('--staged',2,'Pemeriksaan gagal')
})

import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync, existsSync, realpathSync, symlinkSync, unlinkSync } from 'node:fs'
import { join, dirname, resolve, sep } from 'node:path'
import { spawnSync } from 'node:child_process'
import { release } from 'node:os'
import { parseEnv } from 'node:util'
import { DatabaseSync } from 'node:sqlite'
import { pnpmVersion } from './runtime.mjs'

const types=JSON.parse(readFileSync('node_modules/@types/node/package.json','utf8')).version
for(const [name,api,file] of [['parseEnv',parseEnv,'util'],['DatabaseSync',DatabaseSync,'sqlite']]){
  const declared=readFileSync('node_modules/@types/node/'+file+'.d.ts','utf8').includes(name)
  console.log('FU-09',name,'runtime',typeof api,'@types/node',types,'declared',declared)
  if(typeof api!=='function'||!declared)throw Error('API runtime atau deklarasi tidak ditemukan')
}
const root=process.cwd()
const parent=process.env.RUNNER_TEMP || dirname(root)
const temp=mkdtempSync(join(parent,'ct-'))
const result=[]
try {
  const vitest=resolve('node_modules/vitest/vitest.mjs')
  const version=JSON.parse(readFileSync('node_modules/vitest/package.json','utf8')).version
  const pnpm=pnpmVersion()
  if (/\s/.test(temp) || temp.length>94) throw Error('Induk fixture harus pendek tanpa spasi')
  for (const long of [false,true]) for(const space of [false,true]) {
    let cwd=join(temp,space?'a b':'abc')
    if(long)cwd=join(cwd,'long','x'.repeat(170-cwd.length-6))
    mkdirSync(cwd,{recursive:true})
    const file=join(cwd,'health.test.ts')
    const modules=join(cwd,'node_modules')
    mkdirSync(modules)
    const link=join(modules,'zod')
    symlinkSync(realpathSync('packages/contracts/node_modules/zod'),link,process.platform==='win32'?'junction':'dir')
    try {
      writeFileSync(join(cwd,'package.json'),'{"private":true,"type":"module"}')
      const contract=readFileSync('packages/contracts/src/index.ts','utf8')
      for (const [name,eol] of [['lf','\n'],['crlf','\r\n']])
        writeFileSync(join(cwd,name+'.ts'),contract.replace(/\r?\n/g,eol))
      writeFileSync(file,[
        'import { realpathSync } from "node:fs"',
        'import { fileURLToPath } from "node:url"',
        'import { join, sep, posix, win32 } from "node:path"',
        'import * as lf from "./lf.ts"',
        'import * as crlf from "./crlf.ts"',
        'it("cwd and native separators",()=>{',
        'expect(realpathSync(process.cwd())).toBe(realpathSync(process.env.FIXTURE_ROOT))',
        'expect(realpathSync(fileURLToPath(import.meta.url))).toBe(realpathSync(join(process.cwd(),"health.test.ts")))',
        'expect(join("apps","web")).toBe("apps"+sep+"web")',
        'expect(win32.basename(win32.join("apps","web"))).toBe(posix.basename("apps/web"))})',
        'for(const [label,api] of Object.entries({lf,crlf})) it(label,()=>{',
        'expect(api.Health.parse({version:1,status:"ok",mode:"mock"}).status).toBe("ok")',
        'expect(api.Health.safeParse({version:1,status:"ok",mode:"real"}).success).toBe(false)})'
      ].join('\n'))
      const proc=spawnSync(process.execPath,[vitest,'run','--globals','--reporter=json','--outputFile=result.json','health.test.ts'],
        {cwd,env:{...process.env,FIXTURE_ROOT:cwd},encoding:'utf8',timeout:90000})
      const report=join(cwd,'result.json')
      const stats=existsSync(report)?JSON.parse(readFileSync(report,'utf8')):{}
      const ok=proc.status===0 && stats.numPassedTests===3 && stats.numTotalTests===3
      result.push({os:process.platform,release:release(),shell:'Node spawn',node:process.versions.node,pnpm,vitest:version,
        category:(long?'long':'short')+(space?'-space':'-plain'),length:cwd.length,fileLength:file.length,sep,
        passed:stats.numPassedTests??0,exit:proc.status,ok})
      if(!ok)process.exitCode=1
    } finally {unlinkSync(link)}
  }
} finally {
  rmSync(temp,{recursive:true,force:true,maxRetries:3})
  for(const row of result)console.log('FU-14',JSON.stringify(row))
  console.log('Cleanup',!existsSync(temp))
}

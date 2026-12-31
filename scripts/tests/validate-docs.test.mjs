import test from 'node:test'
import assert from 'node:assert/strict'
import {execFileSync,spawnSync} from 'node:child_process'
import {mkdtempSync,mkdirSync,writeFileSync,readFileSync,rmSync,copyFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'

const cases=[
 ['valid'],['invalid-json'],['duplicate-id',{id:'index'}],['duplicate-path',{path:'docs/INDEX.md'}],
 ['missing-file',{path:'docs/unknown.md'}],['unregistered'],['broken','[x](absent.md)'],
 ['relative','[ok](A%20B.md)'],['anchor','[x](#unknown)'],['cross','[x](A%20B.md#hello-world)'],
 ['case','[x](a%20b.md)'],['relatedDocuments',{relatedDocuments:['none']}],
 ['validationReferences',{validationReferences:['index']}],['status',{documentStatus:'Released'}],
 ['version',{version:'v0'}],['date',{lastReviewed:'2025-02-29'}],['supersedes',{supersedes:['unknown']}],
 ['cycle',{supersedes:['index'],supersededBy:['index']}],['private','[x](../reports/file.md)'],
 ['directory','[x](../docs/)'],['fence','```js\n[x](missing)\n```'],['inline','`[x](missing)`'],
 ['url','[x](https://example.org/#ok)'],['spaces','[x](<A B.md>)'],['escape','[x](../../x)'],
 ['json'],['exit'],['strict'],['orphan'],['unchanged'],['absolute','[x](C:/Users/example)'],
 ['metadata',{title:null}],['encoding','[x](%ZZ)'],['schema'],['approval',{documentStatus:'Approved'}]
]
const additional = [
  ['DI-AT01'], ['DI-AT02','index-mismatch'], ['DI-AT03','registry-start-missing'],
  ['DI-AT04','registry-end-missing'], ['DI-AT05','registry-marker-duplicate'],
  ['DI-AT06','registry-marker-order'], ['DI-AT07','registry-table-empty'],
  ['DI-AT08','unregistered'], ['DI-AT09'], ['DI-AT10'],
  ['examples'], ['credential-policy'], ['duplicate-row','registry-row-duplicate'], ['bad-header','registry-table-invalid'],
  ['missing-row','index-mismatch'], ['untracked-default']
]
cases.push(...additional.map(([name]) => [name]))
const ok=new Set('valid relative cross directory fence inline url spaces json exit unchanged'.split(' '))
for (const [name,error] of additional) if (!error) ok.add(name)
for(const [name,change] of cases)test(name,t=>{
  const cwd=mkdtempSync(join(tmpdir(),'gotalk-doc-'))
  t.after(()=>rmSync(cwd,{force:true,recursive:true}))
  const git=(...a)=>execFileSync('git',a,{cwd})
  git('init','-q')
  mkdirSync(join(cwd,'docs'));mkdirSync(join(cwd,'scripts'))
  const script=join(cwd,'scripts','validate-docs.mjs')
  copyFileSync(new URL('../validate-docs.mjs',import.meta.url),script)
  const entry=(id,path)=>({id,path,title:id,phase:'P04',category:'Test',documentStatus:'Unverified',
    sourceStatus:null,owner:null,version:null,lastReviewed:null,implementationStatus:null,validationStatus:null,
    approvalReferences:[],relatedDocuments:[],supersedes:[],supersededBy:[],validationReferences:[]})
  const documents=[entry('index','docs/INDEX.md'),entry('reg','docs/Document-Registry.json'),entry('a','docs/A B.md')]
  if(typeof change==='object')Object.assign(documents[2],change)
  if(name==='unregistered')documents.pop()
  const extra = additional.find(([id]) => name === id)
  const begin = '<!-- GOTALK:REGISTRY:START -->', end = '<!-- GOTALK:REGISTRY:END -->'
  const header = '| ID | Dokumen | Status dokumen |\n|---|---|---|'
  const rows = ['| index | [index](INDEX.md) | Unverified |',
    '| reg | [reg](Document-Registry.json) | Unverified |',
    '| a | [a](A%20B.md) | Unverified |']
  if (['orphan','missing-row','unregistered'].includes(name)) rows.pop()
  if (name === 'DI-AT10') {
    documents.push(entry('new','docs/new.md'))
    rows.push('| new | [new](new.md) | Unverified |')
  }
  if (name === 'duplicate-row') rows.push(rows[0])
  if (name === 'DI-AT07') rows.length = 0
  let table = [begin,'',header,...rows,'',end].join('\n')
  if (name === 'DI-AT02') table = table.replace('[reg]', '[wrong]')
  if (name === 'DI-AT03') table = table.replace(begin,'')
  if (name === 'DI-AT04') table = table.replace(end,'')
  if (name === 'DI-AT05') table += '\n'+end
  if (name === 'DI-AT06') table = end+'\n'+header+'\n'+begin
  if (name === 'bad-header') table = table.replace('Dokumen','Unknown')
  if (name === 'examples') table = '~~~\n'+begin+'\n~~~\n\x60'+end+'\x60\n'+table.replaceAll('| ','|  ').replaceAll('\n','\r\n')
  const source={
    'docs/INDEX.md':(name==='strict'?'':'[r](Document-Registry.json)\n')+
      (name==='orphan'?'':'[a](A%20B.md)\n')+(typeof change==='string'?change:'')+'\n\n## Daftar Dokumen\n\n'+table,
    'docs/A B.md':'# Hello World\n'+(name==='strict'?'[r](Document-Registry.json)':''),
    'docs/Document-Registry.json':name==='invalid-json'?'{':JSON.stringify({schemaVersion:name==='schema'?'2':'1.0.0',documents})
  }
  if (name === 'DI-AT09') source['.gitignore'] = '/reports/\n'
  if(name==='credential-policy'){
    mkdirSync(join(cwd,'docs','engineering'))
    const path='engineering/Credential-Management.md'
    documents[2].path='docs/'+path
    source['docs/Document-Registry.json']=JSON.stringify({schemaVersion:'1.0.0',documents})
    source['docs/INDEX.md']=source['docs/INDEX.md'].replaceAll('A%20B.md',path)
    source['docs/'+path]=source['docs/A B.md']
    delete source['docs/A B.md']
  }
  for(const [p,s] of Object.entries(source))writeFileSync(join(cwd,p),s)
  git('add','--',...Object.keys(source))
  const before = readFileSync(join(cwd,'.git','index'))
  if (['DI-AT08','DI-AT10','untracked-default'].includes(name)) source['docs/new.md'] = '[a](A%20B.md)'
  if (name === 'DI-AT09') {
    mkdirSync(join(cwd,'reports'))
    source['reports/private.md'] = '[bad](missing.md)'
    source['docs/ignored.md'] = '[bad](missing.md)'
    writeFileSync(join(cwd,'.git','info','exclude'),'docs/ignored.md\n')
  }
  for (const [file,content] of Object.entries(source)) writeFileSync(join(cwd,file),content)
  const run=(...flags)=>spawnSync(process.execPath,[script,'--json',...flags],{cwd,encoding:'utf8'})
  const r=run(...(extra && name!=='untracked-default'?['--strict','--include-untracked']:name==='strict'?['--strict']:[]))
  const data=JSON.parse(r.stdout)
  assert.equal(r.status,ok.has(name)?0:1,r.stdout)
  if(name==='strict'){assert.equal(run().status,0);assert.equal(data.warnings[0].code,'index-gap')}
  else if(!ok.has(name))assert(data.errors.some(e=>e.code===(extra?.[1]??name)),r.stdout)
  if (extra) {
    assert.equal(data.status,ok.has(name)?'PASS':'FAIL')
    assert.equal(data.untrackedDocuments,['DI-AT08','DI-AT10'].includes(name)?1:0)
    if (ok.has(name)) assert.equal(data.checks.registryConsistency,true)
  }
  if(name==='credential-policy'){
    const index=join(cwd,'docs/INDEX.md')
    writeFileSync(index,source['docs/INDEX.md']+'\n\n[privat](engineering/credentials.json)')
    const negative=run()
    assert.equal(negative.status,1)
    assert(JSON.parse(negative.stdout).errors.some(e=>e.code==='private'))
    writeFileSync(index,source['docs/INDEX.md'])
  }
  assert.deepEqual(readFileSync(join(cwd,'.git','index')),before)
  if(name==='exit')assert.equal(run('--bad').status,2)
  if(name==='json')assert.equal(data.status,'PASS')
  for(const [p,s] of Object.entries(source))assert.equal(readFileSync(join(cwd,p),'utf8'),s)
})

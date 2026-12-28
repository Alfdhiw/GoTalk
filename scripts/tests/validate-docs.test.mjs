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
const ok=new Set('valid relative cross directory fence inline url spaces json exit unchanged'.split(' '))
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
  const source={
    'docs/INDEX.md':(name==='strict'?'':'[r](Document-Registry.json)\n')+
      (name==='orphan'?'':'[a](A%20B.md)\n')+(typeof change==='string'?change:''),
    'docs/A B.md':'# Hello World\n'+(name==='strict'?'[r](Document-Registry.json)':''),
    'docs/Document-Registry.json':name==='invalid-json'?'{':JSON.stringify({schemaVersion:name==='schema'?'2':'1.0.0',documents})
  }
  for(const [p,s] of Object.entries(source))writeFileSync(join(cwd,p),s)
  git('add','--',...Object.keys(source))
  const run=(...flags)=>spawnSync(process.execPath,[script,'--json',...flags],{cwd,encoding:'utf8'})
  const r=run(...(name==='strict'?['--strict']:[]))
  const data=JSON.parse(r.stdout)
  assert.equal(r.status,ok.has(name)?0:1,r.stdout)
  if(name==='strict'){assert.equal(run().status,0);assert.equal(data.warnings[0].code,'index-gap')}
  else if(!ok.has(name))assert(data.errors.some(e=>e.code===name),r.stdout)
  if(name==='exit')assert.equal(run('--bad').status,2)
  if(name==='json')assert.equal(data.status,'PASS')
  for(const [p,s] of Object.entries(source))assert.equal(readFileSync(join(cwd,p),'utf8'),s)
})

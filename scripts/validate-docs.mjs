import {execFileSync} from 'node:child_process'
import {lstatSync, readFileSync} from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'

const root=fileURLToPath(new URL('../',import.meta.url))
const args=process.argv.slice(2)
const index='docs/INDEX.md', registry='docs/Document-Registry.json'
const result={schemaVersion:'1.0.0',totalDocuments:0,registeredDocuments:0,
  unregisteredDocuments:[],excludedDocuments:0,totalLinks:0,errors:[],warnings:[],checks:{}}
function issue(code,file=registry,warn=false){
  result[warn?'warnings':'errors'].push({code,file})
}
const blocked=/(^|\/)(reports|\.git|node_modules|\.venv|dist|test-results|playwright-report|backups?|\.env[^/]*|credentials?[^/]*|secrets?[^/]*)(\/|$)|\.(bak|tmp|pem|key|old)$|~$/i
function safe(p){
  if(blocked.test(p)||/[\\:\0]/.test(p))return false
  let dir=root
  for(const part of p.split('/')){
    if(!part||/[. ]$/.test(part))return false
    dir=path.join(dir,part)
    if(lstatSync(dir,{throwIfNoEntry:false})?.isSymbolicLink())return false
  }
  return lstatSync(dir,{throwIfNoEntry:false})?.isFile()
}
const read=p=>readFileSync(path.join(root,p),'utf8')
const statuses=['Draft','In Review','Proposed','Approved','On Hold','Superseded','Archived','Unverified']
const refs=['approvalReferences','relatedDocuments','validationReferences','supersedes','supersededBy']
const text=x=>typeof x==='string'&&x.trim().length>0
function metadata(rows,files){
  const ids=new Map(),paths=new Set(),edges=new Map()
  for(const d of rows){
    if(!d||!['id','path','title','category','phase','documentStatus'].every(k=>text(d[k]))||
        !refs.every(k=>Array.isArray(d[k])&&d[k].every(text))||
        !['owner','implementationStatus','validationStatus','sourceStatus','version','lastReviewed'].every(k=>d[k]===null||text(d[k]))){
      issue('metadata');continue
    }
    const p=files.has(d.path)?d.path:registry
    if(ids.has(d.id))issue('duplicate-id',p)
    if(paths.has(d.path.toLowerCase()))issue('duplicate-path',p)
    ids.set(d.id,d);paths.add(d.path.toLowerCase());edges.set(d.id,new Set())
    if(!files.has(d.path)||!safe(d.path))issue('missing-file',p)
    if(!statuses.includes(d.documentStatus))issue('status',p)
    if(d.documentStatus==='Approved'&&!d.approvalReferences.length&&!['Approved','Disetujui'].includes(d.sourceStatus))issue('approval',p)
    if(d.version!==null&&!/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/.test(d.version))issue('version',p)
    if(d.lastReviewed!==null&&(!/^\d{4}-\d\d-\d\d$/.test(d.lastReviewed)||
       !Number.isFinite(Date.parse(d.lastReviewed))||new Date(d.lastReviewed).toISOString().slice(0,10)!==d.lastReviewed))issue('date',p)
  }
  for(const [id,d] of ids)for(const k of refs)for(const ref of d[k]){
    const target=ids.get(ref)
    if(!target||(k==='validationReferences'&&!target.path.startsWith('docs/validation/'))){issue(k);continue}
    if(k==='supersedes')edges.get(ref).add(id)
    if(k==='supersededBy')edges.get(id).add(ref)
  }
  const seen=new Set(),stack=new Set()
  function visit(id){
    if(stack.has(id))return issue('cycle')
    if(seen.has(id))return
    seen.add(id);stack.add(id)
    for(const next of edges.get(id))visit(next)
    stack.delete(id)
  }
  for(const id of ids.keys())visit(id)
  const declared=new Set([...ids.values()].map(d=>d.path))
  for(const p of files)if(!declared.has(p)){
    result.unregisteredDocuments.push(p);issue('unregistered',p)
  }
  result.registeredDocuments=rows.length
  return ids
}

// Subset of Markdown used here. No embedded content is executed.
function parse(source){
  let fence=''
  const anchors=new Set(),links=[],definitions=new Map()
  for(let line of source.split(/\r?\n/)){
    const marker=line.match(/^\s*(`{3,}|~{3,})/)?.[1]
    if(fence){
      if(marker?.startsWith(fence)&&line.trim()===marker)fence=''
      continue
    }
    if(marker){fence=marker;continue}
    const heading=line.match(/^ {0,3}#{1,6}\s+(.+)/)?.[1]
    if(heading){
      const slug=heading.replace(/\[([^\]]+)\]\([^)]*\)/g,'$1').replace(/<[^>]*>/g,'').trim().toLowerCase()
        .replace(/[^\p{L}\p{M}\p{N}_ -]/gu,'').replace(/ /g,'-')
      let name=slug,n=0
      while(anchors.has(name))name=slug+'-'+ ++n
      anchors.add(name)
    }
    line=line.replace(/(`+).*?\1/g,'')
    for(const m of line.matchAll(/<(?:a|span|h[1-6])\b[^>]*\b(?:id|name)=["']([^"']+)["']/gi))anchors.add(m[1])
    const def=line.match(/^\s*\[([^\]]+)\]:\s*(?:<([^>]+)>|(\S+))/)
    if(def){definitions.set(def[1].toLowerCase(),def[2]||def[3]);continue}
    for(const m of line.matchAll(/\[[^\]]*\]\(\s*(?:<([^>]+)>|((?:[^()]|\([^()]*\))*))\)/g))
      links.push(m[1]??m[2].trim().replace(/\s+["'].*["']$/,''))
    for(const m of line.matchAll(/\[([^\]]+)\]\[([^\]]*)\]/g))links.push({key:(m[2]||m[1]).toLowerCase()})
    for(const m of line.matchAll(/<(?:a|img)\b[^>]*\b(?:href|src)=["']([^"']+)["']/gi))links.push(m[1])
  }
  return {anchors,links:links.map(l=>typeof l==='string'?l:definitions.get(l.key))}
}
function audit(){
  const all=new Set(execFileSync('git',['ls-files','-z'],{cwd:root,encoding:'utf8'}).split('\0').filter(Boolean))
  const files=new Set([...all].filter(p=>!blocked.test(p)&&(/^[^/]+\.md$/i.test(p)||p.startsWith('docs/'))))
  result.totalDocuments=files.size
  result.excludedDocuments=all.size-files.size
  if(!files.has(registry)||!safe(registry))throw Error()
  let data
  try{data=JSON.parse(read(registry))}catch{issue('invalid-json');return}
  if(data?.schemaVersion!=='1.0.0'||!Array.isArray(data.documents)){issue('schema');return}
  const ids=metadata(data.documents,files)
  const parsed=new Map(),dirs=new Set(['.']),graph=new Map()
  for(const p of all)for(let d=path.posix.dirname(p);d!=='.';d=path.posix.dirname(d))dirs.add(d)
  for(const p of files){
    if(!safe(p)){issue('unsafe-or-missing',p);continue}
    if(/\.md$/i.test(p))parsed.set(p,parse(read(p)))
  }
  const names=new Set([...all,...dirs].map(p=>p.toLowerCase()))
  for(const [p,doc] of parsed){
    const targets=new Set()
    graph.set(p,targets)
    for(const href of doc.links){
      result.totalLinks++
      if(!href){issue('empty-link',p);continue}
      if(/^(https?:|mailto:|tel:)/i.test(href))continue
      try{
        const [raw,hash]=href.split('#')
        const local=decodeURIComponent(raw.split('?')[0])
        if(/^(\/|[a-z]+:)|\\|\0/i.test(local)){issue('absolute',p);continue}
        const dest=local?path.posix.join(path.posix.dirname(p),local).replace(/\/$/,'')||'.':p
        if(dest==='..'||dest.startsWith('../')){issue('escape',p);continue}
        if(blocked.test(dest)){issue('private',p);continue}
        if(!all.has(dest)&&!dirs.has(dest)){issue(names.has(dest.toLowerCase())?'case':'broken',p);continue}
        if(all.has(dest)&&!safe(dest)){issue('unsafe-target',p);continue}
        targets.add(dest)
        const page=dirs.has(dest)?path.posix.join(dest,'README.md'):dest
        if(hash&&!parsed.get(page)?.anchors.has(decodeURIComponent(hash)))issue('anchor',p)
      }catch{issue('encoding',p)}
    }
  }
  const navigation=readFileSync(path.join(root,index),'utf8').split(/^## Navigasi\s*$/m)[1]
  if(navigation!==undefined){
    const rows=navigation.split(/\r?\n/).filter(row=>/^\| [^|]+ \| \[/.test(row))
    const expected=new Set([...ids.values()].map(d=>'| '+d.id+' | ['+d.title+']('+path.posix.relative('docs',d.path)+') | '+d.documentStatus+' |'))
    if(rows.length!==expected.size||rows.some(row=>!expected.delete(row)))issue('index-mismatch',index)
  }
  const reached=new Set([index])
  for(const p of reached)for(const t of graph.get(p)||[])reached.add(t)
  for(const p of files)if(!reached.has(p))issue('orphan',p)
  if(!parsed.has(index))issue('index',index)
  for(const d of ids.values())if(d.path!==index&&!graph.get(index)?.has(d.path))issue('index-gap',index,true)
  result.checks={metadata:true,links:true,reachability:true,anchors:true}
}
let code=0
if(args.includes('--help'))console.log('node scripts/validate-docs.mjs [--json] [--strict] | Git inventory, registry, links and anchors. Strict rejects indirect index entries. Exit 0 OK, 1 violations, 2 input/runtime.')
else{
  try{
    if(args.some(x=>!['--strict','--json'].includes(x)))throw Error()
    audit()
    if(result.errors.length||args.includes('--strict')&&result.warnings.length)code=1
  }catch{issue('input-or-execution');code=2}
  result.status=['PASS','FAIL','ERROR'][code]
  if(args.includes('--json'))console.log(JSON.stringify(result,null,2))
  else{
    console.log(result.status,result.registeredDocuments,'registered,',result.totalLinks,'links')
    for(const kind of ['errors','warnings'])for(const x of result[kind])console.log(kind,x.code,x.file)
  }
  process.exitCode=code
}

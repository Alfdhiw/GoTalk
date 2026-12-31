import { execFileSync, spawnSync } from 'node:child_process'
import { lstatSync, readFileSync, mkdirSync, mkdtempSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../',import.meta.url))
const args = process.argv.slice(2)
const staged = args.includes('--staged')
const git = (...a) => execFileSync('git', a, {cwd:root, env:{...isolated,HOME:root,XDG_CONFIG_HOME:root}, stdio:['ignore','pipe','pipe'],maxBuffer:64*1024*1024})
const list = (...a) => git('ls-files','-z',...a).toString().split('\0').filter(Boolean)
const server = 'apps/server/.env.example'
const web = 'apps/web/.env.example'
const examples = new Set([server,web])
const privatePath = /(^|\/)(?:\.env[^/]*|[^/]+\.env(?:\..*)?|\.aws|\.ssh|\.azure|\.gcloud|\.private|private|candidate-data|interview-data|transcripts|cvs|debug-network|reports|logs|\.codex|playwright-report|test-results|id_rsa[^/]*|id_ed25519[^/]*|(?:credentials|secrets)\..*|[^/]*(?:service[-_]?account|credentials)[^/]*\.json)(\/|$)|\.(?:key|pem|p12|pfx|keystore|jks|crt|cer|der|ppk|db|sqlite3?|wav|webm|pcm|mp3|mp4|mov|aac|ogg|flac|avi|opus|mkv|m4a|har|pcap\w*|log)(?:[-.].*)?$/i
// Jalankan Git hanya dengan konfigurasi repositori yang diperiksa.
const isolated = Object.fromEntries(Object.entries(process.env).filter(([key]) =>
  /^(path|systemroot|windir|temp|tmp|pathext|comspec)$/i.test(key)))
isolated.GIT_CONFIG_NOSYSTEM = '1'
isolated.GIT_CONFIG_GLOBAL = '/dev/null'
isolated.GIT_OPTIONAL_LOCKS = '0'
const db = ['db','sqlite','sqlite3'].flatMap(ext =>
  ['','-wal','-shm','-journal'].map(suffix=>'sample.'+ext+suffix))
const privateSamples = [
  '.env','.env.local','.env.production','.env.development','.env.test','.env.production.local',
  '.env.example','.envrc','local.env','local.env.private','credentials.json','secrets.json',
  '.aws/credentials','.ssh/config','.azure/config','.gcloud/config','service-account.json',
  'service_account.json','serviceaccount.json','cloud-credentials.json','id_rsa','id_ed25519',
  ...db,'candidate-data/cv.pdf','transcripts/interview.txt','cvs/candidate.pdf',
  'interview-data/session.json','private/file.txt','.private/file.txt','debug-network/data.json',
  'logs/raw.txt','debug.log.1','test-results/output.txt','playwright-report/index.html',
  ...'key pem p12 pfx jks keystore crt cer der ppk wav webm pcm mp3 mp4 m4a ogg flac aac mov avi mkv opus har pcap log'.split(' ').map(ext=>'sample.'+ext)
]
const publicSamples = ['public.pdf','public.json','notes.txt','README.md']

function verifyIgnore(rules, documents) {
  const tmp = mkdtempSync(join(tmpdir(),'gotalk-ignore-'))
  try {
    const options = {cwd:tmp,env:{...isolated,HOME:tmp,XDG_CONFIG_HOME:tmp},maxBuffer:64*1024*1024}
    execFileSync('git',['init','-q','--template='],{...options,stdio:'pipe'})
    const folders = new Set(['','apps/','apps/web/','apps/server/','docs/'])
    for (const [path,bytes] of rules) {
      const dir = path.slice(0,-'.gitignore'.length)
      folders.add(dir)
      const file = join(tmp,path)
      mkdirSync(dirname(file),{recursive:true})
      writeFileSync(file,bytes,{flag:'wx'})
    }
    const probes = new Map([['reports/result.txt',true]])
    for (const dir of folders) {
      for (const file of privateSamples) probes.set(dir+file,true)
      for (const file of publicSamples) probes.set(dir+file,false)
    }
    for (const path of [...examples,...documents]) probes.set(path,false)
    const input = [...probes.keys()].join('\0')+'\0'
    const result = spawnSync('git',['check-ignore','--no-index','--stdin','-z'],{...options,input})
    if (result.error || ![0,1].includes(result.status) || result.stderr.length) throw Error()
    const ignored = new Set(result.stdout.toString().split('\0').filter(Boolean))
    for (const [path,expected] of probes)
      if (ignored.has(path)!==expected) report('effective-ignore',path)
  } finally {
    rmSync(tmp,{recursive:true,force:true,maxRetries:3})
  }
}
const signature = /-----BEGIN (?:[A-Z0-9]+ )*PRIVATE KEY-----|(?:sk-(?:proj-)?|gh[pousr]_|github_pat_|AKIA)[a-zA-Z0-9_-]{16,}|(?:api[_-]?key|secret|password|access[_-]?token|auth[_-]?token|client[_-]?secret|token)["']?\s*[:=]\s*["']?[a-z0-9+_.\/=-]{12,}|(?:postgres(?:ql)?|mysql|mongodb):\/\/[^/\s]+:[^/\s]+@/i
let failures = 0
function report(code,path) {
  failures++
  const safe = /^[a-zA-Z0-9_. /-]{1,160}$/.test(path) && !signature.test(path)
  console.error(code, safe ? path : '[path disamarkan]')
}
function example(path, text) {
  const keys = path === server ? ['GOTALK_ENV','GOTALK_SERVER_PORT','GOTALK_PROVIDER_MODE','GOTALK_LOG_LEVEL'] : ['GOTALK_WEB_PORT','GOTALK_SERVER_PORT']
  const values = Object.create(null)
  for (const line of text.split(/\r?\n/)) {
    if (!line.trim() || line.startsWith('#')) continue
    const match = /^([A-Z][A-Z0-9_]*)=([a-z0-9]+)$/.exec(line)
    if (!match || !keys.includes(match[1])) return report('example-key',path)
    if (match[1] in values) return report('duplicate',path)
    values[match[1]] = match[2]
  }
  try {
    if (!keys.every(k=>k in values)) throw Error()
    // Audit index tidak mengeksekusi modul aplikasi dari working tree.
    const backend=Number(values.GOTALK_SERVER_PORT)
    const client=Number(values.GOTALK_WEB_PORT??'5173')
    for (const key of keys.filter(k=>k.endsWith('_PORT'))) {
      if (!/^[0-9]+$/.test(values[key]) || Number(values[key])<1 || Number(values[key])>65535) throw Error()
    }
    if (backend===client) throw Error()
    if (path===server && (values.GOTALK_ENV!=='development' ||
        values.GOTALK_PROVIDER_MODE!=='mock' || values.GOTALK_LOG_LEVEL!=='info')) throw Error()
    return {server:backend}
  } catch { report('example-value',path) }
}
function audit() {
  const rules = new Map(), documents = []
  const entries = new Map()
  for (const row of list('--stage')) {
    const tab = row.indexOf('\t')
    const [mode,oid,stage] = row.slice(0,tab).split(' ')
    if (stage !== '0' || !/^[a-f0-9]{40,64}$/.test(oid)) throw Error()
    entries.set(row.slice(tab+1),{mode,oid})
  }
  if (args.includes('--include-untracked'))
    for (const path of list('--others','--exclude-standard')) entries.set(path,{})
  for (const path of [...examples,'.gitignore']) if (!entries.has(path)) report('missing',path)
  const samples = new Map()
  for (const [path,{mode,oid}] of entries) {
    if (path.includes('\\') || path.includes('\uFFFD') || path.split('/').some(s=>!s || s==='..' || s==='.' || /^\.git$/i.test(s) || s.includes(':'))) throw Error()
    if (!examples.has(path) && privatePath.test(path)) {
      report('private-path',path)
      continue
    }
    if (mode && !mode.startsWith('100')) { report('unsafe-type',path); continue }
    let bytes
    if (staged) bytes = git('cat-file','blob',oid)
    else {
      let file = root
      let stat
      for (const segment of path.split('/')) {
        file = join(file,segment)
        stat = lstatSync(file,{throwIfNoEntry:false})
        if (!stat || stat.isSymbolicLink()) break
      }
      if (!stat?.isFile()) { report('unsafe-or-missing',path); continue }
      bytes = readFileSync(file)
    }
    const text = bytes.toString('utf8')
    if (signature.test(text)) report('credential-pattern',path)
    if ((path.startsWith('apps/web/') || examples.has(path)) && /\bVITE_[a-z0-9_]+/i.test(text)) report('public-key',path)
    if (examples.has(path)) samples.set(path,example(path,text))
    if (path === '.gitignore' || path.endsWith('/.gitignore')) rules.set(path,bytes)
    if (/^(?:docs\/.*|[^/]+\.md)$/i.test(path)) documents.push(path)
  }
  verifyIgnore(rules,documents)
  if (samples.get(server)?.server !== samples.get(web)?.server) report('proxy-mismatch',web)
}
try {
  if (args.length>1 || args.some(a=>!['--staged','--include-untracked'].includes(a))) throw Error()
  audit()
  if (failures) process.exitCode=1
  else console.log('PASS', staged ? 'index' : 'working tree')
} catch {
  console.error('Pemeriksaan gagal. Periksa opsi, akses berkas dan indeks Git.')
  process.exitCode=2
}

import { execFileSync } from 'node:child_process'
import { lstatSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../',import.meta.url))
const args = process.argv.slice(2)
const staged = args.includes('--staged')
const git = (...a) => execFileSync('git', a, {cwd:root, stdio:['ignore','pipe','pipe'],maxBuffer:64*1024*1024})
const list = (...a) => git('ls-files','-z',...a).toString().split('\0').filter(Boolean)
const server = 'apps/server/.env.example'
const web = 'apps/web/.env.example'
const examples = new Set([server,web])
const required = ['.env','.env.*','.env.example','!/'+server,'!/'+web,'*.key','*.pem','*.p12','*.pfx','*.db','*.db-*','*.sqlite','*.sqlite-*','*.mp4','*.wav','*.webm','*.har','*.log','/reports/','.private/','candidate-data/','transcripts/','*service-account*.json','.aws/']
const privatePath = /(^|\/)(?:\.env[^/]*|[^/]+\.env(?:\..*)?|\.aws|\.ssh|\.azure|\.gcloud|\.private|private|candidate-data|interview-data|transcripts|cvs|debug-network|reports|logs|playwright-report|test-results|id_rsa[^/]*|id_ed25519[^/]*|(?:credentials|secrets)\..*|[^/]*(?:service[-_]?account|credentials)[^/]*\.json)(\/|$)|\.(?:key|pem|p12|pfx|keystore|jks|crt|cer|der|ppk|db|sqlite3?|wav|webm|pcm|mp3|mp4|mov|aac|ogg|flac|avi|opus|mkv|m4a|har|pcap\w*|log)(?:[-.].*)?$/i
const probes = ['.env','.env.local','.env.production','apps/web/.env.production','private/file.txt','key.pem','sample.db-wal','raw.wav','raw.mp4','reports/test.log','capture.har','candidate-data/cv.pdf','trace.sqlite3']
function checkIgnore() {
  const paths = [...probes,...examples,'public.pdf','docs/Document-Registry.json','notes.txt','README.md']
  const ignored = new Set(git('check-ignore','--no-index','--',...paths).toString().split(/\r?\n/))
  if (paths.some(path=>ignored.has(path)!==probes.includes(path))) report('effective-ignore','.gitignore')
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
  if (!staged) checkIgnore()
  const entries = new Map()
  for (const row of list('--stage')) {
    const tab = row.indexOf('\t')
    const [mode,oid,stage] = row.slice(0,tab).split(' ')
    if (stage !== '0') throw Error()
    entries.set(row.slice(tab+1),{mode,oid})
  }
  if (args.includes('--include-untracked'))
    for (const path of list('--others','--exclude-standard')) entries.set(path,{})
  for (const path of [...examples,'.gitignore']) if (!entries.has(path)) report('missing',path)
  const samples = new Map()
  for (const [path,{mode,oid}] of entries) {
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
    if (path === '.gitignore') {
      const rules = text.split(/\r?\n/)
      if (rules.some(rule=>rule.startsWith('!') && ![...examples].some(x=>rule==='!/'+x)) || !required.every(rule=>rules.includes(rule)) || [...examples].some(x=>rules.lastIndexOf('!/'+x)<rules.lastIndexOf('.env.example'))) report('ignore-policy',path)
    }
  }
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

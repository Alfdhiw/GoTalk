import { appendFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { pnpmVersion } from './runtime.mjs'

const env=process.env
const format=(s,rule)=>rule.test(s??'')?s:'unavailable'
const sha=/^[a-f0-9]{40}$/
const commit=execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim()
let pnpm='unavailable'
try { pnpm=pnpmVersion() } catch { console.warn('pnpm tidak tersedia untuk ringkasan') }
const text=[
  '### '+format(env.GITHUB_JOB,/^[a-z-]+$/),
  'Checkout '+format(commit,sha)+' · PR head '+format(env.PR_HEAD,sha),
  format(env.RUNNER_OS,/^(Linux|Windows)$/)+' · Node '+process.versions.node+' · pnpm '+format(pnpm,/^\d+\.\d+\.\d+$/),
  'https://github.com/Alfdhiw/GoTalk/actions/runs/'+format(env.GITHUB_RUN_ID,/^\d+$/),
  ...(env.OUTCOMES??'').split(' ').filter(x=>/^[a-z_]+=(success|failure|cancelled|skipped)$/.test(x)).map(x=>'- '+x)
]
console.log(text.join('\n'))
if(env.GITHUB_STEP_SUMMARY)appendFileSync(env.GITHUB_STEP_SUMMARY,text.join('\n\n')+'\n')

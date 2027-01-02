import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { verify } from '../ci/runtime.mjs'

const source=readFileSync(new URL('../../.github/workflows/ci.yml',import.meta.url),'utf8').replaceAll('\r','')
const gate=source.split('\n  ci-gate:\n')[1]
const names=['governance','linux-quality','windows-compatibility']
test('workflow dan dependensi gate',()=>{
  assert.deepEqual([...source.split('\njobs:\n')[1].matchAll(/^  ([a-z-]+):$/gm)].map(m=>m[1]),[...names,'ci-gate'])
  assert.match(source,/permissions:\n  contents: read\n\nconcurrency:/)
  assert.match(source,/branches: \[main\]\n    types: \[opened, synchronize, reopened, ready_for_review\]/)
  assert.match(source,/push:\n    branches: \[main\]\n  workflow_dispatch:/)
  assert.match(source,/cancel-in-progress: \$\{\{ github.event_name == 'pull_request' \}\}/)
  assert.doesNotMatch(source,/pull_request_target|continue-on-error|paths:|paths-ignore:|secrets\.|write-all|id-token|: write|self-hosted|upload-artifact|schedule:|github\.event\.pull_request\.(title|body)/i)
  const actions=[...source.matchAll(/uses: (.+)$/gm)]
  assert.equal(actions.length,9)
  for(const [,ref] of actions)assert.match(ref,/^(actions\/(checkout|setup-node)|pnpm\/action-setup)@[a-f0-9]{40} # v\d+\.\d+\.\d+$/)
  for(const field of ['persist-credentials: false','package-manager-cache: false','node-version-file: .node-version','package_json_file: package.json'])assert.equal(source.split(field).length,4)
  assert.equal(source.match(/^          cache: false$/gm)?.length,3)
  assert.ok(gate.includes('needs: ['+names.join(', ')+']\n    if: always()'))
  assert.doesNotMatch(gate,/uses:|checkout|scripts\//)
  names.forEach((name,i)=>assert.ok(gate.includes(['GOV','LINUX','WINDOWS'][i]+': $'+'{{ needs.'+name+'.result }}')))
})
for(const result of ['success','failure','skipped','cancelled',undefined]){
  test('gate '+(result??'missing'),()=>{
    const code=gate.match(/^          node -e "([^"]+)"\s*$/m)?.[1]
    assert.ok(code)
    for(const name of ['GOV','LINUX','WINDOWS']){
      const env={GOV:'success',LINUX:'success',WINDOWS:'success'}
      if(result)env[name]=result
      else delete env[name]
      const proc=spawnSync(process.execPath,['-e',code],{env,encoding:'utf8'})
      assert.match(proc.stdout,/ci-gate/)
      assert.equal(proc.status,result==='success'?0:1)
    }
  })
}
test('pin runtime tidak cocok',()=>{
  const m={packageManager:'pnpm@1.2.3',engines:{node:'1.0.0'}}
  verify('1.0.0',m,'1.0.0','1.2.3')
  assert.throws(()=>verify('1.0.0',m,'2.0.0','1.2.3'),/Node/)
  assert.throws(()=>verify('1.0.0',m,'1.0.0','2.2.3'),/pnpm/)
})
test('frozen menolak manifest tidak sinkron tanpa akses jaringan',t=>{
  const cwd=mkdtempSync(join(tmpdir(),'gotalk-lock-'))
  t.after(()=>rmSync(cwd,{recursive:true,force:true}))
  writeFileSync(join(cwd,'package.json'),JSON.stringify({private:true,dependencies:{'is-number':'7.0.0'}}))
  const lock=join(cwd,'pnpm-lock.yaml')
  const initial="lockfileVersion: '9.0'\nimporters:\n  .: {}\n"
  writeFileSync(lock,initial)
  const win=process.platform==='win32'
  const proc=spawnSync(win?'cmd.exe':'pnpm',win?['/d','/c','pnpm install --frozen-lockfile --offline --ignore-scripts']:['install','--frozen-lockfile','--offline','--ignore-scripts'],{cwd,encoding:'utf8'})
  assert.equal(proc.status,1)
  assert.ok(/ERR_PNPM_OUTDATED_LOCKFILE/.test(proc.stdout+proc.stderr),'harus gagal karena lockfile')
  assert.equal(readFileSync(lock,'utf8'),initial)
})

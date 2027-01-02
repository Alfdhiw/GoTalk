import { readFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { pathToFileURL } from 'node:url'

export function verify(pin, manifest, node, pnpm) {
  if (!/^\d+\.\d+\.\d+$/.test(pin) || node !== pin || manifest.engines?.node !== pin)
    throw Error('Node aktual, .node-version dan engines.node harus sama')
  if (!/^\d+\.\d+\.\d+$/.test(pnpm) || manifest.packageManager !== 'pnpm@'+pnpm)
    throw Error('pnpm aktual berbeda dari packageManager')
}
export function pnpmVersion(){
  return execFileSync(process.platform==='win32'?'cmd.exe':'pnpm',
    process.platform==='win32'?['/d','/c','pnpm --version']:['--version'],{encoding:'utf8'}).trim()
}
if (process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
  const pin=readFileSync('.node-version','utf8').trim()
  const manifest=JSON.parse(readFileSync('package.json','utf8'))
  const pnpm=pnpmVersion()
  verify(pin,manifest,process.versions.node,pnpm)
  console.log('Node',pin,'pnpm',pnpm,process.platform,process.arch)
}

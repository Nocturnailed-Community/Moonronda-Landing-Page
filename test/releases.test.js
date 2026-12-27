import assert from 'node:assert/strict'
import { test } from 'node:test'
import { FALLBACK, PLATFORMS, detectOS, find, latestRelease } from '../src/releases.js'

test('every download button has exactly one file in the fallback release', () => {
  for (const p of PLATFORMS)
    for (const f of [...p.files, ...p.cli])
      assert.equal(FALLBACK.assets.filter((a) => a.name.endsWith(f.suffix)).length, 1, f.suffix)
})

test('takes the newest published release, pre-releases included', async () => {
  const list = [
    { draft: true, tag_name: 'v9', assets: [{}] },
    { draft: false, prerelease: true, tag_name: 'v0.4.0', assets: [{ name: 'x-windows-x64.exe', browser_download_url: 'u', size: 1 }] },
  ]
  const r = await latestRelease(async () => ({ ok: true, json: async () => list }))
  assert.equal(r.version, '0.4.0')
  assert.equal(find(r, 'windows-x64.exe').url, 'u')
})

test('falls back when GitHub cannot be reached or refuses', async () => {
  assert.equal(await latestRelease(async () => { throw new Error() }), FALLBACK)
  assert.equal(await latestRelease(async () => ({ ok: false })), FALLBACK)
})

test('detects the desktop system, not phones', () => {
  assert.equal(detectOS('Mozilla/5.0 (Windows NT 10.0; Win64; x64)'), 'windows')
  assert.equal(detectOS('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)'), 'macos')
  assert.equal(detectOS('Mozilla/5.0 (X11; Linux x86_64)'), 'linux')
  assert.equal(detectOS('Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X)'), null)
  assert.equal(detectOS('Mozilla/5.0 (Linux; Android 14)'), null)
})

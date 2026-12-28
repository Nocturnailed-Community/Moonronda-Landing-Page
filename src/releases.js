export const REPO = 'https://github.com/Nocturnailed-Community/Moonronda'
const API = 'https://api.github.com/repos/Nocturnailed-Community/Moonronda/releases?per_page=10'

export const PLATFORMS = [
  { id: 'windows', name: 'Windows', note: '64-bit (x86_64)', files: [
    { label: 'Installer (.exe)', suffix: 'windows-x64.exe' },
    { label: 'MSI package', suffix: 'windows-x64.msi' },
  ], cli: [{ label: 'x86_64 (.zip)', suffix: 'x86_64-pc-windows-msvc.zip' }] },
  { id: 'macos', name: 'macOS', note: 'Apple Silicon and Intel', files: [
    { label: 'Apple Silicon (.dmg)', suffix: 'macos-apple-silicon.dmg' },
    { label: 'Intel (.dmg)', suffix: 'macos-intel.dmg' },
  ], cli: [
    { label: 'Apple Silicon (.tar.gz)', suffix: 'aarch64-apple-darwin.tar.gz' },
    { label: 'Intel (.tar.gz)', suffix: 'x86_64-apple-darwin.tar.gz' },
  ] },
  { id: 'linux', name: 'Linux', note: 'Desktop app: x86_64', files: [
    { label: 'AppImage', suffix: 'linux-x64.AppImage' },
    { label: 'Debian / Ubuntu (.deb)', suffix: 'linux-x64.deb' },
    { label: 'Fedora (.rpm)', suffix: 'linux-x64.rpm' },
  ], cli: [
    { label: 'x86_64 (.tar.gz)', suffix: 'x86_64-unknown-linux-musl.tar.gz' },
    { label: 'ARM64 (.tar.gz)', suffix: 'aarch64-unknown-linux-musl.tar.gz' },
  ] },
]

// Used until GitHub answers, and if it does not (offline, rate limit). Update on each release.
const VERSION = '0.4.0'
const base = `${REPO}/releases/download/v${VERSION}/`
export const FALLBACK = {
  version: VERSION,
  prerelease: true,
  assets: [
    ...PLATFORMS.flatMap((p) => p.files.map((f) => `moonronda-desktop-${VERSION}-${f.suffix}`)),
    ...PLATFORMS.flatMap((p) => p.cli.map((f) => `moonronda-${VERSION}-${f.suffix}`)),
    'SHA256SUMS',
  ].map((name) => ({ name, url: base + name })),
}

// Newest published release that has files; pre-releases count.
export function pickRelease(list) {
  const r = Array.isArray(list) && list.find((r) => !r.draft && r.assets?.length)
  if (!r) return null
  return {
    version: r.tag_name.replace(/^v/, ''),
    prerelease: r.prerelease,
    assets: r.assets.map((a) => ({ name: a.name, url: a.browser_download_url, size: a.size })),
  }
}

export const find = (release, suffix) => release.assets.find((a) => a.name.endsWith(suffix))

export async function latestRelease(fetcher = fetch) {
  try {
    const res = await fetcher(API)
    return (res.ok && pickRelease(await res.json())) || FALLBACK
  } catch {
    return FALLBACK
  }
}

export function detectOS(ua) {
  if (/android|iphone|ipad|ipod/i.test(ua)) return null
  if (/windows/i.test(ua)) return 'windows'
  if (/mac os x|macintosh/i.test(ua)) return 'macos'
  if (/linux/i.test(ua)) return 'linux'
  return null
}

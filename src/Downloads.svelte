<script>
  import { PLATFORMS, REPO, find } from './releases.js'

  let { release, os } = $props()

  const size = (a) => (a.size ? `${(a.size / 1048576).toFixed(a.size < 10485760 ? 1 : 0)} MB` : '')
  // Only buttons whose file exists in this release.
  const available = (files) => files.flatMap((f) => {
    const a = find(release, f.suffix)
    return a ? [{ ...a, label: f.label }] : []
  })
  // The visitor's system comes first.
  let platforms = $derived([...PLATFORMS].sort((a, b) => (b.id === os) - (a.id === os)))
</script>

<section id="download" class="wrap">
  <p class="eyebrow">Download</p>
  <h2>Get Moonronda {release.version}</h2>
  <p class="lead">
    Files come straight from <a href="{REPO}/releases">GitHub Releases</a>.
    {#if release.prerelease}This version is a <strong>pre-release</strong>.{/if}
  </p>

  <div class="grid three">
    {#each platforms as p (p.id)}
      <article class={['card', 'platform', { mine: p.id === os }]}>
        <h3>{p.name}{#if p.id === os}<span class="tag">your system</span>{/if}</h3>
        <p class="dim">{p.note}</p>
        <h4>Desktop app</h4>
        {#each available(p.files) as a (a.name)}
          <a class="file" href={a.url}><span>{a.label}</span><small>{size(a)}</small></a>
        {/each}
        <h4>Command line and Hub</h4>
        {#each available(p.cli) as a (a.name)}
          <a class="file quiet" href={a.url}><span>{a.label}</span><small>{size(a)}</small></a>
        {/each}
      </article>
    {/each}
  </div>

  <p class="small dim"><a href="#code-signing">Code signing policy</a> · <a href="./privacy.html">Privacy policy</a></p>

  <div class="card warn">
    <h3>Nothing is signed yet, so your system will warn you</h3>
    <ul>
      <li><b>Windows:</b> SmartScreen → <b>More info</b> → <b>Run anyway</b>.</li>
      <li><b>macOS:</b> <b>System Settings</b> → <b>Privacy &amp; Security</b> → <b>Open Anyway</b>.</li>
      <li><b>Linux:</b> for the AppImage, run <code>chmod +x</code> first.</li>
      <li>
        <b>Check what you downloaded</b> against
        {#if find(release, 'SHA256SUMS')}<a href={find(release, 'SHA256SUMS').url}>SHA256SUMS</a>{:else}SHA256SUMS{/if}.
      </li>
    </ul>
  </div>
</section>

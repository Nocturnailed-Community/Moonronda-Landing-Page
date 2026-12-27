<script>
  import { onMount } from 'svelte'
  import Downloads from './Downloads.svelte'
  import { FALLBACK, PLATFORMS, REPO, detectOS, find, latestRelease } from './releases.js'

  let release = $state(FALLBACK)
  const os = detectOS(navigator.userAgent)
  const mine = PLATFORMS.find((p) => p.id === os)
  // macOS browsers do not say which chip they run on: Apple Silicon first, Intel is in the list below.
  let primary = $derived(mine && find(release, mine.files[0].suffix))

  onMount(async () => (release = await latestRelease()))

  const features = [
    ['Security checks', 'About 22 checks per system: firewall, disk encryption, remote access, updates and more. Each shows severity, risk, evidence and a MITRE ATT&CK ID.'],
    ['Guided fix', 'ronda fix shows the exact command, asks before running it, then checks again.'],
    ['File integrity', 'Saves a baseline of startup entries, scheduled tasks, SSH keys and hosts, then tells you what changed.'],
    ['Inventory', 'Packages, listening ports, editor and browser extensions, MCP servers and AI agent hooks.'],
    ['Security logs', 'sudo, SSH/RDP, failed logins and new accounts. Repeated failures become an incident.'],
    ['Tamper-evident history', 'Changes and incidents in SQLite with a hash chain, so edited records can be detected.'],
    ['DNS blocklist', 'Blocks known malware domains through the hosts file, and can be undone.'],
    ['Notifications', 'New findings to Telegram, Discord or email.'],
    ['Night patrol sounds', 'A wooden gong for new findings, with a different rhythm for each severity. You can mute it.'],
  ]

  const audiences = [
    { title: 'Developers', items: ['Find hard-coded keys and tokens before they are committed', 'Check Cargo, npm and pip dependencies against OSV.dev', 'Passive OWASP-style checks of your own site', 'Let AI agents read findings over MCP and propose fixes you approve'] },
    { title: 'IT support', items: ['One diagnostic report: system, disks, network, ports and findings', 'You read the report before you send it', 'Track VPSs, cloud VMs and physical servers', 'Lock SSH and panels behind your WireGuard tunnel'] },
    { title: 'Teams', items: ['A self-hosted Hub dashboard for many devices', 'Agents connect outbound only, over mutual TLS', 'The Hub cannot send commands to a device', 'Flags vulnerable Linux packages, Windows builds and macOS versions'] },
  ]

  const faq = [
    ['Is it an antivirus?', 'No. Moonronda checks settings, watches for changes and reports them. Keep your antivirus.'],
    ['Where does my data go?', 'It stays on your device, or on a Hub that you run. There is no telemetry and no account. Optional features such as vulnerability lookups, notifications and the AI assistant send what they need to the service you choose.'],
    ['Does it change my system?', 'The desktop app only reads. Fixes and DNS blocking run from the command line and ask first.'],
    ['What does it cost?', 'This edition is free and open source under Apache-2.0.'],
    ['What is missing?', 'Vulnerabilities in Windows and macOS apps, eBPF/ETW/Endpoint Security and a per-application firewall. Binaries are not signed yet.'],
  ]
</script>

<header class="nav">
  <div class="wrap">
    <a class="brand" href="#top"><img src="./logo.svg" alt="" />moon<b>ronda</b></a>
    <nav aria-label="Main">
      <a href="#features">Features</a>
      <a href="#teams">Who it's for</a>
      <a href="#privacy">Privacy</a>
      <a href="#faq">FAQ</a>
      <a href={REPO}>GitHub</a>
    </nav>
    <a class="button small" href="#download">Download</a>
  </div>
</header>

<main id="top">
  <section class="hero wrap">
    <p class="eyebrow">Open source · Windows · macOS · Linux</p>
    <h1>A night patrol for your computers and servers</h1>
    <p class="lead">
      <em>Ronda</em> is the Indonesian neighborhood night watch. Moonronda does the rounds on your machines: it checks
      security settings, notices what changed, and tells you what to do about it.
    </p>
    <div class="actions">
      {#if primary}
        <a class="button" href={primary.url}>Download for {mine.name}</a>
      {:else}
        <a class="button" href="#download">See downloads</a>
      {/if}
      <a class="button ghost" href={REPO}>View source</a>
    </div>
    <p class="dim small">
      Version {release.version}{release.prerelease ? ' (pre-release)' : ''}. Free.
      {#if primary}<a href="#download">Other systems and files</a>{/if}
    </p>
    <ul class="promises">
      <li>No telemetry</li><li>No account</li><li>Written in Rust</li><li>Fixes only with your yes</li>
    </ul>
    <img class="scene" src="./ronda.svg" width="800" height="240" alt="Two neighbors on night watch with a flashlight and a wooden gong near a guard post" />
  </section>

  <section class="wrap">
    <figure>
      <img class="shot" src="./desktop.png" width="1280" height="860" loading="lazy" alt="Moonronda desktop app, Overview page" />
      <figcaption>The desktop app, shown with sample data.</figcaption>
    </figure>
  </section>

  <section id="features" class="wrap">
    <p class="eyebrow">Features</p>
    <h2>What the patrol looks after</h2>
    <div class="grid three">
      {#each features as [title, text] (title)}
        <article class="card"><h3>{title}</h3><p>{text}</p></article>
      {/each}
    </div>
  </section>

  <section id="teams" class="wrap">
    <p class="eyebrow">Who it's for</p>
    <h2>One laptop or a rack of servers</h2>
    <div class="grid three">
      {#each audiences as a (a.title)}
        <article class="card">
          <h3>{a.title}</h3>
          <ul class="ticks">{#each a.items as item (item)}<li>{item}</li>{/each}</ul>
        </article>
      {/each}
    </div>
    <figure>
      <img class="shot" src="./hub.jpg" loading="lazy" alt="Moonronda Hub dashboard listing several devices" />
      <figcaption>The Hub dashboard, shown with sample data.</figcaption>
    </figure>
  </section>

  <section id="privacy" class="wrap">
    <p class="eyebrow">Privacy and limits</p>
    <h2>Your data stays yours</h2>
    <div class="grid two">
      <article class="card">
        <h3>How it behaves</h3>
        <ul class="ticks">
          <li>Data stays on your device or your own Hub</li>
          <li>The background service opens no network port</li>
          <li>It accepts no free-form commands and runs no fixes</li>
          <li>Keys for the AI assistant stay in your system's credential store</li>
        </ul>
      </article>
      <article class="card">
        <h3>What it does not promise</h3>
        <ul class="dashes">
          <li>It is not an antivirus and not a penetration test</li>
          <li>An attacker with full administrator rights can rewrite the history</li>
          <li>Release files are not signed yet</li>
          <li>This is a preview: try it before relying on it</li>
        </ul>
      </article>
    </div>
  </section>

  <Downloads {release} {os} />

  <section id="code-signing" class="wrap">
    <h2>Code signing policy</h2>
    <p class="lead">
      Release files are <strong>not signed yet</strong>. We are applying to
      <a href="https://signpath.org">SignPath Foundation</a>, which offers free code signing to open-source projects
      through <a href="https://about.signpath.io">SignPath.io</a>.
    </p>
    <div class="grid two">
      <article class="card">
        <h3>Team roles</h3>
        <p>Committers and reviewers: <a href="{REPO}/graphs/contributors">repository contributors</a>.</p>
        <p>Approvers: the maintainers who administer the <a href="https://github.com/Nocturnailed-Community">Nocturnailed Community</a> organization. Every signing request will need their approval.</p>
      </article>
      <article class="card">
        <h3>Builds and privacy</h3>
        <p>Release files are built from the <a href={REPO}>public source code</a> by GitHub Actions.</p>
        <p>What the software sends, and when, is in the <a href="./privacy.html">privacy policy</a>.</p>
      </article>
    </div>
  </section>

  <section id="faq" class="wrap">
    <p class="eyebrow">FAQ</p>
    <h2>Questions</h2>
    {#each faq as [q, a] (q)}
      <details class="card"><summary>{q}</summary><p>{a}</p></details>
    {/each}
  </section>
</main>

<footer class="wrap">
  <p><a href={REPO}>Source code</a> · <a href="{REPO}/blob/main/docs/guide.md">Guide</a> · <a href="{REPO}/issues">Report a problem</a> · <a href="{REPO}/blob/main/LICENSE">Apache-2.0</a> · <a href="#code-signing">Code signing policy</a> · <a href="./privacy.html">Privacy policy</a></p>
  <p class="dim small">This page uses no cookies and no analytics. It asks GitHub's API for the latest release.</p>
</footer>

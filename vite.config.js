import { svelte } from '@sveltejs/vite-plugin-svelte'
import { defineConfig } from 'vite'

// Relative base: works on GitHub Pages (/Moonronda-Landing-Page/) and on a custom domain.
export default defineConfig({ base: './', plugins: [svelte()], server: { port: 5180, strictPort: true } })

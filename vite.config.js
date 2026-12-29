import { readFileSync } from 'node:fs'
import { defineConfig } from 'vite'

const offline = {
    name: 'offline',
    generateBundle(_, bundle) {
        const files = ['./', 'manifest.webmanifest', 'favicon.svg', 'icon.png', ...Object.keys(bundle)]
        const worker = readFileSync(new URL('./src/sw.js', import.meta.url), 'utf8')
        this.emitFile({
            type: 'asset',
            fileName: 'sw.js',
            source: `const CACHE = 'solitaire-${Date.now()}'\nconst FILES = ${JSON.stringify(files)}\n${worker}`,
        })
    },
}

export default defineConfig({
    base: './',
    plugins: [offline],
})

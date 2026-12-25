import { defineConfig } from 'vite'
import { copyFileSync, mkdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { designs } from './src/designs.js'
import { routes } from './src/editions/routes.js'

const local = { host: 'localhost', port: 3000, strictPort: true }
export default defineConfig({
  server: local,
  preview: local,
  esbuild: { jsx: 'automatic' },
  plugins: [{
    name: 'static-design-routes',
    writeBundle(options) {
      // Support direct navigation on plain static hosts without rewrite rules.
      for (const route of [...designs.map((_,i)=>String(i+1)), ...routes]) {
        const dir = resolve(options.dir, route)
        mkdirSync(dir, { recursive: true })
        copyFileSync(resolve(options.dir, 'index.html'), resolve(dir, 'index.html'))
      }
    }
  }]
})

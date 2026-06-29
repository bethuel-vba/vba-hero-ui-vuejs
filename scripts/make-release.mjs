/*
 * Produce a standalone, GitHub-installable package in `release/`:
 *   - built dist/ (committed, so `pnpm add github:user/repo` needs no build)
 *   - a clean package.json (no devDependencies, no workspace:* refs)
 *   - README + LICENSE
 * Run AFTER `pnpm --filter vba-heroui-vue build`.
 */
import { readFileSync, writeFileSync, rmSync, mkdirSync, cpSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const pkgDir = fileURLToPath(new URL('../packages/vue/', import.meta.url))
const out = fileURLToPath(new URL('../release/', import.meta.url))

if (!existsSync(pkgDir + 'dist/index.js')) {
  console.error('dist not found — run `pnpm --filter vba-heroui-vue build` first.')
  process.exit(1)
}

const pkg = JSON.parse(readFileSync(pkgDir + 'package.json', 'utf8'))
// Strip everything a consumer/git-install does not need.
delete pkg.devDependencies
delete pkg.scripts
delete pkg.publishConfig // keep simple; user can re-add for npm
const clean = {
  name: pkg.name,
  version: pkg.version,
  description: pkg.description,
  type: pkg.type,
  exports: pkg.exports,
  main: pkg.main,
  module: pkg.module,
  types: pkg.types,
  sideEffects: pkg.sideEffects,
  files: ['dist', 'README.md', 'LICENSE'],
  dependencies: pkg.dependencies,
  peerDependencies: pkg.peerDependencies,
  peerDependenciesMeta: pkg.peerDependenciesMeta,
  keywords: pkg.keywords,
  license: pkg.license,
  repository: pkg.repository,
  homepage: pkg.homepage,
}

rmSync(out, { recursive: true, force: true })
mkdirSync(out, { recursive: true })
cpSync(pkgDir + 'dist', out + 'dist', { recursive: true })
cpSync(pkgDir + 'README.md', out + 'README.md')
cpSync(pkgDir + 'LICENSE', out + 'LICENSE')
writeFileSync(out + 'package.json', JSON.stringify(clean, null, 2) + '\n')
// Ensure dist is NOT gitignored in the release repo.
writeFileSync(out + '.gitignore', 'node_modules\n')

console.log('Release ready at release/ — name:', clean.name, 'version:', clean.version)
console.log('deps:', Object.keys(clean.dependencies).join(', '))

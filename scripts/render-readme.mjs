#!/usr/bin/env node
//
// Renders a project's README.md to a standalone readme.html page, so the deploy workflow can
// publish it next to the app at https://<cloudfront-domain>/<slug>/readme.html.
//
// Local files the README links to or shows as images (wireframes, screenshots) are copied into the
// output folder at the same relative path, so the links keep working. Files outside the project,
// dotfiles, node_modules, and other Markdown files are left alone.
//
// Usage:
//   node scripts/render-readme.mjs <project-dir> <out-dir>
//
// Needs the marked and marked-gfm-heading-id packages. The deploy workflow installs them in a
// temporary folder and passes its path in README_TOOLS, so students don't need them in their own
// package.json.

import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} from 'node:fs'
import { createRequire } from 'node:module'
import path from 'node:path'

const [projectArg, outArg] = process.argv.slice(2)
if (!projectArg || !outArg) {
  console.error('Usage: render-readme.mjs <project-dir> <out-dir>')
  process.exit(1)
}

const projectDir = path.resolve(projectArg)
const outDir = path.resolve(outArg)
const readmePath = path.join(projectDir, 'README.md')

if (!existsSync(readmePath)) {
  console.log(`No README.md in ${projectArg}; skipping the README page.`)
  process.exit(0)
}

const toolsDir = path.resolve(process.env.README_TOOLS ?? '.')
const require = createRequire(path.join(toolsDir, 'package.json'))
const { Marked } = require('marked')
const { gfmHeadingId } = require('marked-gfm-heading-id')

const marked = new Marked({ gfm: true })
marked.use(gfmHeadingId())

const body = marked.parse(readFileSync(readmePath, 'utf8'))

function escapeHtml(text) {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

// the page title is the README's first heading, without any markup inside it
function findTitle(html) {
  const match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)
  if (!match) return 'README'

  const text = match[1].replace(/<[^>]+>/g, '').trim()
  return text || 'README'
}

// returns the project-relative path of a local file the README points to, or null
function localFile(url) {
  // absolute URLs, site-root paths, protocol-relative URLs, and in-page anchors
  if (/^[a-z][a-z0-9+.-]*:/i.test(url)) return null
  if (url.startsWith('/') || url.startsWith('#')) return null

  let relative
  try {
    relative = decodeURIComponent(url.split(/[?#]/)[0])
  } catch {
    return null // badly encoded URL
  }
  if (!relative) return null

  const resolved = path.resolve(projectDir, relative)
  const fromProject = path.relative(projectDir, resolved)

  // outside the project folder
  if (fromProject.startsWith('..') || path.isAbsolute(fromProject)) return null

  const parts = fromProject.split(path.sep)
  if (parts.some((part) => part.startsWith('.') || part === 'node_modules'))
    return null
  if (fromProject.toLowerCase().endsWith('.md')) return null
  if (!existsSync(resolved) || !statSync(resolved).isFile()) return null

  return fromProject
}

const copied = []
for (const [, url] of body.matchAll(/\s(?:src|href)="([^"]+)"/g)) {
  // marked escapes "&" in attributes, so undo that before treating it as a path
  const file = localFile(url.replaceAll('&amp;', '&'))
  if (!file || copied.includes(file)) continue

  const destination = path.join(outDir, file)
  // never overwrite a file the build produced
  if (existsSync(destination)) continue

  mkdirSync(path.dirname(destination), { recursive: true })
  copyFileSync(path.join(projectDir, file), destination)
  copied.push(file)
}

const title = findTitle(body)

const page = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex, nofollow" />
    <title>${escapeHtml(title)} · README</title>
    <style>
      :root {
        color-scheme: light dark;
        --bg: #f8fafc;
        --surface: #ffffff;
        --text: #0f172a;
        --muted: #475569;
        --accent: #0f766e;
        --border: #e2e8f0;
        --code-bg: #f1f5f9;
      }

      @media (prefers-color-scheme: dark) {
        :root {
          --bg: #0f172a;
          --surface: #1e293b;
          --text: #e2e8f0;
          --muted: #94a3b8;
          --accent: #5eead4;
          --border: #334155;
          --code-bg: #1e293b;
        }
      }

      * {
        box-sizing: border-box;
      }

      body {
        margin: 0;
        font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
        line-height: 1.6;
        color: var(--text);
        background: var(--bg);
      }

      nav,
      main {
        max-width: 48rem;
        margin: 0 auto;
        padding: 0 1.5rem;
      }

      nav {
        display: flex;
        gap: 1.5rem;
        padding-top: 1.5rem;
        padding-bottom: 1rem;
        border-bottom: 1px solid var(--border);
        font-size: 0.875rem;
      }

      main {
        padding-top: 1rem;
        padding-bottom: 3rem;
      }

      a {
        color: var(--accent);
        text-underline-offset: 0.15em;
      }

      img {
        max-width: 100%;
        height: auto;
      }

      code {
        font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
        font-size: 0.9em;
        background: var(--code-bg);
        padding: 0.1em 0.3em;
        border-radius: 0.25rem;
      }

      pre {
        background: var(--code-bg);
        border: 1px solid var(--border);
        border-radius: 0.5rem;
        padding: 1rem;
        overflow-x: auto;
      }

      pre code {
        background: none;
        padding: 0;
      }

      blockquote {
        margin: 1rem 0;
        padding: 0.25rem 1rem;
        border-left: 4px solid var(--accent);
        color: var(--muted);
      }

      table {
        border-collapse: collapse;
        display: block;
        overflow-x: auto;
      }

      th,
      td {
        border: 1px solid var(--border);
        padding: 0.4rem 0.75rem;
        text-align: left;
      }
    </style>
  </head>
  <body>
    <nav>
      <a href="./">Open the app</a>
      <a href="/">All final projects</a>
    </nav>
    <main>
${body}
    </main>
  </body>
</html>
`

mkdirSync(outDir, { recursive: true })
writeFileSync(path.join(outDir, 'readme.html'), page)

console.log(`Wrote ${path.join(outArg, 'readme.html')} ("${title}")`)
for (const file of copied) {
  console.log(`  copied ${file}`)
}

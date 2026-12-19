#!/usr/bin/env node
/**
 * haus check: does this page read haus the way haus is meant to be read?
 *
 *   node check.mjs [dir=src] [--json]
 *
 * Run from the project root (where node_modules holds @hipuku/tokens). Scans
 * every .css, .tsx and .jsx file under dir and reports:
 *
 *   raw        a raw colour, length, weight, z-index or duration where a role exists
 *   primitive  a palette step or other primitive read for colour, type, radius or shadow
 *   undefined  a token read that nothing loaded defines (findUndefinedTokens)
 *   fallback   var(--haus-x, value): a hard-code wearing a token's name
 *   restated   a brand or override entry at the value haus already gives (findRestatedTokens)
 *   native     a <button>, <input>, <select>, <textarea> or <dialog> where haus has a component
 *
 * Exits 1 if any of them is found. A brand file (one that declares
 * --haus-brand-* entries) may hold raw OKLCH values in its own ramp
 * declarations and read primitives; that is what a brand file is for.
 */
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join, relative } from 'node:path'

const args = process.argv.slice(2)
const asJson = args.includes('--json')
const root = args.find(a => !a.startsWith('--')) ?? 'src'
const cwd = process.cwd()

const require = createRequire(join(cwd, 'package.json'))
let guard, tokensDir
try {
  guard = require('@hipuku/tokens/guard')
  tokensDir = join(dirname(require.resolve('@hipuku/tokens/package.json')), 'dist')
} catch {
  console.error('haus check: @hipuku/tokens is not installed here. Run it from the project root after npm install.')
  process.exit(2)
}

// ── Files ────────────────────────────────────────────────────────────────────
const walk = dir =>
  readdirSync(dir).flatMap(name => {
    if (name === 'node_modules' || name.startsWith('.') || name === 'dist') return []
    const p = join(dir, name)
    return statSync(p).isDirectory() ? walk(p) : [p]
  })
const files = walk(join(cwd, root))
const css = files.filter(f => f.endsWith('.css')).map(f => ({ f, src: readFileSync(f, 'utf8') }))
const jsx = files.filter(f => /\.(tsx|jsx)$/.test(f)).map(f => ({ f, src: readFileSync(f, 'utf8') }))

const tokenFiles = ['layers', 'primitives', 'brand', 'brand-dark', 'semantics', 'motion'].map(n =>
  readFileSync(join(tokensDir, `${n}.css`), 'utf8'),
)
const brandDir = join(tokensDir, 'brands')
const shippedBrands = readdirSync(brandDir).map(n => readFileSync(join(brandDir, n), 'utf8'))
const primitives = new Set([...tokenFiles[1].matchAll(/(--haus-[a-z0-9-]+)\s*:/g)].map(m => m[1]))

// A read of these primitives is allowed: sizes off the ladder, per DESIGN.md § Layers.
const allowedPrimitive = /^--haus-(space|control|icon|size)-/

const findings = { raw: [], primitive: [], undefined: [], fallback: [], restated: [], native: [] }
const where = (f, src, index) => `${relative(cwd, f)}:${src.slice(0, index).split('\n').length}`
const blankComments = s => s.replace(/\/\*[\s\S]*?\*\//g, m => m.replace(/[^\n]/g, ' '))
const stripVars = v => {
  let prev
  do {
    prev = v
    v = v.replace(/var\([^()]*\)/g, 'VAR')
  } while (v !== prev)
  return v
}

// ── CSS ──────────────────────────────────────────────────────────────────────
const colourFn = /\b(rgba?|hsla?|oklch|oklab|lab|lch|color|hwb)\(/i
const hex = /#[0-9a-f]{3,8}\b/i
const named = /(^|[\s,(])(white|black|red|blue|green|gray|grey|orange|purple|yellow|pink|navy|teal)\b/i
const length = /(^|[^\w.-])(?!0(px|rem)\b)(\d*\.?\d+)(px|rem|pt)\b/
const checked =
  /^(color|background|background-color|border|border-[a-z-]+|outline|outline-[a-z-]+|box-shadow|text-shadow|fill|stroke|padding|padding-[a-z-]+|margin|margin-[a-z-]+|gap|row-gap|column-gap|inset|inset-[a-z-]+|top|right|bottom|left|font|font-size|font-weight|font-family|line-height|letter-spacing|z-index|transition|transition-duration|animation|animation-duration|text-decoration-color|caret-color|accent-color)$/

const appDefines = []
for (const { f, src } of css) {
  const clean = blankComments(src)
  const isBrand = /--haus-brand-[a-z-]+\s*:/.test(clean)
  if (isBrand) appDefines.push(src)
  for (const m of clean.matchAll(/(?<=[{;\s])(-{0,2}[a-z][a-z0-9-]*)\s*:\s*([^;{}]+);/gi)) {
    const [, prop, value] = m
    const at = where(f, src, m.index)
    const bare = stripVars(value)
    if (prop.startsWith('--')) {
      // A custom property holding a raw value is a token you invented, unless
      // it is a brand file declaring its own ramp (any name but --haus-brand-*).
      if (isBrand && !prop.startsWith('--haus-brand-')) continue
      // oklch(from var(--x) l c h / a) is a relative colour off a token, as
      // haus's own brand.css writes its inverse and backdrop entries.
      if (hex.test(bare) || (colourFn.test(bare) && !/\bfrom VAR\b/.test(bare)) || length.test(bare))
        findings.raw.push(`${at}  ${prop}: ${value.trim()}  (a value of your own: use a haus role)`)
    } else if (checked.test(prop)) {
      const raw =
        hex.test(bare) ||
        (colourFn.test(bare) && !/\bfrom VAR\b/.test(bare)) ||
        named.test(bare) ||
        length.test(bare) ||
        (prop === 'font-weight' && /^\s*\d{3}\s*$/.test(bare)) ||
        (prop === 'line-height' && /^\s*\d*\.\d+|^\s*[2-9]\s*$/.test(bare)) ||
        (prop === 'z-index' && /^\s*-?\d{2,}\s*$/.test(bare)) ||
        (/^(transition|animation)/.test(prop) && /\b\d*\.?\d+m?s\b/.test(bare)) ||
        (prop === 'font-family' && /['"]/.test(bare))
      if (raw) findings.raw.push(`${at}  ${prop}: ${value.trim()}`)
    }
    for (const r of value.matchAll(/var\(\s*(--haus-[a-z0-9-]+)\s*(,)?/g)) {
      const name = r[1]
      if (r[2]) findings.fallback.push(`${at}  var(${name}, …)`)
      if (!isBrand && primitives.has(name) && !allowedPrimitive.test(name))
        findings.primitive.push(`${at}  ${name}  (a primitive: read the role instead)`)
    }
  }
}

// ── Token guard ──────────────────────────────────────────────────────────────
const reads = css.map(c => c.src)
const defines = [...tokenFiles, ...shippedBrands, ...css.map(c => c.src)]
const jsxDefined = [
  ...new Set(jsx.flatMap(({ src }) => [...src.matchAll(/['"](--[a-z0-9-]+)['"]\s*:/g)].map(m => m[1]))),
]
const { missing } = guard.findUndefinedTokens({ reads, defines, alsoDefined: jsxDefined })
for (const name of missing.filter(n => n.startsWith('--haus-')))
  findings.undefined.push(`${name}  (read, but no loaded file defines it)`)
for (const name of guard.findFallbackTokens({ reads, defines }).filter(n => n.startsWith('--haus-')))
  if (!findings.fallback.some(x => x.includes(name)))
    findings.fallback.push(`${name}  (only ever read with a fallback)`)
// The feedback ramps and the form groups are all or nothing (decisions 0014,
// 0015), so an entry inside a group the brand supplies may equal haus's value
// and is not a finding. A whole group equal to haus's is: delete the group.
const groupOf = name =>
  name.match(/^--haus-brand-(info|success|warning|error|radius|elevation|modal-width|popover-width)-/)?.[1]
if (appDefines.length) {
  const restated = guard.findRestatedTokens({ defines: appDefines, upstream: tokenFiles })
  const supplied = new Map()
  for (const src of appDefines)
    for (const m of blankComments(src).matchAll(/(--haus-brand-[a-z0-9-]+)\s*:/g)) {
      const g = groupOf(m[1])
      if (g) supplied.set(g, new Set([...(supplied.get(g) ?? []), m[1]]))
    }
  const restatedNames = new Set(restated.map(r => r.name))
  for (const r of restated) {
    const g = groupOf(r.name)
    if (!g) findings.restated.push(`${r.name}: ${r.value}  (haus already gives ${r.upstream}: delete the line)`)
    else if (
      [...supplied.get(g)].every(n => restatedNames.has(n)) &&
      !findings.restated.some(x => x.startsWith(`group ${g}:`))
    )
      findings.restated.push(`group ${g}: every entry equals haus's value: delete the group and inherit it`)
  }
}

// ── JSX ──────────────────────────────────────────────────────────────────────
const component = {
  button: 'Button or IconButton',
  input: 'Input, Checkbox, RadioGroup or Toggle',
  select: 'Select',
  textarea: 'Textarea',
  dialog: 'Modal, Drawer or ConfirmDialog',
}
let hausImports = 0
for (const { f, src } of jsx) {
  const imp = src.match(/import\s*\{([^}]*)\}\s*from\s*['"]haus-components['"]/)
  if (imp) hausImports += imp[1].split(',').filter(s => s.trim() && !s.trim().startsWith('type ')).length
  for (const m of src.matchAll(/<(button|input|select|textarea|dialog)\b(?![^>]*type=["']hidden["'])/g))
    findings.native.push(`${where(f, src, m.index)}  <${m[1]}>  (use ${component[m[1]]})`)
  for (const m of src.matchAll(/style=\{\{([\s\S]*?)\}\}/g)) {
    const body = stripVars(m[1])
    if (
      hex.test(body) ||
      colourFn.test(body) ||
      /['"]\d*\.?\d+(px|rem)['"]/.test(body) ||
      /\b(padding|margin|gap|fontSize|fontWeight|borderRadius|zIndex)\w*\s*:\s*\d/.test(body)
    )
      findings.raw.push(`${where(f, src, m.index)}  style={{…}} holds a raw value`)
  }
  for (const m of src
    .replace(/style=\{\{[\s\S]*?\}\}/g, s => ' '.repeat(s.length))
    .matchAll(/["'`](#[0-9a-fA-F]{3,8})["'`]/g))
    findings.raw.push(`${where(f, src, m.index)}  ${m[1]} in markup`)
}

// ── Report ───────────────────────────────────────────────────────────────────
const counts = Object.fromEntries(Object.entries(findings).map(([k, v]) => [k, v.length]))
const total = Object.values(counts).reduce((a, b) => a + b, 0)
if (asJson) {
  console.log(JSON.stringify({ files: { css: css.length, jsx: jsx.length }, hausImports, counts, findings }, null, 2))
} else {
  console.log(`haus check: ${css.length} stylesheets, ${jsx.length} components, ${hausImports} haus-components imports`)
  for (const [kind, list] of Object.entries(findings)) {
    console.log(`\n${kind}: ${list.length}`)
    for (const line of list) console.log(`  ${line}`)
  }
  console.log(
    `\n${total === 0 ? 'PASS' : 'FAIL'}  ${Object.entries(counts)
      .map(([k, v]) => `${k}=${v}`)
      .join(' ')}`,
  )
}
process.exit(total === 0 ? 0 : 1)

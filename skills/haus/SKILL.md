---
name: haus
description: Build React pages and components with the haus design system (@hipuku/tokens and haus-components), or turn a client's brand into a haus brand file. Use whenever a project imports @hipuku/tokens or haus-components, has a components.json pointing at the @hipuku registry, or the user asks for UI "in haus", "with our tokens" or "on the design system". Covers setup, which token roles to read, which component to use, how to write a brand, and the check to run before calling the work done.
---

# haus

haus is a token-first React design system: OKLCH tokens in four cascade layers, a brand layer a
client can replace in one file, and 23 accessible components that read only roles. Your job when
building with it is to **compose what haus has and read its roles**. Don't restyle it and don't
work around it.

Docs for people and agents: <https://docs.hipuku.dev>. Every page has a markdown copy: add `.md`
to the path (`/docs/components/button.md`), or read `/llms-full.txt` for all of it. Fetch the page
before you use a component whose props you aren't sure of. Don't guess props.

## 1. Set up

**npm** (any React 18 or 19 project):

```bash
npm install @hipuku/tokens haus-components
```

```ts
// once, at the app root, in this order
import '@hipuku/tokens/index.css'
import 'haus-components/styles.css'
```

**Registry** (copies source into the repo, TypeScript projects only). Map `"@hipuku":
"https://haus.hipuku.dev/r/{name}.json"` under `registries` in `components.json`, then
`npx shadcn add @hipuku/button`. `@hipuku/button` is a registry name: `npm install @hipuku/button`
finds nothing. Don't use the registry in a project with `"tsx": false`, because the files install
as TypeScript and its build fails.

**Fonts.** The default brand sets DM Sans and DM Mono and does not load them. Load them yourself,
for example:
`https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,100..1000&family=DM+Mono:wght@400&display=swap`.

**Brand and mode** are attributes, and both nest: `data-haus-theme="<brand>"` on any element
applies that brand to its subtree. `data-theme="dark"` on the root switches to dark, and with no
`data-theme` the page follows `prefers-color-scheme`. Product brands are light only.

**Check the installed version.** The docs and this skill describe haus's latest source. Read
`node_modules/haus-components/package.json`. If it is **3.2.0 or older**, the installed package
is behind in four ways. Work around each one and name it in your report:

- **Select's `label` is not shown.** It becomes an `aria-label` only. Render a visible
  `<label id="…">` above it and pass `aria-labelledby` instead of `label`.
- **Select's placeholder reads `--haus-color-ink-tertiary`**, not `ink-placeholder`. In a brand,
  set `ink-tertiary` to reach 4.5:1 on `surface-default` and `surface-subtle`.
- **Field edges read `--haus-color-border-default`**, not `border-control`, so a pale
  border-default fails the 3:1 a field edge needs. In a brand, make `border-default` reach 3:1
  on the surface the form sits on.
- **The package README and its dependency still say `haus-tokens`.** Ignore that: import
  `@hipuku/tokens`, which is the same package under its new name.

When the docs and the installed `.d.ts` disagree, the `.d.ts` is what will run.

## 2. The rules

1. **Read roles, never palette steps.** Use `var(--haus-color-surface-default)`, not
   `var(--haus-damson-0)`. Use `var(--haus-color-primary-default)`, not `var(--haus-aronia-500)`. A
   primitive read ties the page to one brand. Roles are in `references/tokens.md`.
2. **No raw values** for colour, spacing, radius, shadow, type, border width or z-index. Not in
   CSS, not in `style={{}}`, not inside `calc()`. Allowed: `0`, `1`, keywords, `%`, `em`,
   viewport units, and `ch` for a measure. If no role fits, **stop and say so**. Don't invent a
   value.
3. **Pair surfaces with their ink.** Text on `--haus-color-X-subtle` uses
   `--haus-color-X-on-subtle`, text on `-default` uses `-on-default`, text on `surface-inverse` uses
   `ink-inverse`. The pairs are contrast-tested; an unpaired combination isn't.
4. **Set type by role, all four properties.** For a role R, set `font-size`, `font-weight`,
   `line-height` and `letter-spacing` from `--haus-type-R-size`, `-weight`, `-leading` and
   `-tracking`, and `font-family` from `--haus-font-sans` or `--haus-font-mono`. Never take the
   size alone. **`display` (30px) is the largest role.** If a design wants a bigger hero, say it
   needs a new role and leave the size at `display`. A hard-coded `4rem` is the wrong fix.
5. **Space by meaning.** `--haus-space-inset-*` is padding inside a thing, `--haus-space-gap-*`
   is space between siblings, `--haus-space-stack-*` is rhythm down a column. Each runs `3xs` to
   `7xl` (2px to 80px).
6. **Logical properties.** Use `margin-inline`, `padding-block`, `inset-inline-start` and
   `inline-size`, never `left`, `right` or `width` for the inline axis. haus is correct right to
   left, and the page should be too.
7. **Motion** reads `--haus-motion-*` and `--haus-duration-*`. Under
   `prefers-reduced-motion: reduce`, set durations to `var(--haus-duration-reduced)`. Keep the
   transform so the element still lands in place.

## 3. Use a component before writing one

haus has 23: Avatar, Badge, Button, Callout, Card, Checkbox, ConfirmDialog, Divider, Drawer,
EmptyState, IconButton, Input, Menu, Modal, Popover, RadioGroup, Select, Spinner, Tabs, Textarea,
Toast, Toggle, Tooltip. **Before you write a `<button>`, `<input>`, `<select>`, `<textarea>`,
`<dialog>` or a styled box, check `references/components.md`.** The one-line uses and required
props are there.

The props are the same everywhere:

- `variant` is visual weight (`primary | secondary | ghost | text` on Button).
- `tone` is meaning (`neutral | info | success | warning | error`).
- `appearance` is fill (`subtle | solid`).
- `size` is `sm | md | lg`.
- `className` lands on the root element. A second target is a named prop (`controlClassName`,
  `dialogClassName`).

Don't restyle a component's internals from outside. If the variants don't cover the need, say so.

**haus has no layout components** (no Stack, Grid or Container). Layout is your CSS: flex or grid
with gap, stack and inset roles, and a measure in `ch`.

## 4. Turn a client brand into a haus brand

A brand is one CSS file that maps roles to colours, scoped by `data-haus-theme`. Start from
`references/brand-template.css` and follow it:

1. **Declare the client's ramps first**, as `--haus-<name>-<step>` custom properties in OKLCH
   (`oklch(L% C H)`), inside the brand's own selector. This is the only place raw colour values
   belong.
2. **Base tier, required, 30 entries:** surfaces, ink, borders, primary and backdrop. A brand
   missing any of them fails the `BrandMap` type and renders unresolved.
3. **Feedback tier, optional:** info, success, warning, error. **All or nothing per ramp**: half a
   ramp gives a two-coloured error state. If the client has no status colours, omit the tier and
   inherit haus's.
4. **Form tier, optional:** radius (4) and elevation (3), all or nothing per group. The typeface
   (`--haus-brand-font-sans`, `-mono`) can be set on its own.
5. **Don't restate** a role at the value haus already gives. That's a copy that drifts.
6. **Check the pairs.** Each ink must reach 4.5:1 on its surface (3:1 for borders and controls).
   If the client's primary fails with white ink, use a dark `ink-on-primary` and note it. Don't
   change the client's colour silently.

Write a comment beside any value you had to derive (for example a hover step the client never
specified) and mark it `DERIVED`, so a person can confirm it.

## 5. Check before you say it's done

Run the checker from the project root, pointing it at the source folder:

```bash
node <path-to-this-skill>/scripts/check.mjs src
```

It reports and fails on:

- raw values;
- palette-step reads;
- tokens read but defined nowhere, using `findUndefinedTokens` from `@hipuku/tokens/guard`;
- `var(--x, fallback)` used as a hard-code;
- brand entries that restate haus's value;
- native controls written where a haus component exists.

Fix everything it reports, or say why a finding stands. Then build the project. If a browser is
available, load the page in light and dark and run axe on it.

Report what you checked and what you didn't. Don't claim "accessible" from the checker alone: it
checks the code, not the experience.

## Don't

- Invent a token name. If `var(--haus-...)` isn't in `references/tokens.md`, it doesn't exist.
- Use `var(--haus-..., #fff)` fallbacks. A fallback hides a missing token instead of failing.
- Wrap haus in Tailwind arbitrary values (`bg-[#5b3]`) or override its classes with `!important`.
- Copy a component's source to tweak it when a prop exists.
- Describe haus from memory: 23 components, four token layers, light and dark, DM Sans by
  default. Check the docs if unsure.

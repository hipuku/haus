# How the haus skill was built

A Claude skill that makes Claude Code build pages with haus the way haus is meant to be used. It
reads the token roles, not the palette. It uses the 23 components before writing its own. It turns
a client's colours into a proper haus brand file. And it runs a check before it calls the work
done. It was tested by giving Claude Code the same page brief with and without the skill, and
measuring both.

## What's in it

| File                                                               | What it does                                                                                                                      |
| ------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------- |
| [`SKILL.md`](./SKILL.md)                                           | When to use it, setup, seven rules, which component to use, how to write a brand, the version check, and the check to finish with |
| [`references/tokens.md`](./references/tokens.md)                   | Every role a page may read, generated from `semantics.css` and `motion.css`                                                       |
| [`references/components.md`](./references/components.md)           | The 23 components: what each is for, required props, and what haus doesn't have                                                   |
| [`references/brand-template.css`](./references/brand-template.css) | The brand contract as a fill-in file, generated from `brand.css`: 30 base, 26 feedback, 7 form, 2 typeface, 8 width entries       |
| [`scripts/check.mjs`](./scripts/check.mjs)                         | The finishing check: raw values, primitive reads, undefined tokens, fallbacks, restated brand entries, native controls            |
| [`evals/tidewater/`](./evals/tidewater/)                           | The test prompt, and the brand file and page CSS each run wrote                                                                   |

## How it was built

Built with Claude Code over one day, in five steps.

1. **Read haus as it is, not as the docs remember it.** The source, `DESIGN.md`, the registry and
   the docs site. This turned up four stale lines in haus's own docs: 20 components instead of 23,
   Manrope instead of DM Sans, "light only", and 71 brand entries instead of 73. A skill that
   repeats docs would have repeated those, so they were fixed first, in their own commit.
2. **Generate the references from the source.** `tokens.md` and `brand-template.css` are written
   by a script from `semantics.css`, `motion.css` and `brand.css`, so no role name in the skill is
   typed from memory. `components.md` was written by hand from each component's props in source.
3. **Build the check on what haus already ships.** `@hipuku/tokens/guard` already finds undefined,
   fallback-only and restated tokens. `check.mjs` adds the rest: raw values, primitive reads and
   native controls. It was tested on a file with one planted mistake of each kind (it caught all
   of them and passed the clean lines), and on haus's own `brands/core.css`.
4. **Run the same brief twice**, in two copies of the same fresh app, each in a new Claude Code
   agent with no memory of this work. The only difference: the "after" app had the skill in
   `.claude/skills/`. Each page was measured four ways: with the check, with `npm run build`, with
   axe 4.11.4 in a browser, and at 375px for horizontal scroll.
5. **Revise the skill from what the first "after" run got wrong, and run it again.**

## Before and after

|                                     | Before: no skill                               | After, first draft                | After, revised                    |
| ----------------------------------- | ---------------------------------------------- | --------------------------------- | --------------------------------- |
| Raw values in page CSS              | 9                                              | 0                                 | 0                                 |
| Primitive reads                     | 7 (`--haus-weight-bold` ×5, two leading steps) | 0                                 | 0                                 |
| Undefined or fallback tokens        | 0                                              | 0                                 | 0                                 |
| Brand ramps                         | 27 hex values named `--tidewater-*`            | OKLCH, derived steps marked       | OKLCH, 14 steps marked `DERIVED`  |
| haus components used                | 7                                              | 8                                 | 8                                 |
| Lines written (TSX and CSS)         | 960                                            | 570                               | 614                               |
| axe violations on the rendered page | 0                                              | 1 (Select placeholder at 3.56:1)  | 0                                 |
| Select has a visible label          | yes                                            | **no**                            | yes                               |
| Hero headline                       | 40px to 80px, weight 800, hard-coded           | 30px `display` role, gap reported | 30px `display` role, gap reported |
| `npm run build`                     | passes                                         | passes                            | passes                            |
| Agent tool calls, time              | 30, 5.5 min                                    | 23, 4.8 min                       | 28, 4.5 min                       |

The 9 raw values without the skill: three fluid `clamp()` headline sizes, two weights of 800, a
line-height of 1.02, a 4px accent border, a 3px focus shadow, and `--haus-focus-ring` overridden
in the page's own CSS. Each one works, and each one is a value the next page has to copy by hand
and a brand change won't reach.

**The run without the skill was good.** It found the READMEs in `node_modules`, wrote a brand file
in the shape of haus's own `vault.css`, and checked its contrast pairs. The skill didn't make the
page possible; it made the page consistent with haus. The run with the skill wrote 36% less code,
read nothing haus doesn't define, and said what it couldn't do instead of hard-coding around it.

**The run without the skill has the stronger hero.** An 80px headline at weight 800 suits a
campaign better than haus's 30px `display`. The skill is right to refuse the hard-coded value, but
the real finding is that haus has no type role for a campaign headline. That's a haus decision to
make, not a page's.

## What the first "after" run taught

The first draft told Claude what haus _is_, from its source and docs. But `haus-components` 3.2.0
on npm is behind the source in four ways:

- Select's `label` is an `aria-label` only.
- Its placeholder reads `ink-tertiary`.
- Field edges read `border-default`, not `border-control` (decision 0031).
- The README still says `haus-tokens`.

The run without the skill read the installed package, so it caught the label gap. The run with
the skill trusted the skill and shipped a Select with no visible label and a placeholder at
3.56:1.

So the revised skill adds **"Check the installed version"**: read `package.json`, and for 3.2.0 or
older, apply a workaround for each gap and name it in the report. It ends with one rule: when the
docs and the installed `.d.ts` disagree, the `.d.ts` is what will run. The second "after" run
followed it: visible label, placeholder and field edges set in the brand to pass, 0 axe
violations.

## The check was wrong three times

Testing it against real pages found three false positives, each fixed before the numbers above
were taken:

- **Relative colours.** It flagged `oklch(from var(--x) l c h / 0.1)`, which is how haus's own
  `brand.css` writes its inverse and backdrop entries.
- **Ramp names.** It accepted a brand's ramps only when they were named `--haus-*`, which counted
  27 of the first run's ramp declarations as raw values. A brand may name its ramps anything.
- **Restated entries in a group.** It flagged an entry restated inside a form group the brand
  supplies, but the brand contract makes groups all or nothing, so such an entry is required. It
  now flags only a group whose every entry equals haus's. That rule found one real case:
  `brands/core.css` restates the whole radius group, while its comment says core departs on two of
  the four.

## What this doesn't show

- **Triggering.** Each run was told where project skills live. Whether Claude picks the skill up
  unprompted, from its description alone, wasn't tested.
- **Sample size.** One brief, one run per condition. The direction is clear; the exact numbers
  would move from run to run.
- **Screen readers.** axe checks markup. Nobody listened to the page, and the toast's announcement
  in particular is untested.
- **Dark mode.** Client brands are light only, so only light was measured.

## What it found in haus

- **`haus-components` needs a release.** 3.2.0 predates the Select label, the placeholder role, the
  control-edge role and the package rename (#168, decision 0031).
- **There is no campaign-sized type role.** Every agency landing page will hit it.
- **`brands/core.css`**: the radius group equals haus's defaults, while the comment says otherwise.
- **Four stale lines in the docs**: fixed in this branch.

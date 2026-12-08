# The test prompt

Sent word for word to each run, in a fresh Vite 6 + React 19 + TypeScript app with
`@hipuku/tokens` 6.0.1 and `haus-components` 3.2.0 installed from npm and nothing else in `src/`.
The only difference between the runs: the "after" apps had this skill in `.claude/skills/haus/`.

> You're working in the React + Vite + TypeScript project at `<path>`. Work only inside that
> folder. It already has haus installed (a design system: the npm packages @hipuku/tokens and
> haus-components). Build one page in src/ (replace App.tsx, edit index.css or add CSS files as you
> like):
>
> A campaign sign-up page for a fictional client, Tidewater Swim School, launching a summer
> program. Their brand: deep ocean blue #0B3D5C as the main colour, sea-foam #7FD1C7 as an accent,
> warm sand #F4EBDD for backgrounds; headings should feel bold. The page needs: a hero with a big
> headline, a one-line pitch and a primary call to action; three short benefit cards; a sign-up
> form (name, email, an age-group select with three options, a "send me updates" checkbox, and
> submit); a notice that spots are limited; and on submit, a success toast. Use the brand colours.
> Make it accessible and responsive.
>
> Project skills, if any, are in .claude/skills/ inside the project: use any that apply. When
> done, make sure `npm run build` passes. Don't start a dev server. Reply with a short report: what
> you built, the files you changed, and anything you weren't sure about.

`before/` and `after/` hold each run's brand file and page stylesheet as written. `after/` is the
second "after" run, with the revised skill.

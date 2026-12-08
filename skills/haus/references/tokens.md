# haus token roles

Every role a page may read, generated from `semantics.css` and `motion.css` in `@hipuku/tokens` 6.0.1. If a name is not here, it does not exist. Palette steps (`--haus-damson-500`, `--haus-aronia-600` and the like) are primitives: never read them for colour.

## Surfaces

`--haus-color-surface-default`, `--haus-color-surface-subtle`, `--haus-color-surface-raised`, `--haus-color-surface-overlay`, `--haus-color-surface-sunken`, `--haus-color-surface-inverse`, `--haus-color-surface-disabled`, `--haus-color-surface-inverse-hover`

## Ink (text and icons)

`--haus-color-ink-primary`, `--haus-color-ink-secondary`, `--haus-color-ink-tertiary`, `--haus-color-ink-placeholder`, `--haus-color-ink-disabled`, `--haus-color-ink-inverse`, `--haus-color-ink-link`, `--haus-color-ink-on-primary`

## Borders

`--haus-color-border-subtle`, `--haus-color-border-default`, `--haus-color-border-strong`, `--haus-color-border-control`, `--haus-color-border-focus`, `--haus-color-border-disabled`, `--haus-color-border-inverse`, `--haus-color-border-inverse-hover`

## Primary

`--haus-color-primary-default`, `--haus-color-primary-hover`, `--haus-color-primary-pressed`, `--haus-color-primary-subtle`, `--haus-color-primary-on-subtle`, `--haus-color-primary-disabled`

## Info

`--haus-color-info-subtle`, `--haus-color-info-border`, `--haus-color-info-default`, `--haus-color-info-on-subtle`, `--haus-color-info-on-default`, `--haus-color-info-emphasis`

## Success

`--haus-color-success-subtle`, `--haus-color-success-border`, `--haus-color-success-default`, `--haus-color-success-on-subtle`, `--haus-color-success-on-default`, `--haus-color-success-solid`, `--haus-color-success-emphasis`

## Warning

`--haus-color-warning-subtle`, `--haus-color-warning-border`, `--haus-color-warning-default`, `--haus-color-warning-on-subtle`, `--haus-color-warning-on-default`, `--haus-color-warning-solid`, `--haus-color-warning-emphasis`

## Error

`--haus-color-error-subtle`, `--haus-color-error-border`, `--haus-color-error-default`, `--haus-color-error-on-subtle`, `--haus-color-error-on-default`, `--haus-color-error-emphasis`

## Backdrop

`--haus-color-backdrop`

## Space: inset (padding)

`--haus-space-inset-3xs`, `--haus-space-inset-2xs`, `--haus-space-inset-xs`, `--haus-space-inset-sm`, `--haus-space-inset-md`, `--haus-space-inset-lg`, `--haus-space-inset-xl`, `--haus-space-inset-2xl`, `--haus-space-inset-3xl`, `--haus-space-inset-4xl`, `--haus-space-inset-5xl`, `--haus-space-inset-6xl`, `--haus-space-inset-7xl`

## Space: gap (between siblings)

`--haus-space-gap-3xs`, `--haus-space-gap-2xs`, `--haus-space-gap-xs`, `--haus-space-gap-sm`, `--haus-space-gap-md`, `--haus-space-gap-lg`, `--haus-space-gap-xl`, `--haus-space-gap-2xl`, `--haus-space-gap-3xl`, `--haus-space-gap-4xl`, `--haus-space-gap-5xl`, `--haus-space-gap-6xl`, `--haus-space-gap-7xl`

## Space: stack (down a column)

`--haus-space-stack-3xs`, `--haus-space-stack-2xs`, `--haus-space-stack-xs`, `--haus-space-stack-sm`, `--haus-space-stack-md`, `--haus-space-stack-lg`, `--haus-space-stack-xl`, `--haus-space-stack-2xl`, `--haus-space-stack-3xl`, `--haus-space-stack-4xl`, `--haus-space-stack-5xl`, `--haus-space-stack-6xl`, `--haus-space-stack-7xl`

## Type families

`--haus-font-sans`, `--haus-font-mono`

## Type roles

Each role R has four tokens: `--haus-type-R-size`, `-weight`, `-leading`, `-tracking`. Set all four.

`body`, `body-lg`, `body-sm`, `display`, `heading`, `heading-lg`, `heading-sm`, `label-caption`, `label-eyebrow`, `label-field`, `label-lg`, `label-md`, `label-sm`, `label-xs`, `mono`, `mono-md`, `mono-sm`, `mono-xs`

## Weights

`--haus-weight-emphasis`, `--haus-weight-strong`

## Radius

`--haus-radius-control`, `--haus-radius-surface`, `--haus-radius-overlay`, `--haus-radius-marker`, `--haus-radius-pill`

## Elevation

`--haus-elevation-raised`, `--haus-elevation-floating`, `--haus-elevation-overlay`

## Border width

`--haus-border-width-default`, `--haus-border-width-thick`, `--haus-border-width-accent`

## Focus

`--haus-focus-ring`, `--haus-focus-ring-error`, `--haus-focus-outline-forced`, `--haus-focus-outline-offset`

## Opacity

`--haus-opacity-disabled`, `--haus-opacity-overlay`, `--haus-opacity-subtle`, `--haus-opacity-muted`

## Z-index

`--haus-z-base`, `--haus-z-raised`, `--haus-z-dropdown`, `--haus-z-sticky`, `--haus-z-overlay`, `--haus-z-modal`, `--haus-z-toast`, `--haus-z-tooltip`

## Component sizes and other roles

Read these only for the thing they name.

`--haus-modal-width-sm`, `--haus-modal-width-md`, `--haus-modal-width-lg`, `--haus-modal-width-xl`, `--haus-popover-width-sm`, `--haus-popover-width-md`, `--haus-popover-width-lg`, `--haus-popover-width-xl`, `--haus-motion-duration-emphasis`, `--haus-toast-width`, `--haus-toggle-track-width`, `--haus-marker-dot`, `--haus-marker-box`, `--haus-toggle-track-height`, `--haus-tooltip-width`, `--haus-popover-max-height`, `--haus-measure-sm`, `--haus-text-underline-offset`

## Motion

Durations: `--haus-duration-instant`, `--haus-duration-fast`, `--haus-duration-normal`, `--haus-duration-moderate`, `--haus-duration-slow`, `--haus-duration-reduced`

Easings: `--haus-ease-enter`, `--haus-ease-exit`, `--haus-ease-move`, `--haus-ease-spring`, `--haus-ease-linear`

Motion pairs (a duration and an easing per job): `--haus-motion-fade-in`, `--haus-motion-fade-out`, `--haus-motion-slide-in`, `--haus-motion-slide-out`, `--haus-motion-micro`, `--haus-motion-interactive`, `--haus-motion-press-duration`, `--haus-motion-press-easing`, `--haus-motion-press-scale`, `--haus-motion-highlight-duration`, `--haus-motion-highlight-easing`, `--haus-motion-feedback-duration`, `--haus-motion-feedback-easing`, `--haus-motion-layout-duration`, `--haus-motion-layout-easing`, `--haus-motion-popover-enter-duration`, `--haus-motion-popover-enter-easing`, `--haus-motion-popover-enter-offset`, `--haus-motion-popover-enter-scale`, `--haus-motion-popover-exit-duration`, `--haus-motion-popover-exit-easing`, `--haus-motion-dialog-enter-duration`, `--haus-motion-dialog-enter-easing`, `--haus-motion-dialog-enter-offset`, `--haus-motion-dialog-enter-scale`, `--haus-motion-dialog-exit-duration`, `--haus-motion-dialog-exit-easing`, `--haus-motion-sheet-enter-duration`, `--haus-motion-sheet-enter-easing`, `--haus-motion-sheet-enter-offset`, `--haus-motion-sheet-enter-scale`, `--haus-motion-sheet-exit-duration`, `--haus-motion-sheet-exit-easing`, `--haus-motion-toast-enter-duration`, `--haus-motion-toast-enter-easing`, `--haus-motion-toast-enter-offset`, `--haus-motion-toast-enter-scale`, `--haus-motion-toast-exit-duration`, `--haus-motion-toast-exit-easing`, `--haus-motion-indicator-duration`, `--haus-motion-indicator-easing`, `--haus-motion-draw-duration`, `--haus-motion-draw-easing`, `--haus-motion-stagger-step`, `--haus-motion-stagger-max`

## Values worth knowing

- Space ladder: `3xs` 2px, `2xs` 4px, `xs` 8px, `sm` 12px, `md` 16px, `lg` 20px, `xl` 24px, `2xl` 28px, `3xl` 32px, `4xl` 40px, `5xl` 48px, `6xl` 64px, `7xl` 80px. The same for inset, gap and stack.
- Type sizes: `display` 30px, `heading-lg` 24px, `heading` 20px, `heading-sm` 16px, `body-lg` 16px, `body` 14px, `body-sm` 13px. `display` is the largest role there is.

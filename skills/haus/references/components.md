# haus components

All 23 import from `haus-components` (npm) or install as `@hipuku/<kebab-name>` (registry).
`*` marks a required prop. Each line is from the component's source in `haus-components` 3.2.0. For
the full props table, read `https://docs.hipuku.dev/docs/components/<kebab-name>.md`.

## Actions

| Component    | Use it for                                                                                      | Key props                                                                                                                                                                   |
| ------------ | ----------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Button`     | Every button, and a link that looks like one (give it `href`).                                  | `variant` `primary \| secondary \| ghost \| text`, `tone` (five tones), `size` `sm \| md \| lg`, `loading`, `href`, `external`, `asChild`                                   |
| `IconButton` | A control that is only an icon.                                                                 | `icon`_, `label`_ (becomes its `aria-label`; wrap it in `Tooltip` if sighted users need the name too), `variant` `primary \| secondary \| ghost`, `tone`, `size`, `loading` |
| `Menu`       | A list of actions opened from a trigger. Children are `MenuItem`, `MenuSeparator`, `MenuLabel`. | `open`_, `onClose`_, `triggerRef`_, `aria-label`_, `align`, `placement`, `width`. `MenuItem`: `onSelect`, `icon`, `shortcut`, `tone` `neutral \| error`                     |

## Form fields

Every field takes `label`, `hint` and `error`, and wires them to the control itself. Don't add a
separate `<label>` or error text.

| Component    | Use it for                                                                               | Key props                                                                                                                                          |
| ------------ | ---------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Input`      | A single-line text field.                                                                | `label`, `hint`, `error`, `prefix`, `suffix`, `required`, plus every `<input>` attribute                                                           |
| `Textarea`   | Multi-line text.                                                                         | `label`, `hint`, `error`, `required`                                                                                                               |
| `Select`     | One choice from a list, drawn by haus (an option can carry a hint). **Controlled only.** | `options`* (`{ value, label, hint?, disabled? }[]`), `value`_, `onChange`_ `(value) => void`, `label`, `placeholder`, `hint`, `error`, `name`      |
| `RadioGroup` | One choice from a short visible set, with its question.                                  | `name`_, `options`_ (`{ value, label, hint?, disabled? }[]`), `label`, `value`/`defaultValue`, `onChange` `(value, event)`, `error`, `orientation` |
| `Checkbox`   | A yes/no that is submitted with a form.                                                  | `label`, `hint`, `error`, `indeterminate`, `onChange` `(checked, event)`                                                                           |
| `Toggle`     | A setting that applies the moment it is flipped (not for forms).                         | `label`, `description`, `size` `sm \| md`, `labelPosition`, `onChange` `(checked, event)`                                                          |

## Surfaces and structure

| Component    | Use it for                                            | Key props                                                                                                                                            |
| ------------ | ----------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Card`       | A surface that groups content.                        | `variant` `default \| elevated \| outlined`, `padding` (boolean), `as` `div \| article \| section \| li \| aside`, `asChild`                         |
| `Divider`    | A rule between things.                                | `orientation`, `spacing` `none \| sm \| md \| lg`, `decorative`                                                                                      |
| `Tabs`       | A tablist and its panel, or a segmented mode switch.  | `items`* (`{ value, label, disabled? }[]`), `value`_, `onValueChange`_, `appearance` `underline \| segmented`, `size`; children are the active panel |
| `EmptyState` | What stands in for content that isn't there, and why. | `title`*, `description`, `action`, `icon`, `headingLevel` `2`-`6`, `live`                                                                            |

## Feedback and status

| Component | Use it for                                                                                                                      | Key props                                                                                                                                                                       |
| --------- | ------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Callout` | An inline notice that stays beside the thing it is about.                                                                       | `tone`, `icon` (or `false` for none), `live` `off \| polite \| assertive`; the message is its children. It has no `title` prop: `title` would become the HTML tooltip attribute |
| `Toast`   | How a transient notice looks, and that it is announced. **Where and when it shows is yours**: position it and time it yourself. | `title`*, `description`, `tone`, `appearance`, `action`, `onClose`                                                                                                              |
| `Badge`   | A short status word.                                                                                                            | `tone` (five tones plus `primary`), `appearance` `subtle \| solid`, `dot`, `as`                                                                                                 |
| `Spinner` | A busy indicator that says what it waits for.                                                                                   | `size` `text \| sm \| md`, `label`, `announcedBy`                                                                                                                               |
| `Avatar`  | A person: initials from a name, with a colour derived from it.                                                                  | `name`, `alt`, `size` `xs \| sm \| md \| lg \| xl`, `status` `online \| away \| busy \| offline`                                                                                |

## Overlays

| Component       | Use it for                                                    | Key props                                                                                                                                                  |
| --------------- | ------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Modal`         | A dialog that traps focus and gives it back.                  | `open`_, `onClose`_, `title` **or** `aria-label`* (one of them), `size` `sm \| md \| lg \| xl`, `footer`, `initialFocus`, `dismissOnBackdrop`, `placement` |
| `Drawer`        | A panel sliding in from an edge: settings, a record, filters. | as Modal, plus `side` `start \| end`                                                                                                                       |
| `ConfirmDialog` | "Are you sure?"                                               | `open`_, `title`_, `description`_, `confirmLabel`_, `onConfirm`_, `onCancel`_, `tone` `neutral \| error`, `kind` `confirm \| alert`, `pending`             |
| `Popover`       | A floating panel anchored to a trigger.                       | `open`_, `onClose`_, `triggerRef`*, `align`, `placement` `bottom \| top`, `width`, `role`                                                                  |
| `Tooltip`       | A short description of a control, on hover and focus.         | `content`* (string), `placement` `top \| bottom`, `delay`; exactly one child element                                                                       |

## Not in haus

There are no layout components (Stack, Grid, Container, Section), no Link (use `Button
variant="text" href=…`, or a plain `<a>` coloured with `--haus-color-ink-link`), no Table, no
DatePicker, no Accordion and no Navbar. Build these in your own CSS from token roles, and say in
your report that you did.

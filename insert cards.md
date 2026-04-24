# Claude Code Prompt — Insert Problem Card Body Text

The problem card body text has been written and humanized. Your job is to insert it into the existing data file. Do not change anything else.

---

## What to do

Open `src/data/content.ts` and find the `problemCards` array.

Each card object should already have `icon`, `title`, and `body` fields. Replace the `body` value (currently an empty string or `// TODO:` comment) for each card with the text below.

---

## Card body text to insert

Match each entry by `title` exactly.

**Title:** `Resolving holiday hunger`
**Body:** [PASTE HUMANIZED CARD 1 TEXT HERE]

---

**Title:** `Accessible, active and free activities`
**Body:** [PASTE HUMANIZED CARD 2 TEXT HERE]

---

**Title:** `Cost barriers`
**Body:** [PASTE HUMANIZED CARD 3 TEXT HERE]

---

**Title:** `Supporting well-being and development`
**Body:** [PASTE HUMANIZED CARD 4 TEXT HERE]

---

**Title:** `Reducing inequality`
**Body:** [PASTE HUMANIZED CARD 5 TEXT HERE]

---

**Title:** `Providing safe and fun activities`
**Body:** Gymnastics, cheerleading, football, dance, exercises, musical instruments, drawing, baking, and so much more!

---

## Rules

- Only edit the `body` field for these six cards — touch nothing else
- Do not reformat, rename, or reorder anything in the file
- Run `npx tsc --noEmit` after the edit to confirm no type errors

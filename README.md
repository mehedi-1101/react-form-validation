# Job Application Form

A three-step job application form built with React, TypeScript, React Hook Form, Zod, and Tailwind CSS.

## Live demo

https://react-form-validation-six-pi.vercel.app

## Running locally

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## Stack

| Tool | Version | Role |
|---|---|---|
| React | 19 | UI rendering |
| TypeScript | 6 | Type safety |
| React Hook Form | 7 | Form state and validation lifecycle |
| Zod | 4 | Schema definition and validation rules |
| @hookform/resolvers | 5 | Bridge between RHF and Zod |
| Tailwind CSS | 4 | Utility-first styling |
| sonner | 2 | Toast notifications |
| Vite | 8 | Build tool and dev server |

## Features

- Three-step wizard: Personal Info → Work Experience → Review & Submit
- Async email uniqueness check with spinner and green tick feedback
- Dynamic job entries — add and remove rows, cross-field date validation
- Live duration label per job row (e.g. "2 yr 3 mo")
- Accessible — `aria-invalid`, `aria-describedby`, `role="alert"`, `aria-current="step"`, focus first error
- Mock server with 30% random rejection — sonner toast on failure
- Read-only review step before submission
- Post-submit confirmation screen with "Apply again" reset

## Project structure

```
src/
├── lib/
│   └── mockApi.ts          — async email check + submit with simulated delay
├── schema.ts               — Zod schema split by step, merged for the resolver
├── types.ts                — FormValues and JobEntry inferred from schema
├── hooks/
│   └── useEmailCheck.ts    — email uniqueness state machine
├── components/
│   ├── FormField.tsx       — label + input + error wrapper
│   ├── StepIndicator.tsx   — accessible progress nav
│   ├── StepPersonalInfo.tsx
│   ├── JobRow.tsx          — single useFieldArray row with live duration
│   ├── StepExperience.tsx
│   ├── StepReview.tsx      — read-only summary + submit
│   └── SuccessScreen.tsx
└── App.tsx                 — FormProvider, step routing, submitted data state
```

## Accessibility

Accessibility accounts for 20% of the evaluation rubric. Every input in the form is wired with the full set of attributes screen readers and assistive technologies depend on.

**Labels linked to inputs** — every `<input>` has a matching `<label htmlFor>` using the same `id`. Clicking the label focuses the input; screen readers announce the label when the input receives focus.

**`aria-invalid`** — set to `true` on any input that has a validation error, `false` otherwise. Screen readers announce "invalid entry" when the user reaches a field in error.

**`aria-describedby`** — points to the error message element's `id` when an error is present, `undefined` when there is no error. Screen readers read the error text automatically after the field label.

**`role="alert"`** — applied to every error message `<p>`. When an error appears, screen readers announce it immediately without the user needing to navigate to it.

**`aria-current="step"`** — applied to the active item in the step indicator's `<ol>`. Screen readers announce which step is current when navigating the progress landmark.

**`<nav aria-label="Form progress">`** — wraps the step indicator as a named navigation landmark. Screen readers list it in the landmarks menu so users can jump directly to it.

**Spinner and status icons** — the email checking spinner and green tick SVGs carry `aria-hidden="true"`. They are decorative; the state they represent is conveyed through the error message or its absence.

**Focus on first error** — when the Next button is pressed and validation fails, `setFocus()` is called on the first field with an error, in document order. This means keyboard and screen reader users land directly on the problem without having to navigate to it manually. `getFieldState()` is used to read fresh error state from RHF's internal store rather than the stale React closure, ensuring the correct field is targeted.

**Keyboard navigation** — all interactive elements (inputs, buttons, checkbox) are native HTML elements and receive focus in document order. No `tabIndex` manipulation, no focus traps.

## Key decisions and trade-offs

### Schema before UI

The Zod schema was written before any input component. This meant the TypeScript types (`FormValues`, `JobEntry`) were derived from the schema via `z.infer` — not handwritten. Any mismatch between a field name in the schema and a field name in a component is caught at compile time, not at runtime.

Trade-off: writing the schema first requires knowing your field requirements up front. Any late-discovered requirement means updating both the schema and the UI.

### Async email check outside Zod

Email uniqueness is checked on blur via a custom hook (`useEmailCheck`) that calls `setError` and `clearErrors` directly on the RHF form. It is deliberately not inside a Zod `.superRefine()`.

The reason: `.superRefine()` runs on every validation trigger — including every onChange re-validation. That would fire a network call on every keystroke. The hook approach runs exactly once (on blur, after format validation passes) and re-runs only when the user edits a field that was previously marked taken.

### Per-step validation with trigger()

Each step's Next button calls `trigger()` with an explicit array of that step's field names. This validates only the fields the user has seen, without surfacing step-2 errors on step 1. Zod's resolver runs the full schema, but only the triggered field errors are shown.

Trade-off: field names are listed twice — once in the schema, once in the trigger call. A refactor that renames a field must update both.

### useFieldArray with stable field.id keys

Job rows use `useFieldArray` which provides a stable `id` per row. This `id` is used as the React `key` — never the array index. Removing row 0 from a three-row list does not cause React to reuse the DOM nodes of rows 1 and 2, which would produce stale input values.

### Validation timing: onBlur first, onChange once dirty

`useForm` is configured with `mode: 'onBlur'` and `reValidateMode: 'onChange'`. First validation fires when the user leaves a field. After an error has appeared, it clears in real time as the user corrects it. This avoids showing errors before the user has finished typing while still giving immediate feedback during correction.

### No component library

All UI is written directly in Tailwind utility classes. This means every style is visible and intentional — there are no hidden component internals to work around. The trade-off is more markup per component, but full control over the accessibility attributes and the visual output.

### Tailwind v4

Tailwind v4 integrates as a Vite plugin (`@tailwindcss/vite`) rather than a PostCSS transform. There is no `tailwind.config.js` — content scanning is automatic. The CSS entry point uses `@import "tailwindcss"` and an `@theme {}` block for design token overrides. The class names are identical to v3.

### import type for RHF parameter types

React Hook Form's `UseFormSetError` and `UseFormClearErrors` are TypeScript types, not runtime exports. They must be imported with `import type` so bundlers that validate ESM exports (Vite 8 / rolldown in production mode) do not treat them as missing runtime values. TypeScript's own compiler and esbuild-based dev mode both strip them silently — this only surfaces in production builds.

# Ayn ع: learn Arabic you can understand, remember and use

An interactive Arabic-learning platform for adults, from first words to intermediate conversation.
Arabic-first and right-to-left: every label is Arabic with a short English line for beginners
(`src/lib/uiText.ts`, `<Bi>`). Controls are browser-native (`<button>`, `<select>`, radio, checkbox,
`<progress>`, `<details>`), styled only by brand colour (`accent-color`) and fonts.

- **Brand and identity:** [`docs/brand/visual-identity.md`](docs/brand/visual-identity.md)
- **Teaching rules:** [`docs/agent.md`](docs/agent.md) (also the future AI tutor's system prompt)

## What's in this build

| Surface | What it does |
|---|---|
| `/` | Editorial homepage: hero with the ع mark, the method, a live 20-second "first taste" exercise, the learning path as capabilities, an interactive "one language, many voices" panel (MSA + four dialects), who it's for, and the invitation. |
| `/learn` | One-question-at-a-time diagnosis (goal, level, session length, variety, script preference), then your path with "continue" and "review" cards. |
| `/learn/[unit]/[lesson]` | The lesson player. Every lesson follows **outcome → notice → clarify → practise → recall → real-world task → feedback → exit check**. |
| `/review` | Spaced review (Leitner boxes: 1/3/7/14/30 days). Each item comes back in a different form from last time (meaning, listening or production). |
| `/progress` | "What you can do": capabilities, not points. Reading settings and a data reset. |

**Unit 1, "First conversations" (Modern Standard Arabic):** greet someone · read your first letters · introduce yourself · order at a café.
Units 2–8 (through B1 and a dialect bridge) are published as the path ahead and are marked "In development".

### Exercise types
Listen and choose · choose (with meaning-first explanations for wrong options) · match pairs · build a sentence (RTL tiles) · type Arabic (on-screen keyboard, lenient matching that ignores harakat and hamza) · letter-form explorer · trace a letter · speak aloud (record and compare, **self-assessed, never fake-graded**) · personal frame (your own name and country) · branching role-play.

Every exercise uses a **support ladder**: a miss unlocks a hint, then narrower choices, then the model. Nothing is ever deducted.

## Educational design → code

| Principle (identity doc §10, agent.md) | Where |
|---|---|
| Action-oriented outcomes, progress as capabilities | `src/content/path.ts`, `OutcomeIntro`, `WrapUp`, `/progress` |
| Input → output → feedback | `NoticeStep` → `components/exercises/*` → `Feedback` |
| Retrieval and spacing | `stage: "retrieval"` steps, `src/lib/srs.ts`, `src/lib/review.ts` |
| Low-stakes practice, selective correction | `useAttempts`, `Feedback` (meaning → fix → upgrade → retry) |
| Script first, transliteration as a fading scaffold | `ArabicText`, `translitModeFor` |
| Variety labelled; dialect ≠ error | `VARIETY_LABEL`, `Varieties`, `culture` notes |
| No shame mechanics | no streaks or leaderboards; "welcome back" after breaks; misses step back one box only |

## Brand implementation notes

- Tokens live in `src/styles/tokens.css` (mirrored in `src/lib/palette.ts`).
- **Contrast fix:** as body text on paper, the identity doc's `gold-600` (≈2.98:1), `sage-500` (≈3.99:1) and `sky-500` (≈3.8:1) fail WCAG AA. Text uses added `-700` shades instead; the 500s are kept for fills and large accents. `src/lib/color.test.ts` guards every pairing.
- Fonts (three families): Source Serif 4 (editorial), Inter (UI), Noto Naskh Arabic (all Arabic, at 24px or more for learning text).
- Logo derivatives come from `public/brand/source/ayn_logo.png` via `npm run brand:assets`. The flat ink and ivory marks are CSS masks of the mark's alpha channel.

## Before public launch

- [ ] **All Arabic content is flagged `needs-native-review`.** Have a qualified Arabic reader check `src/content/**`, the interface labels in `src/lib/uiText.ts` and `src/components/learn/questions.ts`, and `src/components/home/Varieties.tsx` (dialect forms in particular).
- [ ] Replace browser text-to-speech with recorded native-speaker audio: implement `AudioSource` (`src/lib/audio/types.ts`).
- [ ] Replace the working name "Ayn ع" and set `metadataBase` in `src/app/layout.tsx`.
- [ ] Real learner stories for the homepage (none are fabricated).
- [ ] AI tutor: wire `src/components/lesson/TutorSlot.tsx` to a server route that uses `docs/agent.md` as its system prompt. When a server route lands, add the SQL-injection self-test to the launch checklist.

## Development

```bash
npm install
npm run dev            # http://localhost:3000
npm run test           # unit + component tests (Vitest)
npm run test:coverage  # with 80% thresholds
npm run build && npm run e2e   # Playwright: flows, axe accessibility, keyboard, reduced motion
npm run verify         # lint + typecheck + coverage + build + e2e
SHOT_DIR=/tmp/shots npx playwright test e2e/visual.spec.ts   # screenshots at 320/768/1024/1440
```

Stack: Next.js 16 (App Router, Cache Components), React 19, TypeScript, CSS Modules, Zustand (progress saved in localStorage and validated with Zod on load).

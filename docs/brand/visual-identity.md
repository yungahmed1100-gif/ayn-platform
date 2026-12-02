# ع — Visual Identity System

**Working brand name:** ع  
**Product:** Arabic-learning platform for adult self-learners  
**Primary audience:** Adults learning Arabic for travel, culture, personal growth, and meaningful everyday communication  
**Brand direction:** Modern Editorial Arabic  
**Document status:** Foundation system; replace the working name when the final brand name is approved.

---

## 1. Brand idea

ع is an invitation into Arabic. The identity should make Arabic feel intelligent, human, culturally rich, and attainable without making the learner feel like they are entering a formal classroom.

The brand should balance three qualities:

- **Editorial:** considered typography, strong whitespace, clear hierarchy, and the feeling of a well-made magazine or cultural publication.
- **Warm:** encouraging language, generous pacing, welcoming color, and low-pressure practice.
- **Useful:** every lesson should move the learner toward a real communicative outcome.

The visual identity must avoid two extremes: generic language-app styling and decorative “Arabian” clichés. Do not use ornamental arches, excessive geometric patterns, faux-gold luxury effects, desert clichés, or stereotypical imagery as the main brand language.

### Positioning statement

> A thoughtful, welcoming way for adults to learn Arabic through real language, real culture, and small moments of confident use.

### Brand promise

> Learn Arabic you can understand, remember, and use.

### Personality

The brand is:

- Curious, not showy.
- Precise, not intimidating.
- Culturally respectful, not folkloric.
- Encouraging, not childish.
- Editorial, not corporate.
- Calmly ambitious, not urgent or gamified for its own sake.

### Audience insight

Adult beginners often want a meaningful connection to Arabic but feel blocked by the script, unfamiliar sounds, dialect variation, and fear of making mistakes. The identity should therefore create psychological safety while making progress visible.

---

## 2. Logo system

### Primary mark

The primary mark is the Arabic letter **ع** rendered as elegant calligraphy in a simplified, recognizable form. It is the central brand asset and should be treated as a symbol of entry into the language, not merely as a decorative letter.

Reference asset: [Arabic ع logo](/home/ubuntu/arabic_ayn_logo.png)

### Clear space

Use clear space equal to the height of the inner bowl of the mark on all sides. No text, border, icon, or image may enter this area.

### Minimum size

- Digital primary mark: 24 px tall minimum.
- Favicon or app icon: 16 px minimum, using the simplified mark only.
- Print: 8 mm minimum where reproduction quality allows.

### Approved configurations

1. **Symbol only:** for favicon, app icon, avatar, lesson completion, and small UI placements.
2. **Symbol plus wordmark:** for the website header and marketing materials once the final name is approved.
3. **Large editorial mark:** oversized crop or watermark in hero sections, never competing with the main action.

### Color versions

- Gold mark on Ink background: preferred premium version.
- Ink mark on Ivory background: preferred editorial version.
- Ivory mark on Ink background: approved reversed version.
- Gold mark on white: use only when contrast remains sufficient.

### Do not

Do not stretch, rotate, outline, bevel, add shadows, place the mark over busy photography, recolor it with gradients that reduce legibility, or combine it with unrelated Arabic ornaments.

---

## 3. Color system

The palette is built around a warm editorial yellow-gold. Gold is a signal of attention and progress, not a metallic decoration applied everywhere.

### Core colors

| Token | Hex | Use |
|---|---:|---|
| `--ink-950` | `#171613` | Main dark background, high-contrast text on light surfaces |
| `--ink-800` | `#302D27` | Secondary dark surfaces, headings |
| `--paper-50` | `#FAF8F1` | Main page background |
| `--paper-100` | `#F2EEE3` | Cards, dividers, soft sections |
| `--gold-500` | `#D9A928` | Primary brand color, active states, progress |
| `--gold-600` | `#B98913` | Gold on light backgrounds, borders, emphasis |
| `--gold-200` | `#F1D98B` | Soft highlight, selected backgrounds |
| `--clay-500` | `#B9684E` | Warm secondary accent, cultural/editorial emphasis |
| `--sage-500` | `#6E806A` | Success, pronunciation confidence, calm support |
| `--sky-500` | `#5F8490` | Information, listening, links |
| `--error-600` | `#A94F46` | Errors and critical states only |

### Color ratios

Use approximately 60% paper, 25% ink, 10% gold, and 5% supporting accents across a typical page. Gold should guide attention, not fill the entire interface.

### Accessibility

- Use `--ink-950` or `--ink-800` for primary text on paper backgrounds.
- Use `--gold-600`, not `--gold-500`, for body-sized text on paper.
- Never use gold text on white for small text.
- Never communicate status through color alone; pair it with an icon, label, or text.
- Check contrast for every new component using WCAG 2.2 AA as the minimum target.

---

## 4. Typography

Typography must make Arabic feel native to the brand while keeping English explanations highly legible.

### Recommended families

- **Arabic display:** `Noto Kufi Arabic` or `IBM Plex Sans Arabic` for headings, navigation, and UI labels.
- **Arabic reading:** `Noto Sans Arabic` or `Noto Naskh Arabic` for longer Arabic examples and cultural texts.
- **Latin interface:** `Inter` or `IBM Plex Sans`.
- **Editorial accent:** `Cormorant Garamond` or `Source Serif 4`, used sparingly for English quotes, cultural notes, or campaign headlines.

Load Arabic and Latin subsets intentionally. Do not use more than three font families in one experience.

### Type hierarchy

- Display: 56–76 px desktop, 40–52 px mobile; tight but comfortable line height.
- H1: 42–56 px desktop, 32–40 px mobile.
- H2: 30–38 px desktop, 26–32 px mobile.
- H3: 22–28 px.
- Body: 17–19 px with 1.55–1.7 line height.
- Small/UI: 13–15 px; never use small text for essential instructions.
- Arabic learning examples: minimum 24 px when the learner is expected to read the script.

### Arabic typography rules

- Use correct right-to-left direction and bidirectional isolation for mixed Arabic and Latin text.
- Keep Arabic examples visually separate from transliteration and translation.
- Never rely on transliteration as the only representation of Arabic.
- Introduce vowel marks when pedagogically useful, then show natural unvowelled forms as the learner progresses.
- Do not justify Arabic paragraphs; use comfortable ragged edges.
- Keep Arabic line length shorter than English line length for readability.

---

## 5. Layout and composition

### Editorial principles

- Use generous margins and deliberate asymmetry.
- Let one idea dominate each screen.
- Pair a short headline with a concrete learner outcome.
- Use full-bleed cultural imagery only when it adds context.
- Prefer a calm vertical rhythm over dense dashboard layouts.
- Use thin rules, small labels, and captions to create an editorial structure.

### Spacing scale

Use a 4 px base unit:

`4, 8, 12, 16, 24, 32, 48, 64, 80, 96, 128`

Cards should normally use 24–32 px internal padding. Avoid placing more than one primary call to action in a visual block.

### Shape language

- Soft editorial rectangles with 12–20 px radius.
- Occasional circular or organic crops for images.
- Avoid excessive pills; reserve them for status, level, or compact metadata.
- Use hairline borders in `--paper-100` or translucent white on dark backgrounds.

### Pattern language

A subtle pattern may be derived from the negative space of the **ع** mark. It must be low contrast, large-scale, and used only in backgrounds or dividers. Never turn the identity into a repetitive ornamental tile.

---

## 6. Website experience

### Homepage structure

1. **Hero:** clear promise, one primary action, the ع mark, and an editorial image or typographic composition.
2. **Proof of method:** explain that lessons combine understanding, speaking, reading, writing, and feedback.
3. **First useful outcome:** show a small real-world task a beginner can complete.
4. **Learning path:** display level progression without suggesting that progress is a race.
5. **Cultural context:** show how language and culture are connected without presenting one monolithic Arab identity.
6. **Social proof:** learner stories focused on confidence and use, not only streaks.
7. **Final invitation:** low-pressure call to begin.

### Suggested hero copy

**English interface option:**

> Arabic, one meaningful moment at a time.

> Learn to understand, speak, read, and use Arabic with confidence.

Primary CTA: **Start learning**  
Secondary CTA: **See how it works**

**Arabic brand accent:**

> العربية تفتح لك أبوابًا جديدة

Use Arabic as an invitation and learning object, with an English explanation immediately available for beginners.

### Lesson screen

Every lesson should make the learner answer four questions quickly:

- What am I learning?
- Why is it useful?
- What should I try now?
- How do I know I am improving?

A lesson screen should contain:

- A clear outcome written as an action.
- A short input item: dialogue, audio, image, or text.
- A low-stakes attempt.
- Feedback and one useful correction.
- A retrieval moment from an earlier lesson.
- A short real-world transfer task.

### Progress design

Show progress through capabilities, not only points. Examples:

- “Can greet someone and ask their name.”
- “Can recognize 12 common Arabic letters.”
- “Can order a drink using a polite phrase.”
- “Can understand the main idea of a short introduction.”

Avoid punitive loss mechanics, public leaderboards by default, and streaks that shame adults for missing a day.

---

## 7. Photography and illustration

### Photography

Use candid, human, contemporary images: adult learners, signs, cafés, public transport, books, streets, conversation, handwriting, and everyday moments across Arabic-speaking communities.

Images should show variety across countries, skin tones, ages, clothing, urban and rural environments, and dialect communities. Do not imply that one country or appearance represents all Arabic.

### Illustration

Use restrained editorial illustration with flat fields, ink-like lines, paper textures, and gold accents. Illustrations should clarify a phrase, context, or cultural detail. They should not replace authentic people and places when representation matters.

### Avoid

- Generic stock photos of smiling people pointing at a laptop.
- Decorative pseudo-Arabic lettering.
- Romanticized desert imagery as the default.
- Cultural props used without context.
- AI-generated Arabic text in artwork unless it has been checked by a qualified Arabic reader.

---

## 8. Iconography, audio, and motion

### Icons

Use a simple 1.5–2 px line system with rounded ends. Icons should be recognizable at small sizes and support, not replace, labels.

Recommended learning icons:

- Ear: listening.
- Speech bubble: speaking.
- Eye: reading.
- Pen: writing.
- Loop arrow: review.
- Spark or dot: new item.
- Check: mastered for now.

### Audio

Audio is a first-class learning asset. Provide play, replay, speed, and transcript controls. Label the variety or dialect when relevant. Never present one pronunciation as the only legitimate Arabic pronunciation when variation is relevant.

### Motion

Motion should feel calm and purposeful:

- 150–250 ms for UI feedback.
- Gentle reveal for new lesson sections.
- Subtle gold pulse when a learner completes a meaningful task.
- No casino-like confetti, flashing rewards, or motion that distracts from reading Arabic.

Respect `prefers-reduced-motion`.

---

## 9. Voice and messaging

### Voice

Write like a patient, culturally aware tutor who respects the learner’s adult intelligence.

Use:

- Plain English explanations.
- Short, concrete instructions.
- Encouragement tied to observable effort or improvement.
- Arabic examples with translation and pronunciation support when useful.
- Cultural nuance without overgeneralization.

Avoid:

- “Arabic is impossible.”
- “Native-like in 30 days.”
- Childish praise.
- Shame, guilt, or pressure.
- Treating mistakes as failure.
- Presenting dialect or cultural claims as universal.

### Microcopy examples

- “Try it once. You can replay the audio.”
- “That was understandable. Here is a more natural version.”
- “You recognized the word in context. Now use it in a short sentence.”
- “There are regional variations. This lesson uses Modern Standard Arabic.”

---

## 10. Educational design principles

The platform should use an action-oriented, communicative model. Lessons should lead to realistic tasks and help learners act as social users of Arabic, not only complete exercises. The Council of Europe describes this approach as integrating the classroom with genuine communicative practices, using reception, production, interaction, and mediation across scenarios. [1]

The learning loop should balance comprehensible input, learner output, and feedback. Learners need to understand language, produce it, and receive useful correction. [2]

Use retrieval and spacing rather than massed review. Revisit vocabulary and structures after a delay, in different contexts, and with gradually reduced support. Retrieval should feel effortful but achievable. [3] [4]

Design for low-stakes practice. Adults need repeated opportunities to attempt Arabic without fear of public embarrassment. Feedback should preserve meaning first, then improve accuracy and naturalness.

Teach vocabulary and grammar together in context. Introduce a useful phrase, show what it means, draw attention to one pattern, and ask the learner to use it in a new situation. Do not make grammar terminology the gateway to participation.

Use task repetition with variation. Let learners repeat a communicative task with a new person, place, constraint, or intention so that fluency and control improve without making the experience feel like identical drilling. [4]

Support learner autonomy. Give learners choices about review, explain why an activity matters, and make it easy to continue with short sessions. The platform should help learners build a sustainable practice habit rather than depend on constant novelty.

---

## 11. Design tokens starter block

```css
:root {
  --ink-950: #171613;
  --ink-800: #302D27;
  --paper-50: #FAF8F1;
  --paper-100: #F2EEE3;
  --gold-500: #D9A928;
  --gold-600: #B98913;
  --gold-200: #F1D98B;
  --clay-500: #B9684E;
  --sage-500: #6E806A;
  --sky-500: #5F8490;
  --error-600: #A94F46;

  --font-arabic-ui: "IBM Plex Sans Arabic", "Noto Kufi Arabic", sans-serif;
  --font-arabic-reading: "Noto Sans Arabic", "Noto Naskh Arabic", serif;
  --font-latin-ui: "Inter", "IBM Plex Sans", sans-serif;
  --font-editorial: "Source Serif 4", Georgia, serif;

  --radius-card: 16px;
  --radius-control: 10px;
  --shadow-card: 0 12px 32px rgba(23, 22, 19, 0.08);
  --focus-ring: 0 0 0 3px rgba(217, 169, 40, 0.38);
}
```

---

## 12. Launch checklist

Before launch, confirm:

- The logo remains recognizable at small sizes.
- Gold is not used as the only indicator of interaction or status.
- All Arabic content uses correct RTL handling.
- Arabic examples have been reviewed by a qualified Arabic speaker.
- Every lesson has a concrete outcome and a low-stakes attempt.
- Lessons include input, output, feedback, and spaced retrieval.
- Progress describes capabilities rather than only points or streaks.
- Images represent Arabic-speaking communities with context and variety.
- Keyboard navigation, screen readers, contrast, captions, transcripts, and reduced motion are supported.
- The final brand name and wordmark replace the temporary “ع” working name before public launch.

---

## References

[1]: https://www.coe.int/en/web/common-european-framework-reference-languages/the-action-oriented-approach "Council of Europe: The action-oriented approach"

[2]: https://learningcenter.unc.edu/tips-and-tools/learning-a-second-language/ "UNC Learning Center: Learning Languages"

[3]: https://www.teachingenglish.org.uk/professional-development/teachers/teaching-knowledge-database/q-s/retrieval "British Council TeachingEnglish: Retrieval"

[4]: https://gianfrancoconti.com/2025/03/27/the-science-of-modern-language-teaching-success-the-top-10-research-backed-instructional-techniques/ "The science of modern language teaching success: research-backed instructional techniques"

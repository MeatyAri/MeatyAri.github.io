---
name: Arian Rahmatpour CV
description: A CV set as annotated sentences, with labeling arcs in one blue and a lime marker on predicates.
colors:
  annotation-blue: "#1238d6"
  annotation-blue-deep: "#0b269b"
  marker-lime: "#d6f24a"
  ink: "#111318"
  soft-ink: "#474c5c"
  pale-blue: "#e8edff"
  paper: "#ffffff"
typography:
  display:
    fontFamily: "Gabarito, Trebuchet MS, sans-serif"
    fontSize: "clamp(2.2rem, 4.3vw, 4rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  entry-large:
    fontFamily: "Gabarito, Trebuchet MS, sans-serif"
    fontSize: "clamp(2.3rem, 4.2vw, 3.95rem)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Gabarito, Trebuchet MS, sans-serif"
    fontSize: "clamp(2.1rem, 3.6vw, 3.5rem)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Gabarito, Trebuchet MS, sans-serif"
    fontSize: "clamp(1.75rem, 2.7vw, 2.6rem)"
    fontWeight: 700
    lineHeight: 1.14
    letterSpacing: "-0.025em"
  statement:
    fontFamily: "Gabarito, Trebuchet MS, sans-serif"
    fontSize: "clamp(1.5rem, 2.7vw, 2.5rem)"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "-0.015em"
  lead:
    fontFamily: "Gabarito, Trebuchet MS, sans-serif"
    fontSize: "clamp(1.25rem, 1.75vw, 1.625rem)"
    fontWeight: 400
    lineHeight: 1.45
  body:
    fontFamily: "Gabarito, Trebuchet MS, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.55
  arc-label:
    fontFamily: "Gabarito, Trebuchet MS, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
rounded:
  none: "0px"
spacing:
  gut: "clamp(20px, 4.45vw, 72px)"
  gap: "clamp(72px, 9vw, 144px)"
components:
  button-primary:
    backgroundColor: "{colors.annotation-blue}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "18px 28px"
  button-primary-hover:
    backgroundColor: "{colors.marker-lime}"
    textColor: "{colors.ink}"
  picker:
    backgroundColor: "{colors.annotation-blue-deep}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "16px 22px 17px"
  picker-hover:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.annotation-blue}"
  picker-pressed:
    backgroundColor: "{colors.marker-lime}"
    textColor: "{colors.ink}"
  marker:
    backgroundColor: "{colors.marker-lime}"
    textColor: "{colors.ink}"
    padding: "0.04em 0.13em 0.07em"
---

# Design System: Arian Rahmatpour CV

## Overview

**Creative North Star: "The Annotated Sentence"**

The page looks like a sentence that a linguist has marked up. Large bold sentences carry the content, a lime marker sits on each predicate, and right-angle arcs with drawn arrowheads connect words to their roles, as in treebank annotation. The devices come from the research itself, so the page does the task it describes.

Everything else is quiet and flat: white paper, one typeface, square corners, no cards. Colour arrives as full-width fields of blue, lime or pale blue that separate the major parts of the page. It is not a startup landing page, a generic developer portfolio, or plain text.

**Key Characteristics:**
- Entry headings are first-person sentences with the predicate marked.
- One blue draws every arc and link on light ground.
- Lime is a marker first, and a whole field once.
- Flat, square and borderless; scale and colour do the grouping.
- Arcs are drawn from live word positions and turn to the sides on narrow screens.

## Colors

Two saturated colours, blue and lime, on white with near-black text.

### Primary
- **Annotation Blue** (#1238d6): arcs, role labels, links and focus rings on light ground, section headings on white and pale blue, the primary button, and full fields (the example section and the footer).
- **Deep Annotation Blue** (#0b269b): resting picker buttons inside a blue field.

### Secondary
- **Marker Lime** (#d6f24a): the predicate marker, the pressed or hovered control, text selection, one full field, and opinion-role arcs, labels and focus rings inside a blue field.

### Neutral
- **Ink** (#111318): body text, entry headings, and all text on lime.
- **Soft Ink** (#474c5c): role, place and date lines, and project status lines.
- **Pale Blue** (#e8edff): the quiet field behind education and tools.
- **Paper** (#ffffff): default ground; text and semantic-role arcs inside a blue field.

### Named Rules
**The Marker Rule.** In running text, lime marks a predicate or expression and nothing else. Text on lime is always ink.

**The Two Layers Rule.** Inside the blue field, lime is the opinion-role layer and white is the semantic-role layer. The colours are never swapped, and each layer also has a written label and its own side of the sentence.

## Typography

**Display and Body Font:** Gabarito (self-hosted variable, 400 to 700), with Trebuchet MS and sans-serif as fallbacks.

One rounded geometric family does every job. Contrast comes from size and weight: tight 700 for sentences, 400 for prose.

### Hierarchy
- **Display** (700, clamp(2.2rem, 4.3vw, 4rem), 1.1): annotated sentences. On wide screens the script sets them at 4.3cqw on one line; stacked, the hero is clamp(2.4rem, 12.4cqw, 5.25rem) at line-height 1.
- **Entry Large** (700, clamp(2.3rem, 4.2vw, 3.95rem), 1.08): research, work and education entries, up to 17em wide.
- **Headline** (700, clamp(2.1rem, 3.6vw, 3.5rem), 1.08): section headings. They may be smaller than the entries they introduce.
- **Title** (700, clamp(1.75rem, 2.7vw, 2.6rem), 1.14): project entries.
- **Statement** (500, clamp(1.5rem, 2.7vw, 2.5rem), 1.3): the research interests on the lime field.
- **Lead** (400, clamp(1.25rem, 1.75vw, 1.625rem), 1.45): introduction and example notes, up to 36em wide.
- **Body** (400, 1.1875rem, 1.55): prose, 62ch to 68ch wide.
- **Arc Label** (700, 1.5rem): role names on arcs. Stacked role labels under words are 1.125rem.

The footer email address is a one-off at clamp(1.9rem, 7.6vw, 6rem).

### Named Rules
**The Sentence Heading Rule.** Every entry heading is a full first-person sentence with its verb marked. Section headings are plain and unmarked.

## Layout

Content sits in a 1520px container with a fluid gutter (clamp(20px, 4.45vw, 72px)). Sections and fields use one vertical gap (clamp(72px, 9vw, 144px)). Colour fields run full width; their content keeps the container.

Entries put the heading across the full width, then details in an asymmetric 4fr / 7fr grid: facts left, prose right. The introduction and example text use 7fr / 4fr, projects 5fr / 6fr. All have an 8% column gap. At 860px and below every grid becomes one column, and below 860px the script switches arcs to the stacked form.

## Elevation & Depth

There are no shadows. Depth comes only from full-width colour fields and from arcs drawn over the text.

## Shapes

Buttons, pickers, markers and fields have square corners (0px) and no borders. Curves belong to the arcs: right-angle paths with rounded turns (up to 60px in the hero, up to 32px elsewhere, 12px when stacked), 4.5px strokes and open two-stroke arrowheads. The favicon is the same arc on lime.

## Components

### Buttons
Solid, square and large.
- **Primary:** annotation blue with white 700 text at 1.5rem, 18px 28px padding, up to 340px wide. One in the introduction.
- **Hover:** lime with ink text, 0.2s.
- **Focus:** 3px outline offset 4px, blue on light ground and lime in a blue field.

### Picker
A row of toggle buttons that chooses the example sentence; 12px gaps, wraps freely.
- **Resting:** deep blue with white 700 text at 1.1875rem.
- **Hover:** white with blue text.
- **Pressed:** lime with ink text, set through `aria-pressed`.

### Links and Navigation
- **Inline links:** blue on light ground, white in a blue field; 2px underline that thickens to 4px on hover.
- **Top navigation:** ink, 700, no underline until hover, then a 3px blue underline. It wraps on phones and has no menu button.

### Predicate Marker
A flat lime highlight sized to the word, with ink text. In annotated sentences it wipes in from the left (0.5s).

### Annotated Sentence
The signature component. Each phrase is a chunk; arcs run from the predicate to its roles.
- **Wide:** the sentence stays on one line. Opinion arcs run above it and semantic-role arcs below, with labels at mid-arc.
- **Stacked:** phrases stack one per line. Opinion arcs run down the right and semantic-role arcs down the left; role names sit under the words.
- **Motion:** arcs draw once on entry (0.9s, 0.12s stagger, cubic-bezier(.16, 1, .3, 1)), then tips and labels fade in. Changing the example redraws them. With reduced motion they appear finished.
- **Accessibility:** arcs and role labels are hidden from assistive technology, so nearby text must explain the same roles.

## Do's and Don'ts

### Do:
- **Do** write each entry heading as a first-person sentence and mark its verb in lime (#d6f24a).
- **Do** draw arcs from measured word positions, and redraw them when the width changes.
- **Do** use a full-width field when a part of the page needs separating.
- **Do** use ink (#111318) on lime and white or lime on blue (#1238d6).
- **Do** give every arc a written role, so colour is never the only signal.
- **Do** label example sentences as hand-written where they appear.

### Don't:
- **Don't** use arcs or markers as decoration; each one must be a true annotation of its sentence.
- **Don't** put lime text or lime arcs on white or pale blue.
- **Don't** add shadows, rounded corners, borders or cards.
- **Don't** add a second typeface or a third accent colour.
- **Don't** replay arc entrances on scroll; they draw once.

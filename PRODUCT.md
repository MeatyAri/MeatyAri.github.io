# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack
delegated: static HTML/CSS with a small amount of vanilla JavaScript and self-hosted fonts, no build step, because GitHub Pages serves the folder as is.

## Users
Primary: professors and researchers in natural language processing who open the link from an email and have little time.
Secondary: admissions readers, collaborators and employers who are sent the same link.

## Product Purpose
The public CV of Arian Rahmatpour at https://meatyari.github.io. It succeeds when a reader leaves knowing what the research is (opinion role labeling with fine-tuned LLMs) and can reach email and GitHub without searching. The page carries the whole CV itself: nobody should need the PDF, which stays only as a copy to print or file.

## Positioning
An undergraduate who extends SRL4ORL (Marasović & Frank, NAACL 2018) from BiLSTMs to modern LLMs, and who also ships working software. The page can show the task being done instead of only naming it.

## Operating Context
Opened from an email, on a desktop or phone, by someone with little time. `cv.pdf` is the printable version of the same facts, built from the CV source, which is kept outside this repo.

## Capabilities and Constraints
- Facts come from the research CV. The page includes every CV entry and must not add to them.
- No phone number on the page or in the PDF.
- Client work is described without naming the client.
- Results, metrics and publications appear only if the CV states them. Nothing is implied.
- Example sentences used to explain the task are written for the page and labelled as examples, never presented as model output.

## Brand Commitments
Name: Arian Rahmatpour. GitHub: MeatyAri. Voice: first person, plain, specific, no sales language.

## Evidence on Hand
- The research CV and its PDF. Public repositories: slideflare, ai_chess.

## Product Principles
- Research leads, engineering supports it.
- Show the task, then describe the work.
- Every CV fact is findable on the page in seconds.
- Must not read as a startup landing page, a generic developer portfolio, or plain text.

## Accessibility & Inclusion
No specific requirement given. WCAG AA contrast, keyboard access and reduced-motion support are the working standard.

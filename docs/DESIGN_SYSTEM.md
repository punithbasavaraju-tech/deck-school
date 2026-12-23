
# Design System — DECK SCHOOL

## Brand direction

A focused, modern DJ learning studio. It should feel like a premium music tool, not a children's game and not a clone of DJUCED.

## Palette

- Ink: `#151515`
- Panel: `#202020`
- Raised panel: `#292929`
- Canvas: `#F4F1EB`
- Paper: `#FFFFFF`
- Muted text: `#8A8A8A`
- Main text: `#F7F4EE` on dark surfaces; `#242424` on light surfaces
- Accent orange: `#E58A4B`
- Accent copper: `#B56A3C`
- Success: `#4C9A73`
- Warning: `#D5A24B`
- Danger: `#C75A52`

Do not use colour as the only indicator of status.

## Typography

- Headings: Manrope or Inter, bold/semibold.
- Body: Inter, regular.
- Numbers/technical values: tabular numerals.
- Keep line lengths comfortable; avoid dense paragraphs.

## Layout

Desktop:
- Left navigation rail: 232–248px.
- Main content max width: 1180px.
- Content grid: 12 columns.
- Main spacing unit: 8px.
- Card radius: 14–18px.
- Use generous whitespace.

Tablet:
- Collapsible sidebar or compact rail.

Mobile:
- Bottom navigation or drawer.
- Single-column cards.
- Large tap targets (minimum 44px).

## Core components

- AppShell
- SidebarNavigation
- TopBar
- ContinueLearningCard
- ModuleCard
- ProgressBar
- LessonStep
- ControllerControlCard
- ControllerDiagramHotspot
- DJUCEDLocationCallout
- PracticeChecklist
- TrackSlot (exactly four slots)
- TrackLimitDialog
- QuizCard
- CompletionPanel
- GlossarySearch

## Dashboard hierarchy

1. Brand and navigation
2. Greeting + continue learning
3. Overall progress
4. Learning modules
5. Four-track practice library
6. Recent practice / next challenge

## Lesson page hierarchy

1. Breadcrumb and module position
2. Lesson title + time estimate
3. Learning objective
4. Concept explanation
5. Controller control illustration
6. DJUCED function reference
7. Numbered practice steps
8. What you should hear
9. Common mistakes
10. Quiz / practical completion

## Controller illustrations

Use original, simplified diagrams or properly licensed images. Do not scrape copyrighted manuals or reproduce proprietary artwork without permission.

For the first version:
- Create a clean vector-style top-down controller diagram.
- Use numbered hotspots and a matching legend.
- Keep labels readable.
- Allow hotspot keyboard focus and click/tap.
- Show a text description as an accessible alternative.

## Interaction style

- One primary action per screen.
- Avoid unnecessary modal dialogs.
- Use inline hints for definitions.
- Show progress clearly.
- Use short, direct copy.
- Do not auto-play audio or video.
- Confirm destructive track removal.

## Reference mockups

- `../public/design/dashboard-mockup.png`
- `../public/design/dashboard-wireframe.svg`

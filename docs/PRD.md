
# Product Requirements Document

## 1. Product summary

**Name:** DECK SCHOOL  
**Tagline:** Learn to DJ. One skill at a time.  
**Audience:** A complete beginner learning to DJ with the Hercules DJControl Inpulse 300 MK2 and DJUCED Free Edition.  
**Primary computer:** Windows 11 laptop.  
**Practice limit:** Four active tracks maximum.

DECK SCHOOL is a guided, interactive curriculum and reference tool. It translates DJ concepts into practical actions on the learner's controller and in DJUCED.

## 2. Problem

Beginners encounter disconnected tutorials, unfamiliar terminology, and controller buttons without understanding when or why to use them. They need a structured sequence that links theory, software, hardware, listening, and practice.

## 3. Product promise

By following the curriculum and completing the exercises, a learner should be able to:
- Explain basic beat, bar, phrase, BPM, cue, EQ, gain, and transition concepts.
- Navigate DJUCED's two-deck workflow.
- Identify the major controls on the Inpulse 300 MK2.
- Prepare and organise a small library of up to four tracks.
- Cue and manually beatmatch two tracks.
- Mix using channel faders, crossfader, EQ, and filters.
- Use appropriate performance-pad modes and basic effects.
- Plan and record a coherent beginner DJ set, subject to the installed DJUCED version and its available features.

The app cannot guarantee musical competence; it provides structured practice and self-assessment.

## 4. Goals

### Primary
- Beginner can follow a clear, progressive learning path.
- Every lesson maps learning to the Inpulse 300 MK2 and DJUCED.
- The learner can practise using no more than four tracks.
- Progress persists between sessions.

### Secondary
- Searchable controller glossary.
- Short quizzes and practical checklists.
- Responsive layout and offline access after initial load.
- Links to official Hercules/DJUCED training material.

## 5. Non-goals for V1

- Replacing DJUCED.
- Mixing or outputting a DJ set inside the learning app.
- Direct control of DJUCED.
- Automatic detection of controller button presses.
- Cloud storage or upload of music.
- Social network, public profiles, leaderboards, subscriptions, or payments.
- Shipping commercial music or copyrighted sample packs.
- Guaranteeing automatic BPM/key analysis unless specifically implemented and validated.

## 6. Core user journeys

### Journey A — start learning
1. Open dashboard.
2. See setup status and next lesson.
3. Start Module 1.
4. Read/watch the explanation.
5. Locate the control on the controller diagram.
6. Perform the task in DJUCED.
7. Complete a self-check.
8. Save progress and continue.

### Journey B — practise with four tracks
1. Open Practice Library.
2. Add up to four local audio files.
3. See track names and any available metadata.
4. Select two tracks for the current exercise.
5. Follow the mixing task in DJUCED.
6. Mark practical steps complete.
7. Replace tracks when needed.

### Journey C — find a control
1. Open Controller Guide.
2. Search “LOW”, “jog wheel”, “SHIFT”, “hot cue”, or “headphones”.
3. View what it does, where it is, when to use it, and related lessons.

## 7. Information architecture

- Dashboard
- Learning Path
  - 12 modules
  - Lesson detail
  - Quiz / practical assessment
- Controller Guide
  - Deck controls
  - Mixer
  - Browser and loading
  - Jog wheels / tempo
  - Beatmatch guide
  - Pads and eight modes
  - Monitoring / outputs
  - Effects
- Practice Library
  - Track slots 1–4
  - Add / replace / remove
  - Track details
- Practice Sessions
- Glossary
- Settings / About

## 8. Four-track rule

This is a hard product rule:
- Maximum four active tracks in the library.
- The fifth add attempt is blocked before persistence.
- Show a clear message: “Your practice library is limited to four tracks. Remove or replace a track before adding another.”
- Replacing a track must not create a fifth slot, even temporarily.
- Enforce in UI and data/service layer.
- Tests must cover adding 4, rejecting 5, replacing, and removing.

The user can use two decks at a time while the four-track library provides a small rotation of practice material.

## 9. Lesson template

Every lesson contains:
- Title, module, lesson number
- Objective
- Estimated duration
- Prerequisites
- “Why this matters”
- Plain-language explanation
- Key terms
- Controller mapping
- DJUCED mapping
- Numbered practical steps
- “What you should hear”
- Common mistakes and fixes
- Practice task
- Knowledge check
- Completion criteria
- Sources/version notes

## 10. Accessibility and UX

- Clear language, short paragraphs, one action at a time.
- Do not rely on colour alone to communicate state.
- Keyboard navigation and visible focus.
- Sufficient contrast.
- Captions/transcripts for video content where available.
- Responsive at laptop, tablet, and mobile widths.
- Reduced-motion support.
- Never auto-play sound.

## 11. Success metrics

- User completes setup module.
- User completes first manual beatmatching exercise.
- User completes first EQ transition exercise.
- User completes all 12 modules.
- Four-track limit tests pass.
- Learner can find a controller control in under 30 seconds.
- App works after refresh without losing progress.

## 12. Risks and mitigations

| Risk | Mitigation |
|---|---|
| DJUCED UI changes | Version label lessons; review official docs before release |
| MK2 mapping differs from original Inpulse 300 | Use MK2-specific mapping only |
| Free vs paid feature confusion | Mark edition requirements; verify current licensing |
| Browser cannot observe physical practice | Use honest self-checks; no false automation |
| User imports unsupported audio | Validate formats and explain errors |
| Copyright issues | No bundled commercial music; users supply their own files |

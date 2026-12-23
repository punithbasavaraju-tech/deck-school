
# Acceptance Criteria and QA Checklist

## Product scope
- [ ] Clearly states target hardware: Hercules DJControl Inpulse 300 MK2.
- [ ] Clearly states target software: DJUCED Free Edition.
- [ ] Does not confuse original Inpulse 300 with MK2.
- [ ] Does not claim direct DJUCED/controller integration in V1.
- [ ] No bundled copyrighted music.

## Four-track practice library
- [ ] Exactly four visible track slots.
- [ ] User can add a track when fewer than four are present.
- [ ] Fifth track is blocked with an explanatory message.
- [ ] User can replace an existing slot.
- [ ] User can remove a track.
- [ ] Track metadata and local files persist after refresh.
- [ ] Audio files remain local; no upload occurs.
- [ ] Unsupported formats and storage failures are explained.

## Curriculum
- [ ] 12 modules appear in the defined order.
- [ ] Each module has separate lessons.
- [ ] Every lesson contains objective, duration, steps, practice and completion check.
- [ ] Controller references are MK2-specific.
- [ ] DJUCED edition/version caveats are visible where relevant.
- [ ] Learner can retry lessons and quizzes.
- [ ] Progress persists.

## Controller guide
- [x] Deck A/B controls explained.
- [x] Jog wheel platter and outer ring distinguished.
- [x] Tempo fader explained.
- [x] Beatmatch guide explained.
- [x] Gain, EQ, filter, channel fader and crossfader explained.
- [x] Cue and headphone monitoring explained.
- [x] All eight pad modes explained and version-checked.
- [x] Browser/load/assistant controls explained.

## UX/accessibility
- [ ] Responsive laptop/tablet/mobile.
- [ ] Keyboard navigation works.
- [ ] Visible focus states.
- [ ] Contrast meets WCAG AA where practical.
- [ ] Reduced motion supported.
- [ ] No autoplay.
- [ ] Empty/error/loading states included.

## Engineering
- [ ] TypeScript strict mode.
- [ ] Lint, typecheck, tests and build pass.
- [ ] Four-track limit tested at service layer.
- [ ] Progress persistence tested.
- [ ] No secrets or personal audio files in Git.
- [ ] GitHub Actions workflow runs quality gates.
- [ ] GitHub Pages deployment instructions verified.

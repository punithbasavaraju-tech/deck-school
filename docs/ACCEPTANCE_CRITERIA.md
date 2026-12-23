
# Acceptance Criteria and QA Checklist

## Product scope
- [x] Clearly states target hardware: Hercules DJControl Inpulse 300 MK2.
- [x] Clearly states target software: DJUCED Free Edition.
- [x] Does not confuse original Inpulse 300 with MK2.
- [x] Does not claim direct DJUCED/controller integration in V1.
- [x] No bundled copyrighted music.

## Four-track practice library
- [x] Exactly four visible track slots.
- [x] User can add a track when fewer than four are present.
- [x] Fifth track is blocked with an explanatory message.
- [x] User can replace an existing slot.
- [x] User can remove a track.
- [x] Track metadata and local files persist after refresh.
- [x] Audio files remain local; no upload occurs.
- [x] Unsupported formats and storage failures are explained.

## Curriculum
- [x] 12 modules appear in the defined order.
- [x] Each module has separate lessons.
- [x] Every lesson contains objective, duration, steps, practice and completion check.
- [x] Controller references are MK2-specific.
- [x] DJUCED edition/version caveats are visible where relevant.
- [x] Learner can retry lessons and quizzes.
- [x] Progress persists.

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
- [x] Responsive laptop/tablet/mobile.
- [x] Keyboard navigation works.
- [x] Visible focus states.
- [x] Contrast meets WCAG AA where practical.
- [x] Reduced motion supported.
- [x] No autoplay.
- [x] Empty/error/loading states included.

## Engineering
- [x] TypeScript strict mode.
- [x] Lint, typecheck, tests and build pass.
- [x] Four-track limit tested at service layer.
- [x] Progress persistence tested.
- [x] No secrets or personal audio files in Git.
- [ ] GitHub Actions workflow runs quality gates. (Written, and its commands pass on a clean copy. Not yet run on GitHub.)
- [ ] GitHub Pages deployment instructions verified. (Written. Needs a repository to try them.)

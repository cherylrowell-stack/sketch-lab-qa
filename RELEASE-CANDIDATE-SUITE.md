# Sketch Lab release-candidate acceptance suite

Status: manual cases below are NOT RUN. Use an isolated browser profile/test drawing. Preserve user artwork before storage/reset checks. Automated cases are in specs/release.spec.js; see the result report for executed scope.

## Device matrix

| Priority | Environment | Required input |
| --- | --- | --- |
| P0 | Physical iPad Safari, portrait/landscape | Apple Pencil + finger/palm |
| P0 | Physical Android tablet Chrome | Stylus + multi-touch |
| P1 | Windows/Mac Chrome | Mouse + keyboard |
| P1 | Mac Safari and Firefox | Mouse + keyboard |
| P1 | Installed tablet PWA, online/offline | Real device |

## Execution cases

| ID | Area | Action and expected acceptance | Priority | Result |
| --- | --- | --- | --- | --- |
| M-001 | Input and canvas | Pen light/heavy pressure yields visibly different marks without dropout | P0 | NOT RUN |
| M-002 | Input and canvas | Palm contact while pen draws produces no accidental marks | P0 | NOT RUN |
| M-003 | Input and canvas | Finger drawing before using a pen behaves as documented | P0 | NOT RUN |
| M-004 | Input and canvas | Finger behaviour after pen use is explained and consistent | P0 | NOT RUN |
| M-005 | Input and canvas | Two-finger pan preserves drawing coordinates | P0 | NOT RUN |
| M-006 | Input and canvas | Pinch zoom preserves focal point and artwork | P0 | NOT RUN |
| M-007 | Input and canvas | Two-finger quick tap undo removes only the intended action | P0 | NOT RUN |
| M-008 | Input and canvas | Rotate both directions then Fit restores usable framing | P0 | NOT RUN |
| M-009 | Input and canvas | Rotate tablet during a stroke does not leave stuck input | P0 | NOT RUN |
| M-010 | Input and canvas | Pointer cancellation leaves no ghost stroke or stuck capture | P0 | NOT RUN |
| M-011 | Input and canvas | Fast edge-to-edge strokes remain continuous | P0 | NOT RUN |
| M-012 | Input and canvas | Drawing outside art bounds does not alter controls | P0 | NOT RUN |
| M-013 | Tools and colour | Every brush produces its intended visual character | P1 | NOT RUN |
| M-014 | Tools and colour | Minimum and maximum size create correct stroke footprints | P1 | NOT RUN |
| M-015 | Tools and colour | Opacity extremes visibly change output | P1 | NOT RUN |
| M-016 | Tools and colour | Per-brush size/opacity restore after switching tools | P1 | NOT RUN |
| M-017 | Tools and colour | Eraser removes only selected-layer pixels | P1 | NOT RUN |
| M-018 | Tools and colour | Shape line/rectangle/square/oval/circle/triangle constraints are correct | P1 | NOT RUN |
| M-019 | Tools and colour | Filled and outline shapes render correctly | P1 | NOT RUN |
| M-020 | Tools and colour | Each symmetry mode draws correct mirrored positions | P1 | NOT RUN |
| M-021 | Tools and colour | Colour wheel and lightness affect the next stroke | P1 | NOT RUN |
| M-022 | Tools and colour | Palette slots save, remove and persist colours without unexpected deletion | P1 | NOT RUN |
| M-023 | Tools and colour | Background colour changes export and survives reload | P1 | NOT RUN |
| M-024 | Layers and history | Layer order composites top over bottom | P1 | NOT RUN |
| M-025 | Layers and history | Hide/show each layer changes export as expected | P1 | NOT RUN |
| M-026 | Layers and history | Drawing on hidden layer has a clear supported outcome | P1 | NOT RUN |
| M-027 | Layers and history | Clear affects only selected layer and can be undone | P1 | NOT RUN |
| M-028 | Layers and history | Undo/redo across different layers restores correct pixels | P1 | NOT RUN |
| M-029 | Layers and history | A new action after undo clears redo history | P1 | NOT RUN |
| M-030 | Layers and history | More than 15 edits honours documented history limit without corruption | P1 | NOT RUN |
| M-031 | Layers and history | Layer visibility and selected-layer persistence behaviour is documented | P1 | NOT RUN |
| M-032 | Import and export | Valid portrait/landscape PNG imports centred without distortion | P0 | NOT RUN |
| M-033 | Import and export | JPEG and transparent PNG preserve expected colour/alpha | P0 | NOT RUN |
| M-034 | Import and export | Very large image handles memory pressure without losing existing work | P0 | NOT RUN |
| M-035 | Import and export | Unsupported/corrupt/cancelled import preserves drawing | P0 | NOT RUN |
| M-036 | Import and export | Repeatedly importing the same file works | P0 | NOT RUN |
| M-037 | Import and export | PNG saved file opens in Photos and file manager with correct 2048x1536 dimensions | P0 | NOT RUN |
| M-038 | Import and export | Save picture then start new downloads before clearing | P0 | NOT RUN |
| M-039 | Import and export | Cancelled or failed download does not clear the drawing | P0 | NOT RUN |
| M-040 | Import and export | Export reflects visible layers and background only | P0 | NOT RUN |
| M-041 | Video | Record pause/stop/start transitions are understandable | P1 | NOT RUN |
| M-042 | Video | Normal, 2x, 6x and 15x exports play at expected relative durations | P1 | NOT RUN |
| M-043 | Video | MP4/WebM fallback works on supported browsers | P1 | NOT RUN |
| M-044 | Video | Exported video is playable with correct 1280x960 dimensions and final frame | P1 | NOT RUN |
| M-045 | Video | Changing speed invalidates previously generated video | P1 | NOT RUN |
| M-046 | Video | Making video prevents conflicting recording/new actions | P1 | NOT RUN |
| M-047 | Video | Unsupported MediaRecorder gives useful recovery | P1 | NOT RUN |
| M-048 | Video | Long recording frame compaction keeps memory bounded and playback valid | P1 | NOT RUN |
| M-049 | Video | Backgrounding during video generation gives predictable outcome | P1 | NOT RUN |
| M-050 | Reliability and PWA | Reload after autosave restores every layer and colours | P0 | NOT RUN |
| M-051 | Reliability and PWA | Immediate close before debounce is understood and documented | P0 | NOT RUN |
| M-052 | Reliability and PWA | Storage blocked/full reports useful feedback and preserves session work | P0 | NOT RUN |
| M-053 | Reliability and PWA | New drawing cannot resurrect old artwork after reload | P0 | NOT RUN |
| M-054 | Reliability and PWA | Cold first visit offline explains unavailable app | P0 | NOT RUN |
| M-055 | Reliability and PWA | Warm installed app starts offline and exports locally | P0 | NOT RUN |
| M-056 | Reliability and PWA | Service-worker update preserves artwork and does not mix incompatible assets | P0 | NOT RUN |
| M-057 | Reliability and PWA | PWA installation icons/name/start URL work on iPad and Android | P0 | NOT RUN |
| M-058 | Reliability and PWA | Browser Back and app resume do not discard work | P0 | NOT RUN |
| M-059 | Reliability and PWA | 30-minute draw/undo/layer/record soak has no progressive slowdown | P0 | NOT RUN |
| M-060 | Accessibility and tablet layout | All toolbar/popover controls reachable without overlap at narrow tablet widths | P1 | NOT RUN |
| M-061 | Accessibility and tablet layout | Portrait/landscape and split-screen keep canvas and popovers usable | P1 | NOT RUN |
| M-062 | Accessibility and tablet layout | 200% text enlargement preserves controls and dismissal | P1 | NOT RUN |
| M-063 | Accessibility and tablet layout | Keyboard tab order and visible focus work through every popover | P1 | NOT RUN |
| M-064 | Accessibility and tablet layout | Escape/outside dismissal and focus return follow a consistent pattern | P1 | NOT RUN |
| M-065 | Accessibility and tablet layout | Screen reader announces selected tools/layers and operation results | P1 | NOT RUN |
| M-066 | Accessibility and tablet layout | Colour contrast and non-colour selected-state cues are usable | P1 | NOT RUN |
| M-067 | Accessibility and tablet layout | Touch hit areas and spacing work with fingers | P1 | NOT RUN |
| M-068 | Accessibility and tablet layout | Koi break mode returns without changing artwork | P1 | NOT RUN |
| M-069 | Accessibility and tablet layout | Reduced-motion preference and moving koi have a usable alternative | P1 | NOT RUN |

## Release decision

Block release for reproducible artwork loss/corruption, unusable primary pen/touch drawing, failed PNG export on supported tablets, or inability to restore a committed drawing. Require physical-tablet P0 sign-off and a documented supported-browser matrix. Record environment, input, build checksum, steps, expected/actual, evidence and retest for every defect. Automated passes alone do not constitute tablet release approval.

## User journeys

| Journey | Path | Evidence |
| --- | --- | --- |
| Quick sketch | Open → choose brush/colour → draw → undo/redo → PNG | RC-01/02/03 + real-pen cases |
| Layered illustration | Draw → select another layer → hide/show → erase/clear → restore → export | RC-04 + layer manual cases |
| Reference tracing | Import photo → choose layer/tool → draw → export | RC-07 negative import + valid-import manual cases |
| Resume later | Draw → autosave commit → close/reopen → continue | RC-09 + device lifecycle cases |
| Work offline | Warm app/PWA → disconnect → draw → save → reconnect | RC-11 + PWA manual cases |
| Make time-lapse | Record → draw → stop → choose speed → generate → download/play | RC-08 preparation + video manual cases |
| Take a break | Draw → koi pond → return → continue | RC-05 + preservation manual check |

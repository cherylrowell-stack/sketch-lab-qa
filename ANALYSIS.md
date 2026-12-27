# Sketch Lab analysis and portfolio assessment

## Product and architecture

A standalone HTML/JavaScript Canvas application with five fixed 2048×1536 drawing layers, ten brush/ink choices plus eraser, shapes/fill, four symmetry modes, foreground/background colour controls, ten palettes, a 15-edit undo history, image import, PNG export, snapshot-based video export, IndexedDB drawing autosave and an offline service worker. The koi pond is a separate canvas break mode. No server account or cloud artwork backup is implemented in the supplied source.

## Portfolio suitability

Yes: this offers stronger evidence than a page-loading-only project. Pixel-content assertions, file signatures/dimensions, storage recovery and offline tests demonstrate practical risk-based QA. The strongest case study would follow a reproducible tablet defect from observation through requirements, fix, physical-device retest and regression automation. Credit the source/application authorship accurately and distinguish your requirements/manual review from assisted test authoring. The author describes Sketch Lab as their own application project; this QA repository publishes their story and testing work, while keeping the supplied application source local.

## Primary release risks

- Pen pressure, palm rejection and two-finger gestures require physical tablets. Desktop mouse input on a touch-enabled viewport is not a stylus test; RC-10 specifically adds a real emulated touch tap.
- Artwork has no cloud recovery. Source storage helpers catch exceptions silently; quota/private-mode/device-storage loss requires explicit acceptance and recovery testing.
- Autosave is debounced 800 ms, creating a possible close-before-save window. Background colour uses localStorage while layer pixels use IndexedDB; an atomic multi-layer save is not implemented.
- Source loading restores layers asynchronously. An edit made before restoration finishes may race the saved bitmap. Test delayed storage and rapid drawing before declaring this a defect.
- Layer visibility/current layer are session state in the supplied source. Clarify whether those must survive reopening.
- Video export buffers JPEG snapshots in memory and uses MediaRecorder/captureStream, making codec support, long recordings and mobile memory/background behaviour key gates. Automation currently verifies recording preparation, not end-to-end video playback.
- The app has no visible version marker. Add a build/version identifier to support reproducible release evidence; no product code was edited in this analysis.
- The canvas itself has no accessible drawing alternative in the supplied markup. Full assistive-technology assessment remains unexecuted; functional passes are not accessibility conformance.

These are source-review risks and requirements questions, not confirmed production defect reports. The automated report records observed outcomes separately.

## Scope and evidence

The supplied ZIP was safely extracted and its hash recorded locally. The deployed controls were analysed through the automated checks. Exact source-to-live byte identity is not established. Automated contexts are fresh isolated profiles, so tests do not operate on a user's existing artwork. Tests create local drawings/downloads only and do not publish content or change hosting settings.

The project includes a broad manual RC acceptance suite. Passing automation does not mean the manual tablet release gates passed. No production release approval, Safari coverage, physical pen test or formal performance benchmark is claimed.

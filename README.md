# Sketch Lab

The idea for Sketch Lab came to me while I was sketching on my Samsung tablet. I wanted a drawing app that suited the way I worked better than Sketchbook, so I set out to build my own from scratch.

I began with a basic set of drawing tools, a simple interface and a few features I wanted to use myself. Once I had a working version, I explored how to install it on my tablet. The app runs in Chrome and can also be installed as a web app.

With the first version in place, I put together a release-candidate test suite to assess the core build and explore how the app worked in practice. Automated checks cover drawing, layers, undo and redo, image export, autosave and offline recovery. Hands-on tablet testing is still needed to assess the drawing experience fully.

My next priority is to improve movement and controls so that drawing feels more natural. I also want to broaden the tools and settings as I discover what is missing. Because I have not used many tablet drawing apps, I spent time researching free alternatives to understand what worked well and what I would want to do differently.

This project gives me a way to bring together my interest in drawing and my QA automation skills. I want to use testing to guide feature development, identify missing settings and improve image exports and recorded time-lapse videos as the app develops.

# Release-candidate QA

Target: https://mellow-gnome-bdd6eb.netlify.app/

- [Release-candidate acceptance suite](RELEASE-CANDIDATE-SUITE.md): 69 manual cases, release gates, device matrix and journey map.
- [Analysis and portfolio assessment](ANALYSIS.md): architecture, risks and scope.
- [Automated functional checks](specs/release.spec.js): 11 cases across tablet portrait, tablet landscape and desktop; desktop touch-only case is intentionally skipped.
- [Smoke verification](SMOKE-RESULTS.md): 15 passing tablet/desktop executions.
- [Release-candidate results](RESULTS.md): 32 passing executions and one intentional skip.

## Run

Node.js and installed Google Chrome are required. Install dependencies with npm install (the declared Playwright version is exact), then use:

```sh
npm test
npm run test:smoke
npm run test:functional
npm run test:tablet
npm run test:desktop
npm run test:report
```

Set BASE_URL to a compatible deployed/staging build. A current fresh suite run writes results/automated.json and playwright-report/index.html, with failure traces/screenshots in test-results. Local workspace currently inherits available Playwright dependencies; install dependencies for a standalone checkout.

## Coverage limits

Pixel assertions verify PNG output content changes, undo/redo equality, layer visibility/clear restoration and reload recovery. Export checks inspect PNG signature and 2048×1536 dimensions. Brush/shape/symmetry selection tests verify control state, not artistic rendering quality for every setting. Mouse strokes are emulated in the three layouts; the separate tablet touch case verifies a tap makes a mark. Real stylus, multi-touch gestures, video playback, valid-image import matrices, accessibility and physical-device soak testing remain manual gates.

The supplied app source is retained locally for analysis and is excluded from this QA repository. No app code has been changed or deployed by the test setup. This project is separate from bysightalone and Snip Lab. 

## Smoke suite

`npm run test:smoke` selects five critical cases on each of tablet portrait, tablet landscape and desktop:

1. App starts with the expected controls and fits the viewport.
2. Tools hide/show and the koi break returns to the drawing canvas.
3. Brush, shape, symmetry and colour panels open/close; selecting Pencil updates the tool.
4. A tablet touch mark or desktop mouse stroke changes rendered pixels; undo restores the blank canvas and redo restores a mark.
5. Save picture downloads sketch.png with a valid PNG signature and 2048×1536 dimensions.

Use `npm run test:smoke -- --project=tablet-portrait` for one device layout or `-- --list` to inspect coverage. `npm test` includes both smoke and broader release-candidate cases. These are repeatable checks against the live site in isolated browser contexts. They do not establish stylus pressure, palm rejection or physical-device coverage.

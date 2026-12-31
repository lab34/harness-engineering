# Harness Engineering

A bilingual guide for developers to the execution layer around coding models.
It follows a simulated test fix through the agent loop, introduces the seven
harness subsystems, and compares Claude Code, Codex, Gemini CLI, Mistral Vibe
and OpenCode. It also covers the other six systems and Omnigent.

Based on Paul Barbaste, Tristan Darrigol, Germain Vu and Tom Wiltberger,
_Harness Engineering: Anatomy, Architecture, and Evolution of Coding Agents —
A Source-Code Study of Eleven Systems_, [arXiv:2609.00006v1](https://arxiv.org/abs/2609.00006v1).

See [AGENTS.md](AGENTS.md) for project policies and the [decision record](docs/decisions.md)
for their rationale. Open [architecture](docs/architecture.html) and
[security](docs/security.html) from a checkout to explore the diagrams offline.

## Start

Use Node.js 26 (26.3 or later), pnpm 12.31.0 and [prek](https://prek.j178.dev).

```sh
pnpm install --frozen-lockfile
pnpm exec playwright install chromium
prek install
pnpm dev
```

On Linux the browser may need system libraries. Use
`pnpm exec playwright install --with-deps chromium` where appropriate. Set
`PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` to use an existing compatible Chromium.

### Optional Nix shell

Run `nix develop --command "$SHELL"` before the steps above on x86_64 Linux,
aarch64 Linux or Apple Silicon macOS. The shell supplies Git, Node.js 26, pnpm
and prek. On Linux it also selects Chromium, so skip the browser download.
The shell uses its own pinned nixpkgs-unstable. Refresh it with
`nix flake update nixpkgs`, re-enter the shell and commit the tested lock file.

## Edit the guide

- [site-content.ts](tools/site-content.ts) holds both translations and the source
  references. Keep the five featured profiles in the same order in both languages.
- [scenario-content.ts](tools/scenario-content.ts) defines the three bilingual
  edge cases, the step traces, and how the differences can show up in a developer’s workflow.
- [session-content.ts](tools/session-content.ts) defines the bilingual branching example
  with independently simulated conversation and file state.
- [site-render.ts](tools/site-render.ts) renders the HTML and Scalable Vector
  Graphics (SVG) diagram during the Vite build. The French entry is available at
  both `/` and `/fr/`. The English entry is at `/en/`.
- [app.css](src/app.css) defines the two palettes, layout and step animations.
  [main.ts](src/main.ts) connects the step controls, comparison and theme selection.
- The complete text, all step descriptions, the two default comparison profiles
  and language navigation are available without JavaScript. The edge cases use
  native disclosure panels that can also be opened without JavaScript.

## Graphics

Ask what the user wants to see and interact with. A graphic can be a small detail,
a full-screen experience or the entire working surface of an application.

| Technique    | A good fit                                                                         |
| ------------ | ---------------------------------------------------------------------------------- |
| HTML and CSS | Text, forms, layout, focus, transitions and simple motion                          |
| SVG          | Scalable illustrations, diagrams and charts with individually addressable elements |
| Canvas 2D    | Freehand drawing, particles, animated traces and many marks repainted each frame   |
| WebGL 2      | 3D scenes, shader effects, image processing or large batches of geometry           |

Use CSS keyframes or the Web Animations API to animate an element. Use
`requestAnimationFrame` for a continuous simulation. A viewport-sized canvas can use
`100dvh` with HTML controls above it. Resize the drawing buffer with its container,
budget pixels on dense displays and test keyboard, touch and orientation changes.

For [WebGL 2](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices),
request `getContext('webgl2')` on a fresh canvas. Handle failure and context loss,
rebuild resources after restoration and delete GPU objects on teardown. Keep the
still image or an accessible alternative available. Load a rendering library only
if the project needs one. No WebGL library ships with this example.

## Checks

Browser tests start their own preview on port 4378. If another project uses it,
set `PLAYWRIGHT_PORT` to an available port, for example `export PLAYWRIGHT_PORT=4388`.

```sh
pnpm verify                         # non-writing checks, tests and build
pnpm test                           # unit and property tests
pnpm test:watch
prek run -a                         # lint fixes, formatting and types
prek run -a --hook-stage pre-push    # types, coverage, production build and Chromium
```

- ESLint uses strict type-aware rules. Functions have a cyclomatic limit of 10
  and a SonarJS cognitive limit of 15, including in tests and configuration.
  Warnings fail the check. Refactor violations.
- HTML-validate checks the three HTML entries and the rendered production pages. Integrity
  attributes are required for external scripts and styles. Vite creates local asset
  names at build time. Stylelint checks `src/**/*.css`. Prettier sorts Tailwind classes.
- TypeScript checks browser code separately from Node configuration and tests,
  including indexed access, exact optional properties, unused code, return paths
  and side-effect imports. TypeScript 6.0 is the latest compatible line for the
  locked typescript-eslint parser, which requires a version below 6.1.
- Vitest and fast-check exercise library behavior. V8 requires 80% each for
  statements, branches, functions and lines across `src/lib/**/*.ts`, including
  untested files. See `coverage/index.html`.
- Playwright runs against the production build. It checks step navigation, comparison, language, theme, reduced motion, accessibility with axe and the fallback without JavaScript. Manual
  review is still needed for visual quality and assistive technology.
- CI installs from the frozen lock file, runs `pnpm audit` and both hook stages.
  Dependency resolution waits three days for new releases. No dependency build
  scripts are approved by default.

## Build and host

Run `pnpm build` before `pnpm preview` or `pnpm test:browser`. Serve `dist/`
at the site root. The build inserts a Content Security Policy in the HTML
that permits local scripts, styles, fonts and images and blocks network API
calls and inline code. Review [the policy](vite.config.ts) and
[remaining access](docs/security.html#permissions) when adding features.
The development server needs its own live update connection. No environment variables are required for local use. When deploying, set
`SITE_ORIGIN` to the public origin, for example
`SITE_ORIGIN=https://harness.example pnpm build`, to emit absolute canonical
and language-alternate links. This value is public. Treat all `VITE_` values
as public too. For a site served under a directory, set
`SITE_BASE_PATH` as well.

GitHub Pages publishes this project under
[`/harness-engineering/`](https://lab34.github.io/harness-engineering/).
On pushes to `main`, [the CI workflow](.github/workflows/ci.yml) runs the existing
checks, builds with the origin and base path reported by Pages, and uploads
`dist/` for the deployment job. The repository's Pages source must be set to
**GitHub Actions**.

### Rich rendering options

Keep the core task usable while adding effects. This is **progressive enhancement**.
The guide keeps the SVG diagram and full walkthrough text when the browser runs without JavaScript.
Keep text and controls in HTML when a canvas fills the window.

- The [Web Animations API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Animations_API)
  gives scripts playback control over element animations, including seeking and reversing.
- [WebGPU](https://developer.mozilla.org/en-US/docs/Web/API/WebGPU_API) supports complex
  rendering and parallel computation on the graphics processing unit (GPU). Check for
  support in a secure context, handle device loss and provide a simpler rendering path.
- A [Web Worker](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API)
  runs heavy computation away from the main thread. A worker can also draw via
  [OffscreenCanvas](https://developer.mozilla.org/en-US/docs/Web/API/OffscreenCanvas).
  Check support before transferring a canvas, measure message overhead and
  terminate the worker on teardown.
- [WebAssembly](https://developer.mozilla.org/en-US/docs/WebAssembly) can reuse
  compiled code for workloads such as geometry processing. Measure download,
  initialization and data transfer costs against a TypeScript implementation.

These are options for future projects. Review the [security policy](docs/security.html#permissions)
before adding new sources, workers or compiled modules.

## Browser coverage

The required Playwright suite runs in Chromium. It includes axe accessibility scans of a narrow screen in both themes. Inspect keyboard navigation, focus,
screen reader announcements and motion controls manually too.

For broader local coverage, install the two additional Playwright browsers on a
supported system. The optional Linux Nix shell provides only Chromium.

```sh
pnpm exec playwright install firefox webkit
pnpm test:engines
```

This optional command builds the site and runs the browser tests plus
[device scenarios](tests/devices/layout.spec.ts) in Chromium, Firefox and WebKit.
It simulates touch and a 3× pixel density, changes orientation and checks that
the content reflows from 2560 down to 320 CSS pixels without horizontal scrolling.
The narrow width models a 1280-pixel window at 400% zoom. Also try real browser
zoom and a physical touch screen. Only Chromium uses
`PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH`.

## Visual review

Review the running production page and its screenshots for every interface
change. Follow the [visual quality policy](AGENTS.md#visual-quality-policy).
The optional [Playwright comparisons](https://playwright.dev/docs/test-snapshots)
catch unintended changes to a reviewed image, also called a **baseline**.

```sh
pnpm test:visual     # build and compare without changing baselines
pnpm visual:update   # deliberately create or replace local platform baselines
```

[The four views](tests/visual/guide.spec.ts) cover phone, tablet, desktop
and ultrawide layouts in the light theme. Check the dark theme and live motion
separately.

The included [references](tests/visual/reference/darwin) use Playwright Chromium
on macOS (`darwin`). Keep the operating system, fonts and browser version consistent.
Missing references fail the comparison. On a new platform, capture with
`pnpm visual:update`, inspect every image under `tests/visual/reference/` and
rerun `pnpm test:visual`. When a comparison fails, inspect the actual image and
difference in `test-results/` before fixing the page or accepting a deliberate
design change. Commit only reviewed images with synthetic data.

## Rendering budgets

At project start, agree on the important journeys, devices, displays and network
conditions. A **performance budget** is a limit you choose for a given workload.
Record the baseline and any agreed targets with the project decisions.

| Area        | What to measure on the target device                                       |
| ----------- | -------------------------------------------------------------------------- |
| Transfer    | Compressed JavaScript and image bytes at first load and after lazy loading |
| Startup     | Time to first content, main content and the first usable control           |
| Interaction | Time from a tap or keystroke to visible feedback during motion             |
| Memory      | Peak usage and retained memory after repeated navigation or scene changes  |
| Motion      | Frame intervals during input, slow frames and work while idle              |

**Frame pacing** describes how evenly frames arrive. At 60 frames per second
(fps) the whole browser has about 16.67 milliseconds per frame. At 120 fps it
has 8.33 milliseconds. Choose targets for the experience and display. Leave time
for layout and painting. Use [animation timestamps](https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame)
to keep movement independent of refresh rate. Aim for zero unexpected layout
shifts, reserve space for artwork and stop continuous drawing when idle.

If profiling shows missed frames, try adaptive quality. For example, reduce
reflection count or cap the canvas resolution on a dense screen. Keep controls
legible, compare before and after, and check that motion still feels intentional.

### Measure the walkthrough

Start with the built French or English page on the target desktop browser.
Record the Performance panel while advancing through the steps and while the
page is idle. Check input response, layout, and paint during the brief signal
animation. Record the browser, viewport, and throttling settings so a later
run uses the same conditions. The guide uses finite CSS animations and does
not schedule an idle rendering loop.

## Web performance

Aim for **100/100 in each of four Lighthouse categories** on mobile and
desktop. The targets are Performance, Accessibility, Best Practices and Search Engine
Optimization (SEO). Investigate a shortfall before trading away functionality
or visual quality. A perfect automated score still needs manual checks with a
keyboard, assistive technology and a real phone.

After [setup](#start), run either command from the project root.

```sh
pnpm lighthouse             # simulated mobile
pnpm lighthouse --desktop   # desktop
```

Each command builds the site, starts a local Vite preview on a free port and
audits the home page three times in Chromium. It prints each result and the
median (the middle value) for each row. Find individual reports under
`.cache/lighthouse/mobile/` or `.cache/lighthouse/desktop/`.
Open `run-1.report.html` to inspect the first run. The matching
`run-1.report.json` contains the measurements. The next run for that profile
replaces those reports.

This is an optional diagnostic. Low scores do not fail the command. Build,
browser and audit errors do. The command runs separately from `pnpm verify`,
Git hooks and continuous integration (CI).

The site serves a [tab icon](public/favicon.svg) and [crawler rules](public/robots.txt).
Replace the icon and review crawling before deployment. Crawler instructions
do not protect private content.

**Known SEO limitation.** Lighthouse 13.9.1 reports a failed `robots.txt`
check when this page's Content Security Policy blocks its fetch. The browser
test requests the file directly and checks the response. See
[Lighthouse issue 17292](https://github.com/GoogleChrome/lighthouse/issues/17292).
Keep the connection restriction unless the application needs network access.

### Read the performance score

[Lighthouse scoring](https://developer.chrome.com/docs/lighthouse/performance/performance-scoring)
combines five measurements. The table shows the weights in Lighthouse 13.9.1.
Lower measurements are better. The device columns show the values for a
**90-point individual metric score** in this version. Use them to diagnose
slowdowns. Clearing these thresholds does not guarantee a perfect score.

| Measurement                    | Weight |   Mobile |  Desktop | What it tells you                                                  |
| ------------------------------ | -----: | -------: | -------: | ------------------------------------------------------------------ |
| First Contentful Paint (FCP)   |    10% | 1,800 ms |   934 ms | When the first text or image appears                               |
| Speed Index (SI)               |    10% | 3,387 ms | 1,311 ms | How quickly the visible page fills in                              |
| Largest Contentful Paint (LCP) |    25% | 2,500 ms | 1,200 ms | When the largest visible image or text block renders               |
| Total Blocking Time (TBT)      |    30% |   200 ms |   150 ms | Time beyond 50 ms in long main-thread tasks after FCP              |
| Cumulative Layout Shift (CLS)  |    25% |      0.1 |      0.1 | How much visible content shifts unexpectedly, scored without units |

Times are in milliseconds (ms). Open the browser's Performance panel
on `pnpm preview` after a build. Record a page load and try typing a name,
scrolling and pausing the reflections. Inspect long tasks, layout shifts and
frame timing. Repeat under the same device, network and cache conditions,
one run at a time. Compare the spread and any regressions.

### Check real visits

[Core Web Vitals](https://web.dev/articles/vitals) measure the experience of
real visitors. Aim for LCP ≤ 2.5 seconds, Interaction to Next Paint (INP)
≤ 200 ms and CLS ≤ 0.1. INP measures how long the page takes to show the
result of an interaction. Check the 75th percentile for each metric separately
on mobile and desktop, meaning at least 75% of visits with that measurement
meet its target. A simulated page load can flag blocking work through TBT.
It cannot establish field INP or a pass for real visitors.

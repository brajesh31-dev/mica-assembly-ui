# Mica Assembly UI

> Controls with a little life. An original robotics-workshop collection by Brajesh Kumar.

Mica Assembly turns mechanical miniature objects into actual reusable web components. The artwork moves with real values; it never substitutes for form semantics.

[Gallery](https://brajesh31-dev.github.io/mica-assembly-ui/) · [Source](https://github.com/brajesh31-dev/mica-assembly-ui) · [Documentation](docs/README.md) · [Making of](docs/CHOREOGRAPHY.md)

## Components

| Component | Purpose | Interaction | Install |
|---|---|---|---|
| [Tool Bay](tool-bay/) | Form-associated tool choice | Tap, drag to socket, keyboard, eject | `npm i @brajesh31-dev/mica-tool-bay` |
| [Assembly Progress](assembly-progress/) | Application-driven 0–5 stage status | Actual supplied value assembles parts | `npm i @brajesh31-dev/mica-assembly-progress` |
| [Alignment Range](alignment-range/) | Form-associated bounded pair | Drag calibrated jaws, keyboard, reset | `npm i @brajesh31-dev/mica-alignment-range` |
| [Module Grid](module-grid/) | Choose independent modules by seating them in a physical dock. | See component API | `npm i @brajesh31-dev/mica-module-grid` |
| [Assembly Queue](assembly-queue/) | Reorder three physical parts on their conveyor, with undo. | See component API | `npm i @brajesh31-dev/mica-assembly-queue` |
| [Calibration Offset](calibration-offset/) | Set a precise signed offset by turning an actual rotary instrument. | See component API | `npm i @brajesh31-dev/mica-calibration-offset` |
| [Diagnostic Tree](diagnostic-tree/) | Open mechanical cover plates to inspect hierarchical diagnostic entries. | See component API | `npm i @brajesh31-dev/mica-diagnostic-tree` |
| [Service Lock](service-lock/) | Engage a reversible preference lock with a physical interlock. | See component API | `npm i @brajesh31-dev/mica-service-lock` |
| [Recovery Arm](recovery-arm/) | Recover the previous actual local application value. | See component API | `npm i @brajesh31-dev/mica-recovery-arm` |
| [Agent Dock](agent-dock/) | Display actual supplied agent status through original character poses. | See component API | `npm i @brajesh31-dev/mica-agent-dock` |
| [Dock Navigation](dock-navigation/) | Navigate between real workshop destinations with physical docked links. | See component API | `npm i @brajesh31-dev/mica-dock-navigation` |
| [Junction Tabs](junction-tabs/) | Switch panels using three physical junction contacts. | See component API | `npm i @brajesh31-dev/mica-junction-tabs` |
| [Sensor Breadcrumb](sensor-breadcrumb/) | Follow an actual hierarchical path of linked sensor tags. | See component API | `npm i @brajesh31-dev/mica-sensor-breadcrumb` |
| [Carrier Pagination](carrier-pagination/) | Move a physical inspection carriage to one of five pages. | See component API | `npm i @brajesh31-dev/mica-carrier-pagination` |
| [Station Search](station-search/) | Filter and select actual station records within a scanner. | See component API | `npm i @brajesh31-dev/mica-station-search` |

The commands are intended registry names. Until the package is published, install a local checkout with `npm install ./tool-bay`, or pack the individual folder using `npm pack ./tool-bay`. No npm publication is claimed.

## Quick start

Serve this folder over HTTP, for example `python -m http.server 8000`, then open the gallery. Import an individual ES module and use its custom element:

```html
<script type="module" src="./tool-bay/tool-bay.js"></script>
<form>
  <mica-tool-bay name="tool" value="probe"></mica-tool-bay>
</form>
```

The custom element returns a native FormData value, fires composed input and change events for user changes, and supports programmatic value updates without synthetic change events.

## Why physical controls?

- Original alpha WebP layers: a maintenance robot, interchangeable tool heads, multipart assembly, and an optical calibration rail.
- Native state is authoritative. Each mechanism has an accessible label, keyboard path and a reduced-motion fallback.
- Separate HTML, JavaScript, CSS, documentation, and images for every component.
- Dependency-free runtime. Contact sound is opt-in, generated in the browser, and no microphone is used.

## Development

```sh
npm run check
npm install --ignore-scripts
npx playwright install chromium
npm test
```

The static check verifies source syntax, individual package metadata, references and asset signatures. Browser CI verifies actual interaction, forms, keyboard, cancellation and responsive widths. The GitHub Actions workflow builds/deploys the static gallery.

## Architecture

```mermaid
flowchart LR
  A[Touch or keyboard] --> B[State contract]
  B --> C[Form value and ARIA]
  B --> D[Layer transforms]
  D --> E[Optional local sound]
```

See [Accessibility](docs/ACCESSIBILITY.md), [Choreography](docs/CHOREOGRAPHY.md), [Contribution](CONTRIBUTING.md), [Security](SECURITY.md), [License](LICENSE), [Artwork notice](NOTICE.md).

## Status

Thirty-five flagship and companion components are implemented; target: 55 distinct controls, expanded after interaction and visual checks. No fake hardware connection or upload is represented.

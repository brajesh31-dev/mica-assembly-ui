# Mica Assembly UI

> Controls with a little life. An original robotics-workshop collection by Brajesh Kumar.

Mica Assembly turns mechanical miniature objects into actual reusable web components. The artwork moves with real values; it never substitutes for form semantics.

[Gallery](https://brajesh31-dev.github.io/mica-assembly-ui/) · [Source](https://github.com/brajesh31-dev/mica-assembly-ui) · [Documentation](docs/README.md) · [Making of](docs/CHOREOGRAPHY.md)

## Components

| # | Component | Purpose | Package |
|---:|---|---|---|
| 1 | [Tool Bay](tool-bay/) | Select an interchangeable robot tool. | `@brajesh31-dev/mica-tool-bay` |
| 2 | [Assembly Progress](assembly-progress/) | Render real assembly progress as original mechanical parts. | `@brajesh31-dev/mica-assembly-progress` |
| 3 | [Alignment Range](alignment-range/) | Set a constrained pair of numeric limits with mechanical jaws. | `@brajesh31-dev/mica-alignment-range` |
| 4 | [Module Grid](module-grid/) | Choose independent modules by seating them in a physical dock. | `@brajesh31-dev/mica-module-grid` |
| 5 | [Assembly Queue](assembly-queue/) | Reorder three physical parts on their conveyor, with undo. | `@brajesh31-dev/mica-assembly-queue` |
| 6 | [Calibration Offset](calibration-offset/) | Set a precise signed offset by turning an actual rotary instrument. | `@brajesh31-dev/mica-calibration-offset` |
| 7 | [Diagnostic Tree](diagnostic-tree/) | Open mechanical cover plates to inspect hierarchical diagnostic entries. | `@brajesh31-dev/mica-diagnostic-tree` |
| 8 | [Service Lock](service-lock/) | Engage a reversible preference lock with a physical interlock. | `@brajesh31-dev/mica-service-lock` |
| 9 | [Recovery Arm](recovery-arm/) | Recover the previous actual local application value. | `@brajesh31-dev/mica-recovery-arm` |
| 10 | [Agent Dock](agent-dock/) | Display actual supplied agent status through original character poses. | `@brajesh31-dev/mica-agent-dock` |
| 11 | [Dock Navigation](dock-navigation/) | Navigate between real workshop destinations with physical docked links. | `@brajesh31-dev/mica-dock-navigation` |
| 12 | [Junction Tabs](junction-tabs/) | Switch panels using three physical junction contacts. | `@brajesh31-dev/mica-junction-tabs` |
| 13 | [Sensor Breadcrumb](sensor-breadcrumb/) | Follow an actual hierarchical path of linked sensor tags. | `@brajesh31-dev/mica-sensor-breadcrumb` |
| 14 | [Carrier Pagination](carrier-pagination/) | Move a physical inspection carriage to one of five pages. | `@brajesh31-dev/mica-carrier-pagination` |
| 15 | [Station Search](station-search/) | Filter and select actual station records within a scanner. | `@brajesh31-dev/mica-station-search` |
| 16 | [Module Select](module-select/) | Select a real module from the dispenser. | `@brajesh31-dev/mica-module-select` |
| 17 | [Tool Tags](tool-tags/) | Press labels for a real editable tag collection. | `@brajesh31-dev/mica-tool-tags` |
| 18 | [Access Pad](access-pad/) | Enter a local six-digit demonstration code; no authentication. | `@brajesh31-dev/mica-access-pad` |
| 19 | [Serial Input](serial-input/) | Format and validate an MCA serial label. | `@brajesh31-dev/mica-serial-input` |
| 20 | [Repair Notes](repair-notes/) | Edit a real multiline note on a technician slate. | `@brajesh31-dev/mica-repair-notes` |
| 21 | [Signal Toggle](signal-toggle/) | Enable or disable a notification preference with a mechanical signal lever. | `@brajesh31-dev/mica-signal-toggle` |
| 22 | [Inspection Check](inspection-check/) | Confirm a single inspection item using a physical inspection latch. | `@brajesh31-dev/mica-inspection-check` |
| 23 | [Power Profile](power-profile/) | Choose one real power preference by seating its motor cartridge. | `@brajesh31-dev/mica-power-profile` |
| 24 | [Torque Slider](torque-slider/) | Specify a bounded torque preference with a moving spring carriage. | `@brajesh31-dev/mica-torque-slider` |
| 25 | [Ratio Selector](ratio-selector/) | Choose a gear ratio from three real options in a gearbox. | `@brajesh31-dev/mica-ratio-selector` |
| 26 | [Precision Stepper](precision-stepper/) | Adjust a bounded count through a real mechanical tally counter. | `@brajesh31-dev/mica-precision-stepper` |
| 27 | [Bench Timer](bench-timer/) | Start, pause, resume and reset a real local countdown. | `@brajesh31-dev/mica-bench-timer` |
| 28 | [Shift Calendar](shift-calendar/) | Choose a valid date on an interactive monthly shift board. | `@brajesh31-dev/mica-shift-calendar` |
| 29 | [Maintenance Window](maintenance-window/) | Choose a constrained start and end time on two physical rails. | `@brajesh31-dev/mica-maintenance-window` |
| 30 | [Cycle Schedule](cycle-schedule/) | Select an actual set of recurring weekdays. | `@brajesh31-dev/mica-cycle-schedule` |
| 31 | [Batch Intake](batch-intake/) | Select multiple local files, with real limits and removal. | `@brajesh31-dev/mica-batch-intake` |
| 32 | [Connector Drop](connector-drop/) | Drop or choose a local JSON file and validate its contents. | `@brajesh31-dev/mica-connector-drop` |
| 33 | [Cable Route](cable-route/) | Connect real source and destination pairs without occupying a destination twice. | `@brajesh31-dev/mica-cable-route` |
| 34 | [Task Dependencies](task-dependencies/) | Reorder operations while preserving actual prerequisites. | `@brajesh31-dev/mica-task-dependencies` |
| 35 | [Parts Compare](parts-compare/) | Reveal two registered images using a moving comparison separator. | `@brajesh31-dev/mica-parts-compare` |
| 36 | [Inspection Zoom](inspection-zoom/) | Move an optical lens to magnify actual image pixels. | `@brajesh31-dev/mica-inspection-zoom` |
| 37 | [Color Calibration](color-calibration/) | Set precise hue and saturation and see the actual color. | `@brajesh31-dev/mica-color-calibration` |
| 38 | [Material Rating](material-rating/) | Set a reversible one-to-five integer quality rating. | `@brajesh31-dev/mica-material-rating` |
| 39 | [Heat Status](heat-status/) | Visualize an externally supplied status without simulating real temperature. | `@brajesh31-dev/mica-heat-status` |
| 40 | [Signal Notice](signal-notice/) | Dismiss and undo real local priority-ordered notices. | `@brajesh31-dev/mica-signal-notice` |
| 41 | [Queue Filter](queue-filter/) | Filter actual work orders by their supplied status. | `@brajesh31-dev/mica-queue-filter` |
| 42 | [Sort Rack](sort-rack/) | Sort actual equipment records with stable selectable keys. | `@brajesh31-dev/mica-sort-rack` |
| 43 | [Inventory Grid](inventory-grid/) | Select and inspect actual inventory records. | `@brajesh31-dev/mica-inventory-grid` |
| 44 | [Capacity Budget](capacity-budget/) | Allocate a conserved twelve-unit resource across three chambers. | `@brajesh31-dev/mica-capacity-budget` |
| 45 | [Part Quantity Split](part-quantity-split/) | Allocate a conserved integer total between two receiving trays. | `@brajesh31-dev/mica-part-quantity-split` |
| 46 | [Firmware Progress](firmware-progress/) | Visualize caller-supplied progress without simulating a hardware update. | `@brajesh31-dev/mica-firmware-progress` |
| 47 | [Verification Seal](verification-seal/) | Show explicitly supplied verification success, failure or pending. | `@brajesh31-dev/mica-verification-seal` |
| 48 | [Tool Copy](tool-copy/) | Copy an exact local value, with an honest manual fallback. | `@brajesh31-dev/mica-tool-copy` |
| 49 | [Work Order Save](work-order-save/) | Save and restore an explicit local work-order draft. | `@brajesh31-dev/mica-work-order-save` |
| 50 | [Archive Drawer](archive-drawer/) | Archive selected local records and restore them safely. | `@brajesh31-dev/mica-archive-drawer` |
| 51 | [Removal Interlock](removal-interlock/) | Confirm local record removal with a native dialog and undo. | `@brajesh31-dev/mica-removal-interlock` |
| 52 | [Retry Station](retry-station/) | Request a retry and wait for a matching caller-provided outcome. | `@brajesh31-dev/mica-retry-station` |
| 53 | [Change History](change-history/) | Record exact local state snapshots and restore a previous value. | `@brajesh31-dev/mica-change-history` |
| 54 | [Export Manifest](export-manifest/) | Preview and download the exact local CSV or JSON manifest. | `@brajesh31-dev/mica-export-manifest` |
| 55 | [Assembly Review](assembly-review/) | Validate, review, edit and confirm an exact local configuration. | `@brajesh31-dev/mica-assembly-review` |

## Installation

Install from a local checkout with `npm install ./tool-bay`, or build the individual archives and umbrella using `npm run pack:release`. After the GitHub release, its immutable named tarballs can be installed directly without a registry account. GitHub Packages authenticates separately; public npmjs publication is not part of this release. See [Installation](docs/INSTALL.md).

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

55 original components and 186 original WebP assets are implemented. The release is contingent on the complete browser and package verification workflow. No fake hardware connection or upload is represented.

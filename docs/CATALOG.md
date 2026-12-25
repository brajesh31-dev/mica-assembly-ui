# Component contracts

| # | Component | State / API | Interaction contract |
|---:|---|---|---|
| 1 | [Tool Bay](../tool-bay/) | `value` brush/probe/grip or empty | Tap/drag or arrow keys; eject restores empty socket. |
| 2 | [Assembly Progress](../assembly-progress/) | `value` 0–5 | Caller supplies stage; reverse removes layers in reverse. |
| 3 | [Alignment Range](../alignment-range/) | `value` two integers | Constrained 5-unit gap; pointer cancellation and reset. |
| 4 | [Module Grid](../module-grid/) | `value` selected module array | Independent checkboxes, repeated form values. |
| 5 | [Assembly Queue](../assembly-queue/) | `value` ordered part IDs | Move item, Alt+arrow reorder, undo and reset. |
| 6 | [Calibration Offset](../calibration-offset/) | `value` signed offset | Turn rotary knob, arrows, Home and End, zero. |
| 7 | [Diagnostic Tree](../diagnostic-tree/) | `value` open section IDs | Toggle actual branch disclosure by button. |
| 8 | [Service Lock](../service-lock/) | `checked` preference | Switch with click, keyboard, drag and reversal. |
| 9 | [Recovery Arm](../recovery-arm/) | `record(value)` and Undo | Undo restores prior stored application value. |
| 10 | [Agent Dock](../agent-dock/) | `value`, `message` | Externally supplied idle/working/waiting/error; no fake work. |
| 11 | [Dock Navigation](../dock-navigation/) | `value` active anchor | Native links, selected station, real fragment route. |
| 12 | [Junction Tabs](../junction-tabs/) | `value` panel ID, `panels` | Actual tab panels, Left/Right/Home/End. |
| 13 | [Sensor Breadcrumb](../sensor-breadcrumb/) | `value` path depth | Real linked path shortens on selection. |
| 14 | [Carrier Pagination](../carrier-pagination/) | `value` page | Bounded page buttons and next/previous. |
| 15 | [Station Search](../station-search/) | `items`, `value` id | Filter actual items; select via list or keyboard. |
| 16 | [Module Select](../module-select/) | `value` module ID | Native dropdown; part dispenses for current option. |
| 17 | [Tool Tags](../tool-tags/) | `value` tag array | Add nonduplicate labels, remove, eight maximum. |
| 18 | [Access Pad](../access-pad/) | `value` digit string | Local six-digit demo; no real password or authentication. |
| 19 | [Serial Input](../serial-input/) | `value` MCA suffix | Four alphanumerics, native constraints. |
| 20 | [Repair Notes](../repair-notes/) | `value` string | Editable 300-character note, clear and reset. |
| 21 | [Signal Toggle](../signal-toggle/) | `checked` bool | Native preference switch with lever. |
| 22 | [Inspection Check](../inspection-check/) | `checked`, `label` | Single checkbox controls physical latch. |
| 23 | [Power Profile](../power-profile/) | `value` eco/balanced/performance | Radio group, selected cartridge moves. |
| 24 | [Torque Slider](../torque-slider/) | `value` 0–100 | Native range, arrows and ends. |
| 25 | [Ratio Selector](../ratio-selector/) | `value` ratio | Exclusive native radio options. |
| 26 | [Precision Stepper](../precision-stepper/) | `value` 0–99 | Number input and bounded increment/decrement. |
| 27 | [Bench Timer](../bench-timer/) | `duration`, `remaining`, `running` | Elapsed monotonic clock, pause/resume/reset. |
| 28 | [Shift Calendar](../shift-calendar/) | `value` ISO date | Real month length, valid selected date. |
| 29 | [Maintenance Window](../maintenance-window/) | `value` [start,end] | 15-minute increments, minimum 30-minute gap. |
| 30 | [Cycle Schedule](../cycle-schedule/) | `value` weekday indices | Independent weekday checkboxes. |
| 31 | [Batch Intake](../batch-intake/) | `value` File array | 5-file and 10 MiB combined limit; remove or reset. |
| 32 | [Connector Drop](../connector-drop/) | `value` File or null | One local JSON ≤1 MiB, parse validation, eject; no upload. |
| 33 | [Cable Route](../cable-route/) | `value` destination indices | Select source/destination; prevents occupied destination conflict. |
| 34 | [Task Dependencies](../task-dependencies/) | `value` operation order | Prerequisite-constrained move and undo. |
| 35 | [Parts Compare](../parts-compare/) | `value` 0–100, `images` | Exact reveal fraction, swap; supplied images optional. |
| 36 | [Inspection Zoom](../inspection-zoom/) | `value` [x,y,magnification] | Pointer/keyboard lens uses actual magnified pixels. |
| 37 | [Color Calibration](../color-calibration/) | `value` hue/saturation, `color` | HSL output from two native sliders. |
| 38 | [Material Rating](../material-rating/) | `value` 1–5 | Native radio rating, sequential selected coupons. |
| 39 | [Heat Status](../heat-status/) | `value`, `message` | Caller-provided safe/warning/error/unknown. |
| 40 | [Signal Notice](../signal-notice/) | `items` notices | Priority order; dismiss and LIFO undo. |
| 41 | [Queue Filter](../queue-filter/) | `items`, `value`, `matchingItems` | Status filter and actual record counts. |
| 42 | [Sort Rack](../sort-rack/) | `items`, `value`, `sorted` | Original, alphabetical, stable ascending/descending count order. |
| 43 | [Inventory Grid](../inventory-grid/) | `items`, `value` | Inspect actual selected record and available count. |
| 44 | [Capacity Budget](../capacity-budget/) | `value`, `remaining` | 12 finite units, dynamic max and undo. |
| 45 | [Part Quantity Split](../part-quantity-split/) | `total`, `value` | Two exact integer bins; total conserved. |
| 46 | [Firmware Progress](../firmware-progress/) | `value` 0–100, `message` | External status only; no update execution. |
| 47 | [Verification Seal](../verification-seal/) | `value`, `message` | Caller-provided pending/passed/failed. |
| 48 | [Tool Copy](../tool-copy/) | `value`, `copy()` | Clipboard actual success or manual selection fallback. |
| 49 | [Work Order Save](../work-order-save/) | `value`, `storage-key` | Explicit browser-local draft save and restore, error status. |
| 50 | [Archive Drawer](../archive-drawer/) | `records` array | Archive and restore named local records. |
| 51 | [Removal Interlock](../removal-interlock/) | `value`, `label` | Native modal and cancel, remove locally or undo. |
| 52 | [Retry Station](../retry-station/) | `requestId`, `state`, `resolve(id,success)` | Matching caller result only; stale result rejected. |
| 53 | [Change History](../change-history/) | `value`, `history`, `record`, `restore` | Five exact snapshots, restore records new history. |
| 54 | [Export Manifest](../export-manifest/) | `rows`, `format`, `content` | Exact CSV/JSON preview and download; CSV sanitizes spreadsheet formula prefixes. |
| 55 | [Assembly Review](../assembly-review/) | `draft`, `value` | Validate named local configuration, review/edit then confirm. |

For all form-associated components use a unique name and listen to the documented native or composed events. Inspect the standalone source for exact defaults. Non-form status and imperative controls report their own events and do not submit external operations. All artwork is bundled locally.

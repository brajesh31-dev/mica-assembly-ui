# Mica Assembly documentation

The core state and art are deliberately separated. The 55 components use browser-native custom elements, external local WebP assets, and shadow-root CSS. Each component can be imported directly or installed independently.

| API | Tool Bay | Assembly Progress | Alignment Range |
|---|---|---|---|
| `value` | brush, probe, grip, or empty | integer 0–5 | pair of integers |
| `disabled` | Supported | Read-only meter | Supported |
| Native forms | Selected tool or no value | Not an input | Comma-separated pair |
| Programmatic set | No user events | Updates progress visual | No user events |
| User events | input/change | Application supplies progress | input while drag, change on commit |

See [accessibility](ACCESSIBILITY.md) and [choreography](CHOREOGRAPHY.md).

## Companions

- [Module Grid](../module-grid/): three independent checkboxes with repeated form values.
- [Assembly Queue](../assembly-queue/): sortable order, undo and form integration.
- [Calibration Offset](../calibration-offset/): signed rotary offset with keyboard, pointer cancellation and reset.

## Additional functional companions

- Diagnostic Tree: controlled disclosure and supplied branch data.
- Service Lock: physical form-associated switch.
- Recovery Arm: record and undo local values.
- Agent Dock: supplied agent state and message.

## Navigation and discovery

Dock Navigation uses real destination anchors. Junction Tabs has real tab panels and arrow navigation. Sensor Breadcrumb truncates its actual hierarchical path according to native fragment navigation. Carrier Pagination supplies bounded page values. Station Search filters real supplied records and submits a selected id.

## Complete reference

- [All 55 component contracts](CATALOG.md)
- [Install and distribution](INSTALL.md)
- [Architecture](ARCHITECTURE.md)
- [Accessibility](ACCESSIBILITY.md)
- [Choreography](CHOREOGRAPHY.md)
- [Changelog](../CHANGELOG.md)

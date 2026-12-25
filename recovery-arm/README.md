# Recovery Arm

Recover the previous actual local application value.

## API

value: string; record(value) records prior state; undo() restores previous value; canUndo boolean. User undo emits change.

## Use

Import `./recovery-arm.js` and render `<mica-recovery-arm>`. The 3 local original WebP layers communicate real state.

## Installation

`npm install ./recovery-arm` from the checkout. Intended registry name (after publication): `@brajesh31-dev/mica-recovery-arm`.

MIT code; see NOTICE.md for provenance.

# Accessibility

- Tool Bay exposes a radio group with checked state, roving tab focus, arrow/Home/End navigation, and native button actions for selection/ejection. Eject is a real button. Drag cancellation and invalid drops preserve the previous value.
- Assembly Progress exposes a progressbar, a 0–5 range and text equivalent, with visible step names. Progress is supplied by the calling application, not inferred by animation. The demo slider is separate.
- Alignment Range exposes two labeled slider roles, current values and constrained bounds. Arrow keys change a single unit, Page Up/Down ten, Home/End to bounds. Pointer cancellation restores the preceding pair.
- Native focus rings remain visible. Reduced motion eliminates decorative transitions but leaves functionality available. The components require no sound, and optional sound defaults off.
- Responsive demo tests cover 930, 390 and 320 CSS pixels in Chromium. Other browsers and assistive technologies must be reviewed before asserting support.

- Module Grid exposes independently checkable buttons with native keyboard activation and repeated FormData keys.
- Assembly Queue provides drag, click source/destination and Alt+arrow reorder with focus retention; invalid drops preserve state.
- Calibration Offset is a labeled slider driven by angular input, with arrow, Page, Home, End and Zero alternatives.

- Diagnostic Tree uses labeled disclosure buttons and correct expanded state. Service Lock is a form-associated switch. Recovery Arm exposes a real undo button disabled when empty. Agent Dock supplies live status text independent of art.

Navigation anchors preserve link semantics; breadcrumbs identify the current path. Junction Tabs provides a tablist and tabpanel with roving focus. Carrier Pagination has bounded, labeled buttons and aria-current. Station Search supports a named combobox, actual listbox options, arrow navigation, Enter, Escape and empty state.

The form fixtures use native select, input, password input, textarea and buttons, with accessible names, form reset, keyboard operation and reduced-motion transitions. The access pad is demonstration-only; never enter real credentials.

Signal and inspection toggles use native checkboxes; motor and ratio selections use native radios, and the torque range supports arrow keys and native boundaries. All retain form reset and reduced motion.

Time fixtures use real native buttons and inputs, correctly formatted dates, constrained ranges, independent weekday choices and a local monotonic timer.

Intake uses file inputs and explicit local limits. Every cable, dependency move and comparison range has a keyboard path and state announcement.

Inspection supports keyboard lens movement and native sliders, rating radio choices, explicit supplied status and reversible priority notice dismissal.

Inventory uses native select, buttons and range inputs; record quantities, remaining budget and exact allocation have live announcements.

Progress and verification convey caller-supplied state; copy, local storage, archive and restore buttons report actual results. No hardware action or external network upload.

Final controls support native confirmation with Escape/cancel, matching retry IDs, local history restore, exact preview/export, and a validated multi-step form review.

# Architecture

Every component is self-contained: own ES module, scoped CSS, responsive demo, asset directory, package metadata, MIT code license and provenance notice. Native inputs, caller-provided data or explicit validated local operations define state. Visual transforms never imply unperformed work.

```mermaid
flowchart TD
 A[Native input or caller state] --> B[Validate and update local value]
 B --> C[ARIA and FormData]
 B --> D[Original WebP transforms]
 B --> E[Composed events]
 D --> F[Reduced-motion alternative]
```

The gallery simply imports every component, provides opt-in local sound, and filters the real catalog. External application state remains the host application's responsibility.

---
'@ankhorage/project-detector': patch
---

Keep inspection complete for large `ankh.config.json` files. The file is still reported as a manifest, but its unused content is no longer read by default; detectors that need it can request it through `manifestNames`.

# @ankhorage/project-detector

## 0.3.7

### Patch Changes

- 96e94ab: Declare the runtime imports `@ankhorage/capability`, `@ankhorage/contracts` and `@ankhorage/utility` as dependencies so the published package installs standalone.
- 0494803: Keep inspection complete for large `ankh.config.json` files. The file is still reported as a manifest, but its unused content is no longer read by default; detectors that need it can request it through `manifestNames`.
- a5a8e02: Prune `ios`, `android`, and `Pods` directories during inspection to avoid traversing generated native projects and CocoaPods dependencies.

## 0.3.6

### Patch Changes

- 0b182c5: Add canonical repository metadata for tooling and managed-agent consumers.

## 0.3.5

### Patch Changes

- 1050449: Migrate capability declarations and validation to the released singular Contracts declaration and standalone Capability toolkit.

## 0.3.4

### Patch Changes

- 49f8ece: Publish the canonical project inspection capability descriptor and align Ankh discovery with Contracts 24.1.

## 0.3.3

### Patch Changes

- fb68f25: Report skipped symbolic links and non-blocking detection diagnostics as warnings.

## 0.3.2

### Patch Changes

- 1968f8b: Allow callers to exclude project-relative paths from bounded inspection scope before filesystem entry diagnostics are produced.

## 0.3.1

### Patch Changes

- 69fd589: Allow inspection callers to exclude project-relative file globs before detection and downstream dependency analysis.

## 0.3.0

### Minor Changes

- b183ee6: Expose the scanned project directory inventory, including empty directories, through the public inspection result.

## 0.2.0

### Minor Changes

- b0b0e94: Expose the pruned inspected file paths on `ProjectInspection` so downstream analyzers can use the same source set as project detection.

## 0.1.1

### Patch Changes

- b73df21: Ignore generated `.ankh` materialization during project inspection so its shared runtime symlink does not make a source scan incomplete.

## 0.1.0

### Minor Changes

- 35ae4a0: Introduce extensible evidence-based project detection and bounded asynchronous filesystem inspection, consolidating the metadata and polyglot language detection used by Utility and pkgviz.

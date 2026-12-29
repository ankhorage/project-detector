import type { ProjectDetection, ProjectDetectionOptions, ProjectDiagnostic } from './detection.js';

export interface ProjectInspectionOptions extends ProjectDetectionOptions {
  /** Additional directory basenames to prune, not glob expressions. */
  readonly excludeDirectories?: readonly string[];
  /** Additional project-relative POSIX glob patterns for files to prune before detection. */
  readonly excludeFiles?: readonly string[];
  /** Additional project-relative POSIX glob patterns to exclude from inspection scope before entry classification. */
  readonly excludePaths?: readonly string[];
  /** Additional manifest basenames whose bounded text is available to detectors. */
  readonly manifestNames?: readonly string[];
  readonly maxDepth?: number;
  readonly maxEntries?: number;
  readonly maxManifestBytes?: number;
  readonly maxTotalManifestBytes?: number;
  readonly signal?: AbortSignal;
}

export interface ProjectSnapshot {
  readonly complete: boolean;
  readonly contents: ReadonlyMap<string, string>;
  readonly diagnostics: readonly ProjectDiagnostic[];
  readonly directories: readonly string[];
  readonly files: readonly string[];
  readonly rootPath: string;
}

export interface ProjectInspectionPort {
  readonly readAsync: (path: string, options: ProjectInspectionOptions) => Promise<ProjectSnapshot>;
}

export interface InspectedPackage {
  readonly detection: ProjectDetection;
  readonly manifestPath: string;
  readonly rootPath: string;
  readonly name?: string;
}

export interface InspectedWorkspace {
  readonly manifestPath: string;
  readonly packagePaths: readonly string[];
  readonly patterns: readonly string[];
  readonly rootPath: string;
}

export interface ProjectInspection {
  readonly complete: boolean;
  readonly detection: ProjectDetection;
  readonly diagnostics: readonly ProjectDiagnostic[];
  /** Sorted relative POSIX paths of scanned directories, including empty directories. */
  readonly directories: readonly string[];
  /** Sorted relative POSIX file paths retained by the configured inspection scan. */
  readonly files: readonly string[];
  readonly manifests: readonly string[];
  readonly packages: readonly InspectedPackage[];
  readonly rootPath: string;
  readonly workspaces: readonly InspectedWorkspace[];
}

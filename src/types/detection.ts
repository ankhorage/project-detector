export type ProjectDependencyMap = Readonly<Record<string, string>>;

export type ProjectTrait = string;

export interface ProjectDetectionInput {
  /** Optional bounded text of known manifests, keyed by relative POSIX path. */
  readonly contents?: ReadonlyMap<string, string>;
  readonly dependencies?: ProjectDependencyMap;
  readonly devDependencies?: ProjectDependencyMap;
  readonly engines?: Readonly<Record<string, string>>;
  /** Relative POSIX file paths. No directories or dependency/build artifacts. */
  readonly files?: readonly string[];
  readonly optionalDependencies?: ProjectDependencyMap;
  readonly packageManager?: string;
  readonly peerDependencies?: ProjectDependencyMap;
}

export interface DetectionFinding {
  readonly evidence: string;
  readonly kind:
    'build-tool' | 'framework' | 'language' | 'manifest' | 'package-manager' | 'runtime';
  readonly value: string;
  /** Relative heuristic strength, not a probability. */
  readonly weight: number;
}

export interface ProjectDetector {
  readonly id: string;
  /** Caller-supplied code is trusted; inspected project code is never loaded. */
  readonly detect: (input: ProjectDetectionInput) => readonly DetectionFinding[];
}

export interface ProjectDetectionOptions {
  /** Additions to built-ins; duplicate detector IDs are rejected. */
  readonly detectors?: readonly ProjectDetector[];
}

export interface ProjectDiagnostic {
  readonly code: string;
  readonly message: string;
  readonly path?: string;
  /** Warnings describe intentionally omitted evidence; absent severity means an inspection error. */
  readonly severity?: 'error' | 'warning';
}

export interface AttributedFinding extends DetectionFinding {
  readonly detectorId: string;
}

export interface DetectedLanguage {
  readonly evidence: readonly string[];
  readonly id: string;
  readonly score: number;
  readonly sourceRoots: readonly string[];
}

export interface ProjectDetection {
  readonly buildTools: readonly string[];
  readonly diagnostics: readonly ProjectDiagnostic[];
  readonly findings: readonly AttributedFinding[];
  readonly languages: readonly DetectedLanguage[];
  readonly packageManagers: readonly string[];
  readonly traits: ReadonlySet<ProjectTrait>;
}

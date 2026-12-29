export interface ProjectDetectorCliContext {
  readonly cwd: string;
  readonly writeStderr: (text: string) => void;
  readonly writeStdout: (text: string) => void;
}

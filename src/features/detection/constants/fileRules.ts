import type { DetectionFinding } from '../../../types/detection.js';

export const languageExtensions: ReadonlyMap<string, readonly string[]> = new Map([
  ['javascript', ['.js', '.jsx', '.mjs', '.cjs']],
  ['typescript', ['.ts', '.tsx', '.mts', '.cts']],
  ['java', ['.java']],
  ['kotlin', ['.kt', '.kts']],
  ['cpp', ['.cpp', '.cc', '.cxx', '.hpp', '.hxx']],
  ['python', ['.py', '.pyi']],
  ['delphi', ['.pas', '.pp', '.dpr', '.dproj', '.dfm', '.fmx', '.dpk', '.dcu']],
]);

export const manifestRules: readonly {
  readonly kind: DetectionFinding['kind'];
  readonly name: string;
  readonly value: string;
}[] = [
  { kind: 'language', name: 'package.json', value: 'javascript' },
  { kind: 'build-tool', name: 'pom.xml', value: 'maven' },
  { kind: 'language', name: 'pom.xml', value: 'java' },
  { kind: 'build-tool', name: 'build.gradle', value: 'gradle' },
  { kind: 'build-tool', name: 'build.gradle.kts', value: 'gradle' },
  { kind: 'language', name: 'build.gradle.kts', value: 'kotlin' },
  { kind: 'language', name: 'settings.gradle.kts', value: 'kotlin' },
  { kind: 'build-tool', name: 'mvnw', value: 'maven' },
  { kind: 'build-tool', name: 'mvnw.cmd', value: 'maven' },
  { kind: 'build-tool', name: 'CMakeLists.txt', value: 'cmake' },
  { kind: 'build-tool', name: 'Makefile', value: 'make' },
  { kind: 'package-manager', name: 'conanfile.txt', value: 'conan' },
  { kind: 'package-manager', name: 'conanfile.py', value: 'conan' },
  { kind: 'package-manager', name: 'vcpkg.json', value: 'vcpkg' },
  { kind: 'language', name: 'requirements.txt', value: 'python' },
  { kind: 'package-manager', name: 'requirements.txt', value: 'pip' },
  { kind: 'language', name: 'setup.py', value: 'python' },
  { kind: 'language', name: 'setup.cfg', value: 'python' },
  { kind: 'language', name: 'pyproject.toml', value: 'python' },
  { kind: 'package-manager', name: 'Pipfile', value: 'pipenv' },
  { kind: 'language', name: 'Pipfile', value: 'python' },
  { kind: 'package-manager', name: 'Pipfile.lock', value: 'pipenv' },
  { kind: 'language', name: 'Pipfile.lock', value: 'python' },
  { kind: 'package-manager', name: 'poetry.lock', value: 'poetry' },
  { kind: 'language', name: 'poetry.lock', value: 'python' },
  { kind: 'package-manager', name: 'uv.lock', value: 'uv' },
  { kind: 'language', name: 'uv.lock', value: 'python' },
  { kind: 'package-manager', name: 'package-lock.json', value: 'npm' },
  { kind: 'package-manager', name: 'npm-shrinkwrap.json', value: 'npm' },
  { kind: 'package-manager', name: 'yarn.lock', value: 'yarn' },
  { kind: 'package-manager', name: 'pnpm-lock.yaml', value: 'pnpm' },
  { kind: 'package-manager', name: 'pnpm-workspace.yaml', value: 'pnpm' },
  { kind: 'package-manager', name: 'bun.lock', value: 'bun' },
  { kind: 'package-manager', name: 'bun.lockb', value: 'bun' },
];

export const sourceRootNames = ['src/main/java', 'src/main/kotlin', 'src', 'app', 'Source'];

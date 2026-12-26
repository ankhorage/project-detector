import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { expect, test } from 'bun:test';

import { inspectProjectAsync } from './inspectProjectAsync.js';

test('reports a large Ankhorage app manifest without reading it under the byte budget', async () => {
  const fixture = await mkdtemp(join(tmpdir(), 'project-detector-ankh-'));
  try {
    await writeFile(join(fixture, 'package.json'), '{"name":"app"}');
    await writeFile(join(fixture, 'ankh.config.json'), ' '.repeat(1_048_576));

    const result = await inspectProjectAsync(fixture);

    expect(result.complete).toBe(true);
    expect(result.diagnostics).toEqual([]);
    expect(result.manifests).toEqual(['ankh.config.json', 'package.json']);
  } finally {
    await rm(fixture, { recursive: true });
  }
});

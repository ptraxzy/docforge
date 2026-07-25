import assert from 'node:assert/strict';
import { mkdtemp, mkdir, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { detectFramework } from '../src/utils/detector.js';

async function withTempProject(callback) {
  const directory = await mkdtemp(path.join(os.tmpdir(), 'docforge-test-'));
  try {
    return await callback(directory);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
}

test('detectFramework recognises a Next.js project', async () => {
  await withTempProject(async (directory) => {
    await writeFile(path.join(directory, 'package.json'), JSON.stringify({ dependencies: { next: '15.0.0' } }));
    assert.deepEqual(await detectFramework(directory), { type: 'react-next', root: directory });
  });
});

test('detectFramework gives Laravel precedence over a JavaScript package', async () => {
  await withTempProject(async (directory) => {
    await mkdir(path.join(directory, 'app'));
    await writeFile(path.join(directory, 'artisan'), '');
    await writeFile(path.join(directory, 'package.json'), JSON.stringify({ dependencies: { react: '19.0.0' } }));
    assert.deepEqual(await detectFramework(directory), { type: 'laravel', root: directory });
  });
});

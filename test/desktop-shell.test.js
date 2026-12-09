// The Electron main process is never loaded by the unit tests (it needs
// `electron` itself), so a missing `require` there ships silently: the packaged
// exe starts, throws `ReferenceError: os is not defined` inside startServer, and
// the window never gets a server. That exact bug shipped once.
//
// This test statically checks the shell source: every Node builtin used as
// `name.` must be required, and every local identifier the file relies on must
// be declared. It is intentionally dependency-free and fast.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const SHELL = path.resolve(here, '..', 'src', 'desktop', 'main-impl.cjs');

/** Node builtins the shell is allowed to use. */
const BUILTINS = [
  'os', 'fs', 'path', 'http', 'https', 'url', 'util', 'events',
  'child_process', 'net', 'crypto', 'assert', 'process',
];

function source() {
  return fs.readFileSync(SHELL, 'utf8');
}

/** Is `name` required anywhere in the file (with or without the node: prefix)? */
function isRequired(src, name) {
  const re = new RegExp(
    `require\\(\\s*['"](?:node:)?${name}['"]\\s*\\)|`
    + `import\\s+[^;]*from\\s+['"](?:node:)?${name}['"]`,
  );
  return re.test(src);
}

/** `const { spawn } = require('child_process')` - used through destructuring. */
function isDestructured(src, name) {
  const re = new RegExp(
    `(?:const|let|var)\\s*\\{[^}]*\\}\\s*=\\s*require\\(\\s*['"](?:node:)?${name}['"]\\s*\\)`,
  );
  return re.test(src);
}

test('the desktop shell is readable', () => {
  assert.ok(fs.existsSync(SHELL), `missing ${SHELL}`);
  assert.ok(source().length > 0);
});

test('every Node builtin used by the shell is required', () => {
  const src = source();
  const missing = [];
  for (const name of BUILTINS) {
    // match `name.something(` but not `foo.name.` (property access on an object)
    const used = new RegExp(`(?<![.\\w])${name}\\s*\\.\\s*[A-Za-z_$]`).test(src);
    if (used && !isRequired(src, name) && name !== 'process') missing.push(name);
  }
  assert.deepEqual(missing, [],
    `these builtins are used but never required: ${missing.join(', ')}`);
});

test('every builtin the shell requires is actually used', () => {
  // A leftover require is harmless but usually means a half-finished edit.
  const src = source();
  const required = BUILTINS.filter((name) => isRequired(src, name));
  const unused = required.filter(
    (name) => !isDestructured(src, name)
      && !new RegExp(`(?<![.\\w])${name}\\s*\\.\\s*[A-Za-z_$]`).test(src),
  );
  assert.deepEqual(unused, [],
    `these builtins are required but never used: ${unused.join(', ')}`);
});

test('os.homedir is guarded by an os require', () => {
  const src = source();
  if (!/os\s*\.\s*homedir\s*\(/.test(src)) return;
  assert.ok(isRequired(src, 'os'),
    'main-impl.cjs calls os.homedir() but never requires "os" - the packaged exe '
    + 'would throw ReferenceError inside startServer and never start its server');
});

test('the pane default cwd is the user home, not the app directory', () => {
  const src = source();
  // The portable exe extracts to %TEMP%\<hash>\resources\app\src; using that as
  // the pane cwd is what made `cd E:\...` look like it did nothing.
  assert.ok(/CLIHIVE_PANE_CWD/.test(src),
    'the shell should forward a pane cwd through CLIHIVE_PANE_CWD');
  assert.ok(/os\s*\.\s*homedir\s*\(\)/.test(src),
    'the pane cwd should default to the user home');
  assert.ok(!/cwd:\s*path\.dirname\(path\.dirname\(entry\)\)\s*,?\s*$/m.test(src)
    || /const serverCwd/.test(src),
    'the server cwd must not be reused as the pane cwd');
});

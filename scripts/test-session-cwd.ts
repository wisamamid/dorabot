// Run: npx tsx scripts/test-session-cwd.ts
import { homedir } from 'node:os';
import { join } from 'node:path';
import { resolveSessionCwd } from '../src/gateway/session-cwd.js';

let fail = 0;
function check(name: string, got: unknown, want: unknown) {
  const ok = got === want;
  console.log(`  ${ok ? 'ok  ' : 'FAIL'}  ${name}${ok ? '' : ` got ${got} want ${want}`}`);
  if (!ok) fail++;
}
check('run cwd wins', resolveSessionCwd('/a/b', '/c'), '/a/b');
check('falls back to config cwd', resolveSessionCwd(undefined, '/c/d/'), '/c/d');
check('tilde expands', resolveSessionCwd(undefined, '~/proj'), join(homedir(), 'proj'));
check('default ~/Desktop', resolveSessionCwd(undefined, ''), join(homedir(), 'Desktop'));
check('relative made absolute', resolveSessionCwd('x', '/c')?.startsWith('/'), true);
check('nul rejected', resolveSessionCwd('/a\0b', '/c'), undefined);
if (fail) { console.log(`${fail} failed`); process.exit(1); }
console.log('all passed');

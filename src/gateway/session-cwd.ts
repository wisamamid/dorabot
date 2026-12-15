import { homedir } from 'node:os';
import { resolve as pathResolve } from 'node:path';

/**
 * Effective working directory of a session run, as an absolute path.
 * Mirrors agent.ts (`cwd || config.cwd`); falls back to ~/Desktop (the Electron
 * default) when neither is set. Returns undefined only for an unusable value.
 */
export function resolveSessionCwd(runCwd?: string | null, configCwd?: string | null): string | undefined {
  const raw = (runCwd && runCwd.trim()) || (configCwd && configCwd.trim()) || '';
  const base = raw || pathResolve(homedir(), 'Desktop');
  if (base.includes('\0')) return undefined;
  const expanded = base === '~' ? homedir() : base.startsWith('~/') ? pathResolve(homedir(), base.slice(2)) : base;
  return pathResolve(expanded);
}

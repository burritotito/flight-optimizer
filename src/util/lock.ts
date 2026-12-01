import { mkdirSync, openSync, closeSync, writeFileSync, readFileSync, unlinkSync, existsSync } from 'node:fs';
import { join } from 'node:path';

/** Exclusive scan lock: prevents overlapping scans (and therefore duplicate metered requests). */
export class ScanLock {
  private path: string;
  private held = false;
  constructor(dir: string) {
    mkdirSync(dir, { recursive: true });
    this.path = join(dir, 'scan.lock');
  }

  acquire(): void {
    try {
      const fd = openSync(this.path, 'wx');
      writeFileSync(fd, JSON.stringify({ pid: process.pid, startedAt: new Date().toISOString() }));
      closeSync(fd);
      this.held = true;
    } catch (e) {
      if ((e as NodeJS.ErrnoException).code !== 'EEXIST') throw e;
      const info = this.read();
      if (info && !pidAlive(info.pid)) {
        unlinkSync(this.path); // stale lock from a crashed run
        return this.acquire();
      }
      throw new Error(`Another scan is running (pid ${info?.pid ?? '?'}, started ${info?.startedAt ?? '?'}). Lock: ${this.path}`);
    }
  }

  release(): void {
    if (this.held && existsSync(this.path)) unlinkSync(this.path);
    this.held = false;
  }

  private read(): { pid: number; startedAt: string } | null {
    try {
      return JSON.parse(readFileSync(this.path, 'utf8'));
    } catch {
      return null;
    }
  }
}

function pidAlive(pid: number): boolean {
  try {
    process.kill(pid, 0);
    return true;
  } catch (e) {
    return (e as NodeJS.ErrnoException).code === 'EPERM';
  }
}

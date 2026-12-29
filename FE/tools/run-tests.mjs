// Vitest fails with "failed to find the runner" when the working directory has a
// lowercase drive letter (d:\), which is how some editors open terminals on
// Windows. Run the Angular CLI from the real path instead.
import { spawnSync } from 'node:child_process';
import { realpathSync } from 'node:fs';
import { join } from 'node:path';

const cwd = realpathSync.native(process.cwd());
const cli = join(cwd, 'node_modules/@angular/cli/bin/ng.js');
const result = spawnSync(process.execPath, [cli, 'test', ...process.argv.slice(2)], {
  cwd,
  stdio: 'inherit',
});

process.exit(result.status ?? 1);

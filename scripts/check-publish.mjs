import { readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const root = process.argv[2] ?? 'public';
for (const page of ['index.html', 'dashboard/index.html']) {
  const path = join(root, page);
  const stat = statSync(path);
  if (!stat.isFile() || !stat.size) throw new Error(`Missing or empty page: ${path}`);
}

const path = join(root, 'dashboard/data/training_core.json');
const count = JSON.parse(readFileSync(path, 'utf8'))?.summary?.totalWorkouts;
if (!Number.isInteger(count) || count <= 0) throw new Error(`Expected workouts in ${path}`);
console.log('Verified blog, dashboard, and workout data.');

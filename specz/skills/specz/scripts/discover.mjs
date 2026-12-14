import { lstatSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const args = process.argv.slice(2);
const includeCompleted = args.includes('--all');
const root = args.find(arg => arg !== '--all') ?? 'specs';

function candidates() {
  if (!lstatSync(root, { throwIfNoEntry: false })) return [];
  const results = [];
  for (const entry of readdirSync(root, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const path = join(root, entry.name, '状态.md');
    if (!lstatSync(path, { throwIfNoEntry: false })?.isFile()) continue;

    const text = readFileSync(path, 'utf8');
    const header = text.split(/^##\s/m, 1)[0];
    const status = header.match(/^-[ \t]+状态[：:](.*)$/m)?.[1].trim();
    if (status === '已完成' && !includeCompleted) continue;

    results.push({
      路径: path,
      任务: header.match(/^# (.+)$/m)?.[1].trim() || entry.name,
      状态: status || '待核对',
      摘要: text.match(/^-[ \t]+任务摘要[：:](.*)$/m)?.[1].trim(),
      分支: text.match(/^-[ \t]+工作分支[：:](.*)$/m)?.[1].trim(),
    });
  }
  return results;
}

console.log(JSON.stringify(candidates()));

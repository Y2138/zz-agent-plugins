import { readFileSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { dirname, join, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const PROVIDER = 'prd-designz';
const RANK = 600;
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', 'skills');
const SKILLS = [
  { name: 'design-md', modelInvocable: true, userInvocable: true },
  { name: 'extract-design-md', modelInvocable: true, userInvocable: true },
  { name: 'project-ui-prototyper', modelInvocable: true, userInvocable: true },
];

function parseSkill(raw, file) {
  const frontmatter = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/u.exec(raw);
  if (frontmatter === null) throw new Error(`prd-designz: ${file} has no YAML frontmatter`);

  const fields = {};
  for (const line of frontmatter[1].split(/\r?\n/)) {
    const match = /^([A-Za-z][\w-]*):\s*(.+)$/u.exec(line);
    if (match === null) continue;
    let value = match[2].trim();
    if (/^[>|][+-]?$/.test(value)) throw new Error(`prd-designz: ${file} must keep ${match[1]} on one line`);
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    fields[match[1]] = value;
  }

  if (typeof fields.name !== 'string' || fields.name === '') {
    throw new Error(`prd-designz: ${file} has no name`);
  }
  if (typeof fields.description !== 'string' || fields.description === '') {
    throw new Error(`prd-designz: ${file} has no description`);
  }
  return {
    name: fields.name,
    description: fields.description,
    content: raw.slice(frontmatter[0].length).trim(),
  };
}

function candidate(skill) {
  const directory = join(ROOT, skill.name);
  const path = join(directory, 'SKILL.md');
  const parsed = parseSkill(readFileSync(path, 'utf8'), path);
  if (parsed.name !== skill.name) {
    throw new Error(`prd-designz: ${path} declares skill "${parsed.name}", expected "${skill.name}"`);
  }
  return {
    name: skill.name,
    description: parsed.description,
    invocation: {
      modelInvocable: skill.modelInvocable,
      userInvocable: skill.userInvocable,
    },
    provider: PROVIDER,
    source: 'bundled',
    rank: RANK,
    resourceBase: { kind: 'directory', path: directory.split(sep).join('/') },
    locator: path,
  };
}

export const name = 'prd-designz';
export const inject = ['skills'];

export function apply(ctx) {
  const candidates = SKILLS.map(candidate);
  const provider = {
    name: PROVIDER,
    list: () => Promise.resolve(candidates),
    async get(item, options) {
      const { rank, locator, ...summary } = item;
      const parsed = parseSkill(
        await readFile(locator, { encoding: 'utf8', signal: options.signal }),
        locator,
      );
      return { ...summary, content: parsed.content };
    },
  };
  ctx.skills.registerProvider(() => provider);
}

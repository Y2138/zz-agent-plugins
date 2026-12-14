import { readFileSync } from 'node:fs';

export const name = 'natural-zh';
export const inject = ['systemPrompt'];

export function apply(ctx) {
  ctx.systemPrompt.section({
    name,
    order: 10,
    text: readFileSync(new URL('../提示词.md', import.meta.url), 'utf8'),
  });
}

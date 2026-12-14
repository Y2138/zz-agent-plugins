const { readFileSync } = require('node:fs');
const { join } = require('node:path');

const additionalContext = readFileSync(join(__dirname, '..', '提示词.md'), 'utf8');
process.stdout.write(JSON.stringify({
  hookSpecificOutput: { hookEventName: 'SessionStart', additionalContext },
}));

// Printer-jam one-liner: emit a single sentence, nothing else (cap 160 chars).
const fs = require('fs');
const path = require('path');
const sentence = "My printer only jams when the deadline is watching, then prints a test page perfectly just to prove it could have helped.";
function writeSentence(text) {
  if (!text || text !== text.trim()) throw new Error('sentence must be non-empty with no stray padding');
  if (text.length > 160) throw new Error('sentence over the 160-character cap');
  if (text.includes('\n') || text.includes('\r')) throw new Error('sentence must be one line');
  if (!text.endsWith('.')) throw new Error('sentence must end with a full stop');
  const dir = process.env.OUTPUT_DIR || process.cwd();
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'output.txt'), text, 'utf8');
  return dir;
}
const dir = writeSentence(sentence);
console.log(`output.txt written to ${dir} (${sentence.length} characters)`);

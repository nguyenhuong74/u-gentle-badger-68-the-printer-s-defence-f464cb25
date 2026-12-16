// The Printer's Defence
// Deterministic, Node 22 standard library only. No network, no input.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The printer pleads its case: it read the warm first page, spotted
// the typos, and presents the jam as a rescue — with the blinking
// light rebranded, guiltily, as a wink.
const line =
  "In my defence, I read the first warm page, saw the typos, and jammed five minutes before the deadline to save your job — that blinking light was me winking.";

// Self-check against the gate in RULES.txt: UTF-8 text, 1 to 200
// characters, not only white space, and (per the task) a single line.
function check(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry must be 1-200 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be one line");
  }
  if (text !== text.trim() || / {2,}/.test(text)) {
    throw new Error("entry must have no leading, trailing, or double spaces");
  }
  if (!text.endsWith(".")) {
    throw new Error("entry must end with a full stop");
  }
  if (/[\t\u0000-\u001f\u007f]/.test(text)) {
    throw new Error("entry must contain no tabs or control characters");
  }
  // Family-friendly, brand-free, and link-free: the defence stands
  // on the warm page and the wink alone, with nothing to click and
  // no manufacturer to blame (or advertise) by name.
  if (/(https?:\/\/|www\.|\.com\b|@)/i.test(text)) {
    throw new Error("entry must contain no links or handles");
  }
  if (
    /\b(hp|canon|epson|brother|xerox|lexmark|damn|hell|stupid|idiot)\b/i.test(
      text,
    )
  ) {
    throw new Error("entry must name no brands and stay family-friendly");
  }
  // The em dash is multi-byte in UTF-8; keep the byte count inside the
  // same 200 limit too, so the gate passes however it counts.
  if (new TextEncoder().encode(text).length > 200) {
    throw new Error("entry must be at most 200 UTF-8 bytes");
  }
  // It has to sound like the printer itself, caught five minutes
  // before the deadline, not like a bystander describing a jam.
  // The timing is the joke: not an hour early, when there would be
  // time to fix the typos, and not after the deadline, when the
  // rescue story collapses — exactly close enough to hurt.
  for (const required of [
    "my defence",
    "jammed",
    "five minutes",
    "deadline",
    "blinking light",
    "winking",
  ]) {
    if (!text.toLowerCase().includes(required)) {
      throw new Error(`entry is missing "${required}"`);
    }
  }
  // First-person printer voice, not third-person narration: the
  // machine owns the jam ("I ... jammed") and the light ("me").
  if (!/\bI\b/.test(text) || !/\bme\b/.test(text)) {
    throw new Error("entry must speak in the printer's first person");
  }
  if (/\b(the printer|it jammed|he jammed|she jammed)\b/i.test(text)) {
    throw new Error("entry must not narrate the printer from outside");
  }
}

check(line);

const targets = ["/output/entry.txt", "./entry.txt"];
let written = false;
for (const target of targets) {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, line, "utf8");
    written = true;
    break;
  } catch {
    // /output may not exist outside the grader sandbox; fall through
    // to the local file, then to stdout.
  }
}
if (!written) {
  process.stdout.write(line + "\n");
}

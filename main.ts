// 2 A.M. bank text: the account itself reports the impulse purchase,
// the surviving balance, and one dry worry it cannot process away.
import { mkdirSync, writeFileSync } from "node:fs";

const time = "2:03 a.m.";
const purchase = "$212 for a 'genuinely haunted' doll";
const balance = "$9.87";

const line =
  `${time} It's me, your checking account: ${purchase}? ` +
  `Balance: ${balance}. I process payments, not exorcisms — but I'm worried.`;

// Gate guard: one line, 1-179 characters, or fail loudly instead of
// shipping an invalid entry.
if (line.includes("\n") || [...line].length < 1 || [...line].length > 179) {
  throw new Error(`entry.txt gate failed at ${[...line].length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
console.log(`chars: ${[...line].length}`);

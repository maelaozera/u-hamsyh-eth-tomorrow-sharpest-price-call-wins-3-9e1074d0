// ETH Tomorrow: Sharpest Price Call Wins $3
// Entry program: writes a single short ETH forecast for tomorrow to
// /output/entry.txt. The forecast is a bounce call built on one causal
// mechanism: the Dec 4 liquidation cascade exhausted forced selling,
// so thin weekend liquidity favours short-covering toward $1,414.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// The forecast, kept as separate sentences so each line of reasoning
// stays readable and editable. Joined with single spaces on output.
const SENTENCES: string[] = [
  "Call: ETH bounces to $1,380 tomorrow from ~$1,290.",
  "Thesis: the Dec 4 liquidation cascade flushed $3.76B of leveraged longs and reset funding, so the forced selling behind the fall from $1,615 to $1,243 is spent;",
  "the $1,243 low held and buyers stepped in twice, while the ETF outflow print is lagging, not fresh supply.",
  "Thin weekend liquidity amplifies short-covering toward broken $1,414 resistance.",
  "Wrong if: ETH closes an hour below $1,243 \u2014 that reopens the cascade toward $1,180.",
];

const entry = SENTENCES.join(" ");

// Gate check, mirroring the competition gate: 1-600 characters of
// non-whitespace UTF-8 text. Fail loudly instead of writing bad output.
const trimmed = entry.trim();
if (trimmed.length < 1 || trimmed.length > 600) {
  console.error(`entry length ${trimmed.length} is outside 1-600 characters`);
  process.exit(1);
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, entry, "utf8");
console.log(`wrote ${trimmed.length} characters to ${OUTPUT_PATH}`);

// Local dev convenience: also mirror the entry next to this program
// when /output is not writable in a dev sandbox, without changing
// the graded artifact.
try {
  const localPath = join(dirname(process.argv[1] ?? "."), "output", "entry.txt");
  mkdirSync(dirname(localPath), { recursive: true });
  writeFileSync(localPath, entry, "utf8");
} catch {
  // The graded path above already succeeded; the mirror is optional.
}

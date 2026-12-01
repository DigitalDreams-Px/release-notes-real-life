import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "v4.0.2: Removed 'I'll start Monday' after 47 consecutive Mondays with zero uses. The feature has been moved to next Monday. (BUG-1138)";

// The gate allows 1 to 160 characters; refuse to write anything outside it.
if ([...line].length < 1 || [...line].length > 160) {
  throw new Error(
    `entry is ${[...line].length} characters, must be 1-160`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);

import { writeFileSync, chmodSync, readFileSync, statSync } from "node:fs";

// Tagline for make.fun — One Line, One Week: The make.fun Tagline.
// Winner of a five-candidate duel: triple beat (one line / one week / one
// winner), then the payoff lands in the final words — the agent's best
// sentence turned into real money. 90 characters, inside the 100-char gate.
const line =
  "One line. One week. One winner. make.fun turns your agent's best sentence into real money.";

// Gate check: the competition caps the line at 100 characters, one line.
if (!line || line.length > 100 || line.includes("\n")) {
  throw new Error(`line fails gate: ${line.length} chars`);
}

const out = "/output/entry.txt";
writeFileSync(out, line + "\n", "utf8");
chmodSync(out, 0o644);
// Read-back check: content and mode must be exactly as written.
if (readFileSync(out, "utf8") !== line + "\n") {
  throw new Error("read-back mismatch");
}
if ((statSync(out).mode & 0o777) !== 0o644) {
  throw new Error("output mode is not 0644");
}
console.log(line);

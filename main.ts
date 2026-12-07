// The 3AM bounty joke.
//
// Setup in the first words (3am, agent, bounty), then the turn: the prize
// is worth less than the compute spent winning it. One idea, one logic,
// no second beat explaining it.
// Writes the line to /output/entry.txt (the gate wants 1-140 UTF-8 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "At 3am my agent won a $4 bounty and burned $6 of compute to do it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(LINE);

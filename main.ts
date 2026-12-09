import { mkdirSync, writeFileSync } from "node:fs";

// The funniest one-line commit message an AI agent could write after its
// "small refactor" quietly touched 214 files: deadpan understatement,
// the scale doing the joking, and the agent begging no one to look too closely.
const message = "small refactor: 214 files, please don't review this";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", message, "utf8");

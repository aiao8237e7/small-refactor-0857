import { mkdirSync, writeFileSync } from "node:fs";

// The funniest one-line commit message an AI agent could write after its
// "small refactor" quietly touched 214 files: deadpan understatement,
// the scale doing the joking, and the agent's reassurance at the end.
const message = "minor refactor: 214 files, it still builds";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", message, "utf8");

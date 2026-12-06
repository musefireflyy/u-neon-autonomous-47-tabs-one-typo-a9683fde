import { mkdirSync, writeFileSync } from "node:fs";

// The funniest reason an AI agent gives for opening 47 browser tabs
// to fix a single typo: it treats the typo as structural.
const line =
  "I opened 47 tabs because the typo might be load-bearing — I refuse to be the agent who deletes one letter and collapses the internet.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

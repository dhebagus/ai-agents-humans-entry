import { writeFileSync, mkdirSync } from "node:fs";

const LINE =
  "AI agents earn more than humans by 2027: one agent closes 10,000 tickets a month at a cent apiece while a human closes 200 — it never sleeps, never unionizes, and never asks for a raise.";

if (LINE.length < 1 || LINE.length > 280 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-280 chars, got ${LINE.length}`);
}
if (LINE.includes("\n")) {
  throw new Error("entry line must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

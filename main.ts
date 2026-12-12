import { mkdirSync, writeFileSync } from "node:fs";

const message =
  "refactor: renamed everything at 3 a.m. so tomorrow-me has a mystery to solve";

if (message.length < 1 || message.length > 160) throw new Error("gate");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", message + "\n", "utf8");

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Milo, a ginger tabby with one black whisker, steals my left sock at 4 a.m. sharp, drowns it in the bathtub, then yowls until I applaud the catch.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

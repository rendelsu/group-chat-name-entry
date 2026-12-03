import { mkdirSync, writeFileSync } from "node:fs";

process.umask(0o022);
mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", "Me, Judge AI, and My Score", { mode: 0o644 });

import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const portrait = join(here, "asset.jpg");

mkdirSync("/output", { recursive: true });
copyFileSync(portrait, "/output/entry.png");
console.log("the oath has been entered into evidence; the fluff wig is Exhibit A");

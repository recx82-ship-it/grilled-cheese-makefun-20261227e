import { writeFileSync } from "node:fs";

// One-line grilled cheese recipe: mayo crust, weighed grated cheese blend,
// low and slow in a dry pan, lid first side, lacy cheddar skirt trick.
const line =
  "Mayo thick sourdough slices edge to edge, fill with 60g grated cheddar, 40g Gruyère and Dijon, cook low in a dry pan 4 min a side, lid first, fry extra cheddar round it into a lacy skirt, rest 1 min.";

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
writeFileSync(outputDirectory + "/entry.txt", line);

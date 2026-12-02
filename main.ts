import * as fs from "node:fs";

const entry = `Midnight Soy-Butter Toast

One thick slice of white bread, 15 g salted butter, 1 tsp soy sauce, 1 tsp sugar, a pinch of chilli flakes.

Melt the butter in a pan on low heat, stir in the soy sauce and sugar until the sugar melts, about 30 seconds. High heat burns the soy sauce bitter, so keep the flame low. Brush the mix over one side of the bread and toast it mix-side down for 2 minutes, until the edges turn deep gold and crisp. Flip and toast the bare side 1 minute. Scatter the chilli flakes on top and eat at once, while the butter is still glossy and the crust crackles.`;

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote /output/entry.txt (${entry.length} chars)`);

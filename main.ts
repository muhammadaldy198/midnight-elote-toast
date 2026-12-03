import { writeFileSync } from "node:fs";

const entry = `Midnight Elote Toast

One thick slice of sourdough. Four pantry things: 80 g canned sweetcorn, drained, 1 tbsp mayonnaise, 30 g grated sharp cheddar, 1/2 tsp chilli flakes.

Tip the corn into a dry pan on high for 3 minutes, shaking once, until kernels blister, pop and char at edges. Toast the bread dark, spread the mayonnaise edge to edge, scatter over the cheddar.

Pile the smoking corn on top so its heat melts the cheddar to glue, press with a spoon so no kernel escapes, dust with chilli. Eat at once: shattering toast, smoky-sweet corn, creamy tang, molten salty cheese, heat arriving last.
`;

if (entry.length < 1 || entry.length > 600) {
  throw new Error(`entry length ${entry.length} outside 1..600`);
}

writeFileSync("/output/entry.txt", entry);

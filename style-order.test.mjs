import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

// The CSS minifier drops `translate` when `transform` follows it in a rule,
// which moves panels off screen in the built game only.
test("translate follows transform in every rule", () => {
  for (const file of readdirSync(new URL(".", import.meta.url)).filter((f) => f.endsWith(".css")))
    for (const [rule] of readFileSync(new URL(file, import.meta.url), "utf8").matchAll(/\{[^{}]*\}/g)) {
      const a = rule.search(/[\s;{]translate:/),
        b = rule.search(/[\s;{]transform:/);
      assert.ok(a < 0 || b < a, file + rule);
    }
});

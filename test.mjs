import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

test("index.html renders project heading", () => {
  const html = fs.readFileSync(new URL("./index.html", import.meta.url), "utf8");
  assert.match(html, /cekdevpulse/);
});

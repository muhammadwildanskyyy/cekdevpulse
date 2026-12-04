import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

test("app/page.tsx renders project heading", () => {
  const page = fs.readFileSync(
    new URL("./app/page.tsx", import.meta.url),
    "utf8",
  );
  assert.match(page, /cekdevpulse/);
});

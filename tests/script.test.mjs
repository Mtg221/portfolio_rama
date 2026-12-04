import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SCRIPT = join(ROOT, "js", "script.js");

const loadPortfolio = () => {
  assert.ok(existsSync(SCRIPT), "js/script.js is missing");
  const code = readFileSync(SCRIPT, "utf8");
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  vm.runInContext(code, sandbox);
  assert.ok(sandbox.window.Portfolio, "window.Portfolio not exported");
  return sandbox.window.Portfolio;
};

const normalizeSpace = (s) => s.replace(/[\u00a0\u202f]/g, " ");

test("formatFr formats numbers with French thousands separator", () => {
  const { formatFr } = loadPortfolio();
  assert.equal(normalizeSpace(formatFr(209634)), "209 634");
  assert.equal(normalizeSpace(formatFr(6260)), "6 260");
  assert.equal(normalizeSpace(formatFr(403)), "403");
  assert.equal(normalizeSpace(formatFr(0)), "0");
});

test("filterWorks returns all items for 'all' and matching items for a category", () => {
  const { filterWorks } = loadPortfolio();
  const items = [
    { cat: "instagram", id: 1 },
    { cat: "tiktok", id: 2 },
    { cat: "canva", id: 3 },
    { cat: "tiktok", id: 4 },
  ];
  assert.equal(filterWorks(items, "all").length, 4);
  assert.deepEqual(
    filterWorks(items, "tiktok").map((i) => i.id),
    [2, 4],
  );
  assert.deepEqual(
    filterWorks(items, "canva").map((i) => i.id),
    [3],
  );
});

import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const INDEX = join(ROOT, "index.html");
const CSS = join(ROOT, "css", "styles.css");

const readIndex = () => {
  assert.ok(existsSync(INDEX), "index.html is missing");
  return readFileSync(INDEX, "utf8");
};

const attrValues = (html, tag, attr) => {
  const tagPattern = new RegExp(`<${tag}\\b[^>]*>`, "gi");
  const attrPattern = new RegExp(`\\s${attr}\\s*=\\s*"([^"]*)"`, "i");
  return [...html.matchAll(tagPattern)].map((m) => {
    const found = m[0].match(attrPattern);
    return found ? found[1] : null;
  });
};

const normalizeSpaces = (text) => text.replace(/[\u00a0\u202f]|&nbsp;|&#8239;/g, " ");

const FIGURES = [
  "209 634",
  "35 345",
  "6 260",
  "2 500",
  "+403",
  "3 297",
  "1 763",
  "13,1 K",
  "1 774",
  "719",
  "6,3 K",
  "2e prix",
];

const SECTION_IDS = [
  "presentation",
  "chiffres",
  "experiences",
  "realisations",
  "competences",
  "parcours",
  "contact",
];

const PALETTE = ["#FAF8F1", "#FAC9C9", "#F2ADC0", "#DB5C5C", "#6B3E3E"];

test('index.html exists and has lang="fr"', () => {
  assert.match(readIndex(), /<html[^>]*\slang="fr"/i);
});

test("every <img src> and href=\"assets/…\" resolves to an existing file", () => {
  const html = readIndex();
  const srcs = attrValues(html, "img", "src");
  assert.ok(srcs.length > 0, "no images found");
  const assetHrefs = [...html.matchAll(/href="((?:assets|css|js)\/[^"#?]+)"/g)].map((m) => m[1]);
  const scriptSrcs = attrValues(html, "script", "src").filter((s) => s && !/^https?:/.test(s));
  for (const path of [...srcs, ...assetHrefs, ...scriptSrcs]) {
    assert.ok(path, "empty src");
    assert.ok(existsSync(join(ROOT, decodeURI(path))), `missing file: ${path}`);
  }
});

test("every <img> has a non-empty alt", () => {
  const html = readIndex();
  const images = [...html.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0]);
  for (const tag of images) {
    const alt = tag.match(/\salt="([^"]*)"/i);
    assert.ok(alt && alt[1].trim().length > 0, `img without alt: ${tag}`);
  }
});

test('every href="#id" matches an element id', () => {
  const html = readIndex();
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  const anchors = [...html.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);
  assert.ok(anchors.length > 0, "no in-page links found");
  for (const anchor of anchors) {
    assert.ok(ids.has(anchor), `broken anchor #${anchor}`);
  }
});

test("contains verbatim figures", () => {
  const text = normalizeSpaces(readIndex());
  for (const figure of FIGURES) {
    assert.ok(text.includes(figure), `missing figure: ${figure}`);
  }
});

test("contains contact links", () => {
  const html = readIndex();
  assert.ok(html.includes('href="mailto:rsow3005@gmail.com"'), "missing mailto link");
  assert.ok(html.includes('href="tel:+221772071602"'), "missing tel link");
});

test("has sections", () => {
  const html = readIndex();
  for (const id of SECTION_IDS) {
    assert.match(html, new RegExp(`<section[^>]*\\sid="${id}"`), `missing section #${id}`);
  }
});

test("css defines palette", () => {
  assert.ok(existsSync(CSS), "css/styles.css is missing");
  const css = readFileSync(CSS, "utf8").toUpperCase();
  for (const color of PALETTE) {
    assert.ok(css.includes(color), `missing color ${color}`);
  }
});

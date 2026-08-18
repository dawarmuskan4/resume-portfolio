import { test } from "node:test";
import assert from "node:assert/strict";
import {
  easeOutCubic,
  computeScrollPercent,
  isInRevealZone,
  formatStat,
  nextActiveIndex,
} from "../lib/portfolio-motion";

test("easeOutCubic(0) is 0", () => {
  assert.equal(easeOutCubic(0), 0);
});

test("easeOutCubic(1) is 1", () => {
  assert.equal(easeOutCubic(1), 1);
});

test("easeOutCubic(0.5) is 0.875", () => {
  assert.equal(easeOutCubic(0.5), 0.875);
});

test("computeScrollPercent is 0 when page fits in viewport", () => {
  assert.equal(computeScrollPercent(0, 800, 900), 0);
});

test("computeScrollPercent is 50 at the halfway scroll point", () => {
  assert.equal(computeScrollPercent(500, 2000, 1000), 50);
});

test("computeScrollPercent is 100 at the bottom of the page", () => {
  assert.equal(computeScrollPercent(1000, 2000, 1000), 100);
});

test("isInRevealZone is true once the element crosses the 92% threshold", () => {
  assert.equal(isInRevealZone(500, 600, 1000), true);
});

test("isInRevealZone is false while the element is still below the fold", () => {
  assert.equal(isInRevealZone(950, 1050, 1000), false);
});

test("isInRevealZone is false once the element has fully scrolled past the top", () => {
  assert.equal(isInRevealZone(-200, -50, 1000), false);
});

test("formatStat years formats to one decimal with a trailing plus", () => {
  assert.equal(formatStat("years", 2.5), "2.5+");
});

test("formatStat users rounds and adds thousands separator plus trailing plus", () => {
  assert.equal(formatStat("users", 3000), "3,000+");
});

test("formatStat rerender rounds and wraps with a tilde and percent sign", () => {
  assert.equal(formatStat("rerender", 80), "~80%");
});

test("nextActiveIndex closes the row when re-clicking the open one", () => {
  assert.equal(nextActiveIndex(0, 0), -1);
});

test("nextActiveIndex opens the clicked row when a different one was open", () => {
  assert.equal(nextActiveIndex(0, 1), 1);
});

test("nextActiveIndex opens the clicked row when none was open", () => {
  assert.equal(nextActiveIndex(-1, 1), 1);
});

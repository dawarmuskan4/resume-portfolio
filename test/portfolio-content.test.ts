// test/portfolio-content.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  heroTitles,
  statTargets,
  experience,
  projects,
  toolkitGroups,
  education,
  contactInfo,
} from "../lib/portfolio-content";

test("heroTitles has the three rotating titles in order", () => {
  assert.deepEqual(heroTitles, [
    "Frontend Engineer",
    "React & Next.js Developer",
    "Full-Stack AI Engineer — in progress",
  ]);
});

test("statTargets match the resume figures", () => {
  assert.deepEqual(statTargets, { years: 2.5, users: 3000, rerender: 80 });
});

test("experience has both roles, most recent first, with three bullets each", () => {
  assert.equal(experience.length, 2);
  assert.equal(experience[0].company, "Anervea Data Labs · Pune, Maharashtra");
  assert.equal(experience[0].bullets.length, 3);
  assert.equal(experience[1].company, "United We Care · Gurugram, Haryana");
  assert.equal(experience[1].bullets.length, 3);
});

test("projects has six entries, first three flagship and last three not", () => {
  assert.equal(projects.length, 6);
  assert.deepEqual(
    projects.map((p) => p.flagship),
    [true, true, true, false, false, false]
  );
});

test("only the non-flagship projects carry an external link", () => {
  const flagship = projects.filter((p) => p.flagship);
  const rest = projects.filter((p) => !p.flagship);
  assert.ok(flagship.every((p) => p.link === undefined));
  assert.ok(rest.every((p) => typeof p.link === "string"));
});

test("toolkitGroups has the four named groups", () => {
  assert.deepEqual(
    toolkitGroups.map((g) => g.title),
    ["Frontend & Styling", "State, Data & Mobile", "Backend & Databases", "AI & LLM"]
  );
});

test("education matches the resume", () => {
  assert.deepEqual(education, {
    degree: "B.Tech, Computer Science Engineering (AI & DS)",
    school: "Panipat Institute of Engineering & Technology, Panipat, Haryana",
    years: "2020–2024",
    gpa: "CGPA 8.5",
  });
});

test("contactInfo has a tel-safe href alongside the display phone number", () => {
  assert.equal(contactInfo.phone, "+91 9354712356");
  assert.equal(contactInfo.phoneHref, "+919354712356");
  assert.equal(contactInfo.email, "dawarmuskan4@gmail.com");
});

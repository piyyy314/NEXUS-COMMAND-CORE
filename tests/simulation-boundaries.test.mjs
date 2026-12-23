import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");

test("SIGINT and EW interface identifies all telemetry as synthetic", () => {
  const source = read("../src/components/SigintSuite.tsx");
  assert.match(source, /SIMULATION ONLY/);
  assert.match(source, /No SDR, GNSS receiver, packet capture or RF transmitter is connected/);
});

test("malware review does not claim execution or isolation", () => {
  const source = read("../src/components/MalwareAnalyzer.tsx");
  assert.match(source, /AI Static Malware Review/);
  assert.match(source, /no sample execution/i);
  assert.match(source, /NO EXECUTION \/ NO ISOLATION/);
  assert.doesNotMatch(source, /Isolated Environment/);
});

test("phishing lab is explicitly draft-only", () => {
  const source = read("../src/components/PhishingLab.tsx");
  assert.match(source, /DRAFT GENERATION ONLY/);
  assert.match(source, /no email is sent/);
});

test("README distinguishes AI output and simulations from verified evidence", () => {
  const source = read("../README.md");
  assert.match(source, /does not perform active network probing/i);
  assert.match(source, /not a malware sandbox or EDR engine/i);
  assert.match(source, /not an independently verified observation/i);
});

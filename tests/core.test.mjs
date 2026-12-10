import test from "node:test";
import assert from "node:assert/strict";
import { makeGreeting } from "../dist/core.js";

test("creates a greeting with the trimmed name", () => {
  assert.equal(
    makeGreeting("  Rumi  "),
    "Hello, Rumi! Welcome to Elarumi MCP."
  );
});

test("rejects an empty name", () => {
  assert.throws(() => makeGreeting("   "), /must not be empty/i);
});

test("rejects names longer than 80 characters", () => {
  assert.throws(() => makeGreeting("a".repeat(81)), /80 characters or fewer/i);
});

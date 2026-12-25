import test from "node:test";
import assert from "node:assert/strict";
import { normalizeGitHubUsername, normalizePortfolioUrl } from "../src/utils/readmeLinks.js";

test("normalizes valid GitHub usernames", () => {
  assert.equal(normalizeGitHubUsername("  octocat  "), "octocat");
  assert.equal(normalizeGitHubUsername("a"), "a");
});

test("replaces invalid GitHub usernames with a safe fallback", () => {
  for (const value of ["bad/name", "-leading", "trailing-", "two words", ""]) {
    assert.equal(normalizeGitHubUsername(value), "username");
  }
});

test("accepts absolute HTTP(S) portfolio URLs", () => {
  assert.equal(normalizePortfolioUrl("https://example.com/portfolio"), "https://example.com/portfolio");
  assert.equal(normalizePortfolioUrl("http://example.com/"), "http://example.com/");
});

test("rejects unsafe or credential-bearing portfolio URLs", () => {
  for (const value of ["javascript:alert(1)", "https://", "https://user:pass@example.com/", "/relative"]) {
    assert.equal(normalizePortfolioUrl(value), "");
  }
});

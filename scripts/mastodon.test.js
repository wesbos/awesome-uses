const assert = require('node:assert/strict');
const test = require('node:test');
const {
  MASTODON_HANDLE_PATTERN,
  isValidMastodonHandle,
} = require('../src/util/mastodon.cjs');

test('accepts Mastodon servers with subdomains', () => {
  assert.equal(isValidMastodonHandle('@vale@fedi.vale.rocks'), true);
  assert.equal(
    MASTODON_HANDLE_PATTERN.test('@someone@social.example.co.uk'),
    true
  );
});

test('accepts a standard Mastodon server domain', () => {
  assert.equal(isValidMastodonHandle('@hello@mastodon.social'), true);
});

test('rejects malformed Mastodon handles', () => {
  assert.equal(isValidMastodonHandle('@vale'), false);
  assert.equal(isValidMastodonHandle('vale@fedi.vale.rocks'), false);
  assert.equal(isValidMastodonHandle('@vale@fedi'), false);
});

const MASTODON_HANDLE_PATTERN = /^@(\w){1,30}@(\w)+\.(.?\w)+$/;

function isValidMastodonHandle(value) {
  return MASTODON_HANDLE_PATTERN.test(value);
}

module.exports = {
  MASTODON_HANDLE_PATTERN,
  isValidMastodonHandle,
};

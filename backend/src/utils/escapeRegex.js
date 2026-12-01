// escapes regex special chars so user text is matched as plain text
// e.g. "R&D (east)" or ".*" can't turn into a regex pattern
const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

module.exports = escapeRegex;

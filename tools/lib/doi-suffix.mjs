// DOI suffix scheme for Heavy Metal Index pages.
//
// Synthesis records already minted under prefix 10.83376 use basename-only
// suffixes: hmi.<page-basename>. That shape is frozen for synthesis (and for
// every non-ingredient family) so a re-run of mint-dois.mjs still recognises
// and skips the 31 existing findable records.
//
// Ingredient pages previously shared that basename-only shape, which collided
// with product pages of the same basename (41 collisions). Ingredients now
// use an unambiguous suffix: hmi.ingredient.<slug-basename>. Existing
// synthesis DOIs are not rewritten.
//
// The suffix must stay a pure function of the wiki-relative slug so a later
// mint can reproduce it and skip a page that already carries that DOI.

export function wikiSlug(filePath, repoRoot) {
  const posix = String(filePath).replace(/\\/g, "/")
  const root = String(repoRoot || "").replace(/\\/g, "/").replace(/\/+$/, "")
  let rel = posix
  if (root && (posix === root || posix.startsWith(root + "/"))) {
    rel = posix.slice(root.length).replace(/^\/+/, "")
  }
  rel = rel.replace(/^wiki\//, "").replace(/\.md$/i, "")
  return rel
}

export function generateSuffix(slug) {
  const normalized = String(slug || "")
    .replace(/\\/g, "/")
    .replace(/^\/+|\/+$/g, "")
    .replace(/\.md$/i, "")
    .replace(/^wiki\//, "")
  const parts = normalized.split("/").filter(Boolean)
  const basename = (parts.at(-1) || "").toLowerCase()
  if (!basename) {
    throw new Error("generateSuffix: empty slug")
  }
  if (parts[0] === "ingredients") {
    return `hmi.ingredient.${basename}`
  }
  return `hmi.${basename}`
}

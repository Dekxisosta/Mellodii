// Full-text search helper (T6.1). Wraps lunr; the app's data stays in index.html.
// build(docs): docs = [{ k: "n:<id>", t: "title text", b: "body text" }, ...]
// hits(word):  Set of keys whose text matches one typed word, by stem, prefix, or a one-letter typo.
// index.html ORs this with its old substring test, so a search never returns fewer matches than before.
export function createSearch(lunr) {
  let idx = null;
  let cache = new Map();

  function build(docs) {
    cache = new Map();
    idx = lunr(function () {
      this.ref("k");
      this.field("t", { boost: 3 });
      this.field("b");
      this.metadataWhitelist = [];
      for (const d of docs) this.add(d);
    });
  }

  function hits(word) {
    const w = String(word || "").toLowerCase();
    if (!idx || !w) return new Set();
    let s = cache.get(w);
    if (s) return s;
    s = new Set();
    try {
      const tokens = lunr.tokenizer(w).map(String);
      const res = idx.query((q) => {
        for (const t of tokens) {
          q.term(t, { wildcard: lunr.Query.wildcard.TRAILING, usePipeline: false }); // prefix: "med" finds "meditation"
          q.term(t, { usePipeline: true }); // stem: "running" finds "run"
          if (t.length >= 6) q.term(t, { editDistance: 1, usePipeline: false }); // one typo, long words only
        }
      });
      for (const r of res) s.add(r.ref);
    } catch (e) {
      /* a bad query gives no extra matches; the substring test still applies */
    }
    cache.set(w, s);
    return s;
  }

  return { build, hits };
}

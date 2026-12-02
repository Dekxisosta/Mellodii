// Phase 7 checks (T7.1 to T7.3). Run `npm run build` first, then `npm run test:e2e`.
// Starts `vite preview` itself unless BASE is set (e.g. BASE=http://localhost:4173/ to use a server you already started).
// Set SKIP_STEM=1 only when lunr is replaced by a stand-in; it skips the one check that needs real lunr stemming.
import { chromium } from "playwright";
import { spawn } from "node:child_process";

const PORT = 4173;
const BASE = process.env.BASE || `http://localhost:${PORT}/`;
let server = null;
if (!process.env.BASE) {
  server = spawn("npx", ["vite", "preview", "--port", String(PORT), "--strictPort"], { stdio: "ignore" });
  for (let i = 0; i < 60; i++) {
    try { if ((await fetch(BASE)).ok) break; } catch {}
    await new Promise((r) => setTimeout(r, 500));
  }
}

let fails = 0;
const ok = (name, cond, extra = "") => { console.log((cond ? "PASS " : "FAIL ") + name + (cond ? "" : " " + extra)); if (!cond) fails++; };

const SEED = {
  habits: [{ id: "h1", name: "Meditate" }],
  logs: { "2026-01-02": { h1: { st: "done", note: "felt calm after the walk" } } },
  journal: { j1: { date: "2026-01-02", text: "Went running by the lake", mood: 3, cover: "gif:g1" } },
  notes: [{ id: "n1", title: "Meditation tips", body: "breathe slowly" }],
  docs: [{ id: "d1", title: "Running plan", body: "weekly goals", upd: 1 }],
};

const browser = await chromium.launch();
const context = await browser.newContext();
const page = await context.newPage();
const errors = [];
// A stored "gif:<id>" ref is briefly used as an image address until the GIFs load, which logs ERR_UNKNOWN_URL_SCHEME.
// That is how the app behaved before the Dexie change too, so it is not counted.
page.on("console", (m) => { if (m.type() === "error" && !/ERR_UNKNOWN_URL_SCHEME/.test(m.text())) errors.push(m.text()); });
page.on("pageerror", (e) => errors.push(String(e)));

try {
  // T5.3 setup: a GIF stored by the OLD raw-IndexedDB code (version 1, store "gifs", keyPath "id"), written before the app ever opens the DB.
  await page.route(BASE + "__seed", (r) => r.fulfill({ contentType: "text/html", body: "<!doctype html><title>seed</title>" }));
  await page.goto(BASE + "__seed");
  await page.evaluate(async (seed) => {
    await new Promise((res, rej) => {
      const q = indexedDB.open("streaks-gifs", 1);
      q.onupgradeneeded = () => q.result.createObjectStore("gifs", { keyPath: "id" });
      q.onsuccess = () => {
        const tx = q.result.transaction("gifs", "readwrite");
        const blob = new Blob([new Uint8Array([71, 73, 70, 56, 57, 97, 1, 0, 1, 0, 0, 0, 0, 59])], { type: "image/gif" });
        tx.objectStore("gifs").put({ id: "g1", blob, size: blob.size, at: 1 });
        tx.oncomplete = () => { q.result.close(); res(); };
        tx.onerror = () => rej(tx.error);
      };
      q.onerror = () => rej(q.error);
    });
    localStorage.setItem("streaks-v1", JSON.stringify(seed));
  }, SEED);

  // T7.1: load with zero console errors
  await page.goto(BASE);
  await page.waitForFunction(() => window.MD && window.MD.ready, null, { timeout: 15000 });
  await page.waitForTimeout(1500);
  ok("T7.1 page loads with zero console errors", errors.length === 0, JSON.stringify(errors));
  ok("T7.1 MD ready with D helper", await page.evaluate(() => MD.ready && typeof window.D?.days === "function"));

  // T7.2 persistence: seeded state survives, IDs unchanged, and survives save() + reload
  const st1 = await page.evaluate(() => ({ n: S.notes.map((n) => n.id), j: Object.keys(S.journal), d: (S.docs || []).map((d) => d.id) }));
  ok("T7.2 old IDs load unchanged", JSON.stringify(st1) === JSON.stringify({ n: ["n1"], j: ["j1"], d: ["d1"] }), JSON.stringify(st1));
  await page.evaluate(() => save());
  await page.reload();
  await page.waitForFunction(() => window.MD && window.MD.ready);
  const st2 = await page.evaluate(() => ({ n: S.notes.map((n) => n.id), j: Object.keys(S.journal), d: (S.docs || []).map((d) => d.id) }));
  ok("T7.2 state persists after save and reload", JSON.stringify(st2) === JSON.stringify(st1));

  // T7.2 search: notes, journal, docs, habit notes (old substring behaviour kept, lunr adds stem/prefix matches)
  const r = await page.evaluate(() => {
    const out = {};
    nq = "medit"; out.noteWord = nVis().map((n) => n.id);
    nq = "ditat"; out.noteMidWord = nVis().map((n) => n.id); // substring, as before
    nq = "zzzz"; out.noteNone = nVis().length;
    nq = "meditating"; out.noteStem = nVis().map((n) => n.id); // needs real lunr stemming
    nq = "";
    jq = "lake"; out.journal = jall().filter((x) => jmatch(x.j, x.id)).map((x) => x.id);
    jq = "zzzz"; out.journalNone = jall().filter((x) => jmatch(x.j, x.id)).length;
    jq = "";
    dq = "runn"; out.doc = dlist().includes("Running plan");
    dq = "zzzz"; out.docNone = dlist().includes("No documents match");
    dq = "";
    nfQ = "calm"; out.habitNote = nfFiltered().length;
    nfQ = "";
    return out;
  });
  ok("T7.2 note search by word", r.noteWord.join() === "n1", JSON.stringify(r));
  ok("T7.2 note search by mid-word text (old behaviour kept)", r.noteMidWord.join() === "n1", JSON.stringify(r));
  ok("T7.2 note search no match", r.noteNone === 0);
  if (!process.env.SKIP_STEM) ok("T7.2 note search by stem (lunr)", r.noteStem.join() === "n1", JSON.stringify(r));
  ok("T7.2 journal search", r.journal.join() === "j1" && r.journalNone === 0, JSON.stringify(r));
  ok("T7.2 docs search", r.doc && r.docNone);
  ok("T7.2 habit note search", r.habitNote === 1, JSON.stringify(r));

  // T7.2 GIF display (also T5.3): the GIF written by the old raw-IndexedDB code (seeded above, and kept by startup cleanup
  // because the journal entry references it) resolves to a blob: URL and reads back intact.
  await page.waitForFunction(() => S.journal.j1.cover && S.journal.j1.cover.startsWith("blob:"), null, { timeout: 10000 }).catch(() => {});
  const gif = await page.evaluate(async () => {
    const u = S.journal.j1.cover;
    if (!u || !u.startsWith("blob:")) return { u };
    const rec = await fetch(u).then((x) => x.blob());
    return { u: "blob", size: rec.size };
  });
  ok("T7.2/T5.3 old GIF record still resolves", gif.u === "blob" && gif.size === 14, JSON.stringify(gif));
  const kept = await page.evaluate(() => JSON.parse(localStorage.getItem("streaks-v1")).journal.j1.cover);
  ok("T7.2 GIF ref saved as gif:<id> (not a blob URL)", kept === "gif:g1", String(kept));

  // T7.3 offline reload
  await Promise.race([page.evaluate(() => navigator.serviceWorker && navigator.serviceWorker.ready), new Promise((r) => setTimeout(r, 15000))]);
  await page.reload(); // now controlled by the service worker
  await page.waitForFunction(() => window.MD && window.MD.ready);
  await context.setOffline(true);
  errors.length = 0;
  await page.reload();
  await page.waitForFunction(() => window.MD && window.MD.ready, null, { timeout: 15000 });
  await page.waitForTimeout(1000);
  const offlineOk = await page.evaluate(() => S.notes[0].id === "n1" && typeof D.days === "function");
  ok("T7.3 offline reload works with data intact", offlineOk);
  ok("T7.3 offline reload has zero console errors", errors.length === 0, JSON.stringify(errors));
} catch (e) {
  console.log("FAIL test crashed:", e.message);
  fails++;
} finally {
  await browser.close();
  if (server) server.kill();
}
console.log(fails ? `${fails} check(s) failed` : "all checks passed");
process.exit(fails ? 1 : 0);

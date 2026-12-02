// Module bridge. index.html is made of classic inline scripts, which cannot `import`,
// so the bundled libraries are exposed on one global: window.MD.
//
// Timing: module scripts are deferred. They run after the document is parsed and before
// DOMContentLoaded. Code that runs while the page is still parsing (state load, migrate)
// must not rely on MD and needs a fallback. Check MD.ready, or use MD.whenReady(fn).
// The small inline stub in <head> creates MD (ready:false) so those checks never throw.
import { nanoid, customAlphabet } from "nanoid";
import * as z from "zod/mini"; // zod/mini keeps the bundle small; the full "zod" is not needed
import Dexie from "dexie";
import lunr from "lunr";
import { backupOk } from "./schemas.js";
import { createSearch } from "./search.js";
// date-fns is not exposed here: it joins in Phase 4 (T4.1) with named imports only.

const MD = (window.MD = window.MD || { ready: false });
// Same shape as the old uid(): lowercase base36, no prefix. 10 chars (the old one gave about 7).
// Stored IDs are never rewritten; new IDs are just longer and collision-safe.
const uid = customAlphabet("0123456789abcdefghijklmnopqrstuvwxyz", 10);
Object.assign(MD, { nanoid, customAlphabet, z, Dexie, lunr, uid, backupOk, search: createSearch(lunr) });
// Device pairing libraries are fetched on demand so they never slow the first load.
MD.pairLibs = () => import("./pair-libs.js");
// Google Drive backup: the OAuth client ID is set at build time (see GOOGLE-DRIVE-SETUP.md). Empty = the feature stays hidden.
MD.gClient = import.meta.env.VITE_GDRIVE_CLIENT_ID || "";
MD.ready = true;
document.dispatchEvent(new Event("md-ready"));

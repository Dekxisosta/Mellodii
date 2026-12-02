// Backup/import gate (T3.1, T3.3). A yes/no check only: it never changes the data it is given.
// It checks just the structure that would crash migrate() or render() if it were wrong:
//   habits must be a list of objects; logs, journal, stickers and tasks must have the right shape.
// Everything else is allowed (extra keys such as themes/appearance/ui, old formats, missing fields),
// because migrate() already fills in defaults. Missing or null logs/journal/stickers/tasks are fine:
// applyBackup()/migrate() default them.
import * as z from "zod/mini";

const obj = z.looseObject({});

const Backup = z.looseObject({
  habits: z.array(obj),
  // logs[date][habitId] = entry. Entries may be objects or legacy values such as 1, so any value is allowed.
  logs: z.nullish(z.record(z.string(), z.record(z.string(), z.any()))),
  journal: z.nullish(z.record(z.string(), obj)),
  // Old backups stored stickers as bare data-URL strings; migrate() converts them.
  stickers: z.nullish(z.array(z.union([z.string(), obj]))),
  tasks: z.nullish(z.array(obj)),
});

export const backupOk = (d) => z.safeParse(Backup, d).success;

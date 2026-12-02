// Date helper D (T4.1). Built into public/dates.js (classic script, no import needed) by `npm run dates`,
// which runs before `dev` and `build`. It is a separate script, not part of src/main.js, because
// main.js is a deferred module and date math runs while index.html is still being parsed.
// Only the three date-fns functions below are imported, so only they end up in the bundle.
//
//   D.days(a, b)      whole calendar days from b to a (a later than b gives a positive number)
//   D.weekStart(d, o) start of d's week at 00:00; o is the first weekday, 0 = Sunday, 1 = Monday
//   D.dim(y, m)       number of days in month m (0-11) of year y; m may be out of range, like Date()
//
// Use D.days only where both sides are local-midnight Dates (pd(...), new Date(y, m, d), addD of those):
// it counts calendar days, which matches the old Math.round((a - b) / 864e5) for such inputs.
import { differenceInCalendarDays, startOfWeek, getDaysInMonth } from "date-fns";

window.D = {
  days: (a, b) => differenceInCalendarDays(a, b),
  weekStart: (d, o) => startOfWeek(d, { weekStartsOn: o }),
  dim: (y, m) => getDaysInMonth(new Date(y, m, 1)),
};

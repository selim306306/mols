/* Pure helpers for reservations (no network). Shared by the site and by the tests. */
(function (root) {
  'use strict';
  function clean(s) { return String(s == null ? '' : s).replace(/[\/\\]/g, '-').replace(/\s+/g, ' ').trim(); }
  function studentName(s) { return clean(s).slice(0, 40); }
  function studentClass(s) { return clean(s).slice(0, 30); }
  // Must equal the rule: name.trim().lower() + '|' + klass.trim().lower()
  function studentKey(name, klass) { return studentName(name).toLowerCase() + '|' + studentClass(klass).toLowerCase(); }
  function bookId(title) { return clean(title).toLowerCase().slice(0, 80); }
  // end of the Nth working day after `from`. weekend = JS getDay() numbers (Fri=5, Sat=6)
  function holdExpiry(from, workingDays, weekend) {
    var we = weekend || [5, 6];
    var d = new Date(from.getTime()), n = Math.max(1, workingDays | 0);
    while (n > 0) { d.setDate(d.getDate() + 1); if (we.indexOf(d.getDay()) === -1) n--; }
    d.setHours(23, 59, 59, 0);
    return d;
  }
  // calendar days the server must allow for N working days, with a margin for holidays
  function maxHoldDaysFor(workingDays) { return Math.min(30, Math.ceil(Math.max(1, workingDays) * 7 / 5) + 3); }
  function isExpired(item, now) { var t = item && item.expiresAt; var ms = t && t.toMillis ? t.toMillis() : +t; return ms < (now || Date.now()); }
  var api = { clean: clean, studentName: studentName, studentClass: studentClass, studentKey: studentKey, bookId: bookId, holdExpiry: holdExpiry, maxHoldDaysFor: maxHoldDaysFor, isExpired: isExpired };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.ReserveLogic = api;
})(typeof window !== 'undefined' ? window : globalThis);

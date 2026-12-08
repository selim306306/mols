/* Reservations + admin on Firebase (Firestore + Auth). Loaded as an ES module.
   No secret lives here: the web config in site/school.config.js is public by design;
   protection is the Firestore rules (firebase/firestore.rules). Off when the config is empty. */
const C = window.SCHOOL_CONFIG || {};
const FB = C.firebase || {};
const L = window.ReserveLogic;
const enabled = !!(FB.apiKey && FB.projectId && FB.appId);
const EMU = FB.emulator || null;   // only used by the local test run; never set in production
const sid = C.id;

const api = { enabled, ready: Promise.resolve(false) };
window.PortalFB = api;

if (enabled) {
  api.ready = (async () => {
    // SDK is vendored locally (assets/vendor/firebase-sdk.js, Firebase 12.19.0, firestore/lite): no CDN request
    const { initializeApp, A, F } = await import('./vendor/firebase-sdk.js?v=1');
    const app = initializeApp(FB);
    const auth = A.getAuth(app);
    const db = F.getFirestore(app);
    if (EMU) { A.connectAuthEmulator(auth, 'http://' + EMU.host + ':' + EMU.auth, { disableWarnings: true }); F.connectFirestoreEmulator(db, EMU.host, EMU.firestore); }
    const col = () => F.collection(db, 'schools', sid, 'holds');
    const hold = (key) => F.doc(db, 'schools', sid, 'holds', key);
    const settingsRef = () => F.doc(db, 'schools', sid, 'settings', 'public');

    let settingsCache = null;
    async function settings() {
      if (settingsCache) return settingsCache;
      let s = { holdWorkingDays: Number(C.holdWorkingDays) || 3 };
      try { const d = await F.getDoc(settingsRef()); if (d.exists()) s = Object.assign(s, d.data()); } catch (e) { /* default */ }
      return (settingsCache = s);
    }
    async function signInAnon() {
      if (auth.currentUser) return auth.currentUser;
      return (await A.signInAnonymously(auth)).user;
    }
    const consentLog = (key) => ({ action: 'consent-reserve', target: key, by: 'guardian', consent: true, at: F.serverTimestamp() });
    const denied = (e) => e && (e.code === 'permission-denied' || /PERMISSION_DENIED/.test(String(e.message)));

    /* ---------- visitor side ---------- */
    api.reserve = async function (name, klass, title, consent) {
      try {
        if (consent !== true) return { ok: false, code: 'consent' };
        const user = await signInAnon();
        const st = await settings();
        const n = L.studentName(name), k = L.studentClass(klass);
        if (n.length < 2) return { ok: false, code: 'name' };
        if (!k) return { ok: false, code: 'class' };
        const id = L.bookId(title);
        if (!id) return { ok: false, code: 'book' };
        const key = L.studentKey(n, k);
        const ref = hold(key);
        const item = { bookId: id, title: String(title).trim().slice(0, 150), status: 'pending',
          expiresAt: F.Timestamp.fromDate(L.holdExpiry(new Date(), st.holdWorkingDays)) };
        let snap = null;
        try { snap = await F.getDoc(ref); } catch (e) { if (!denied(e)) throw e; }
        if (snap && snap.exists()) {
          let items = snap.data().items || [];
          const live = items.filter((x) => !L.isExpired(x));
          if (live.length !== items.length) {
            if (live.length) await F.updateDoc(ref, { items: live, consent: true, consentAt: snap.data().consentAt, updatedAt: F.serverTimestamp() });
            else { await F.deleteDoc(ref); return api.reserve(name, klass, title, consent); }
            items = live;
          }
          if (items.some((x) => x.bookId === id)) return { ok: false, code: 'duplicate' };
          if (items.length >= 2) return { ok: false, code: 'max' };
          const b = F.writeBatch(db);
          b.update(ref, { items: [...items, item], consent: true, consentAt: F.serverTimestamp(), updatedAt: F.serverTimestamp() });
          b.set(F.doc(F.collection(db, 'schools', sid, 'auditLog')), consentLog(key));
          await b.commit();
        } else {
          try {
            const b = F.writeBatch(db);
            b.set(ref, { uid: user.uid, name: n, klass: k, items: [item], consent: true, consentAt: F.serverTimestamp(), updatedAt: F.serverTimestamp() });
            b.set(F.doc(F.collection(db, 'schools', sid, 'auditLog')), consentLog(key));
            await b.commit();
          } catch (e) {
            if (denied(e)) return { ok: false, code: 'other_device' };
            throw e;
          }
        }
        return { ok: true, expiresAt: item.expiresAt.toDate(), days: st.holdWorkingDays };
      } catch (e) {
        const m = String(e && (e.code || e.message) || e);
        if (/network|unavailable|offline|fetch|failed to get|timeout/i.test(m)) return { ok: false, code: 'network', message: m };
        return { ok: false, code: 'error', message: m };
      }
    };

    /* ---------- owner side ---------- */
    const adminEmail = () => auth.currentUser && !auth.currentUser.isAnonymous ? auth.currentUser.email : '';
    api.admin = {
      onAuth: (cb) => A.onAuthStateChanged(auth, (u) => cb(u && !u.isAnonymous ? { email: u.email, uid: u.uid } : null)),
      token: () => (auth.currentUser ? auth.currentUser.getIdToken() : Promise.resolve('')),
      signIn: () => A.signInWithPopup(auth, new A.GoogleAuthProvider()),
      signOut: () => A.signOut(auth),
      async list() {
        const s = await F.getDocs(col());
        return s.docs.map((d) => Object.assign({ key: d.id }, d.data()));
      },
      async log(action, target) {
        await F.addDoc(F.collection(db, 'schools', sid, 'auditLog'), { action, target, by: adminEmail(), at: F.serverTimestamp() });
      },
      async setStatus(key, bookId, status) {
        const ref = hold(key); const d = await F.getDoc(ref); if (!d.exists()) return;
        const items = d.data().items.map((x) => x.bookId === bookId ? Object.assign({}, x, { status }) : x);
        await F.updateDoc(ref, { items, updatedAt: F.serverTimestamp() });
        await api.admin.log('status:' + status, key + '#' + bookId);
      },
      async remove(key) { await F.deleteDoc(hold(key)); await api.admin.log('delete', key); },
      async removeItem(key, bookId) {
        const ref = hold(key); const d = await F.getDoc(ref); if (!d.exists()) return;
        const keep = d.data().items.filter((x) => x.bookId !== bookId);
        if (keep.length) await F.updateDoc(ref, { items: keep, updatedAt: F.serverTimestamp() }); else await F.deleteDoc(ref);
        await api.admin.log('remove-item', key + '#' + bookId);
      },
      async purgeDone() {
        const all = await api.admin.list(); let n = 0;
        for (const h of all) {
          const keep = h.items.filter((x) => x.status !== 'done');
          if (keep.length === h.items.length) continue;
          n += h.items.length - keep.length;
          if (keep.length) await F.updateDoc(hold(h.key), { items: keep, updatedAt: F.serverTimestamp() }); else await F.deleteDoc(hold(h.key));
        }
        if (n) await api.admin.log('purge-done', String(n));
        return n;
      },
      async purgeExpired() {
        const all = await api.admin.list(); let n = 0;
        for (const h of all) {
          const keep = h.items.filter((x) => x.status !== 'pending' || !L.isExpired(x));
          if (keep.length === h.items.length) continue;
          n += h.items.length - keep.length;
          if (keep.length) await F.updateDoc(hold(h.key), { items: keep, updatedAt: F.serverTimestamp() }); else await F.deleteDoc(hold(h.key));
        }
        if (n) await api.admin.log('purge-expired', String(n));
        return n;
      },
      getSettings: settings,
      async saveSettings(days) {
        const d = Math.max(1, Math.min(10, parseInt(days, 10) || 3));
        await F.setDoc(settingsRef(), { holdWorkingDays: d, maxHoldDays: L.maxHoldDaysFor(d), updatedAt: F.serverTimestamp() });
        settingsCache = null; await api.admin.log('settings', 'holdWorkingDays=' + d);
        return d;
      }
    };
    return true;
  })().catch((e) => { console.error('firebase init failed', e); return false; });
}
window.dispatchEvent(new Event('portalfb'));

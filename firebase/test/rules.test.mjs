// Run: firebase emulators:exec --only firestore --project demo-mols "node test/rules.test.mjs"
import { initializeTestEnvironment, assertSucceeds, assertFails } from '@firebase/rules-unit-testing';
import { doc, getDoc, getDocs, setDoc, updateDoc, deleteDoc, collection, query, where, serverTimestamp, Timestamp } from 'firebase/firestore';
import fs from 'node:fs';

const env = await initializeTestEnvironment({
  projectId: 'demo-mols',
  firestore: { rules: fs.readFileSync(new URL('../firestore.test.rules', import.meta.url), 'utf8'), host: '127.0.0.1', port: 8181 }
});
let pass = 0, fail = 0;
async function t(name, fn) {
  try { await fn(); pass++; console.log('PASS  ' + name); }
  catch (e) { fail++; console.log('FAIL  ' + name + '  -> ' + String(e.message).split('\n')[0]); }
}
const days = (n) => Timestamp.fromMillis(Date.now() + n * 86400000);
const item = (id, d = 3) => ({ bookId: id, title: 'كتاب ' + id, expiresAt: days(d), status: 'pending' });
const hold = (uid, name, klass, items) => ({ uid, name, klass, items, consent: true, consentAt: serverTimestamp(), updatedAt: serverTimestamp() });
const key = (n, k) => n.trim().toLowerCase() + '|' + k.trim().toLowerCase();
const P = (db, sid, key) => doc(db, 'schools', sid, 'holds', key);

const A = env.authenticatedContext('uidA', { firebase: { sign_in_provider: 'anonymous' } }).firestore();
const B = env.authenticatedContext('uidB', { firebase: { sign_in_provider: 'anonymous' } }).firestore();
const anon = env.unauthenticatedContext().firestore();
const adminM = env.authenticatedContext('adm1', { email: 'owner-mols@test.dev', email_verified: true, firebase: { sign_in_provider: 'google.com' } }).firestore();
const adminA = env.authenticatedContext('adm2', { email: 'owner-alamin@test.dev', email_verified: true, firebase: { sign_in_provider: 'google.com' } }).firestore();
const unverified = env.authenticatedContext('adm3', { email: 'owner-mols@test.dev', email_verified: false, firebase: { sign_in_provider: 'google.com' } }).firestore();
const fakeEmailAnon = env.authenticatedContext('adm4', { email: 'owner-mols@test.dev', email_verified: true, firebase: { sign_in_provider: 'anonymous' } }).firestore();
const stranger = env.authenticatedContext('adm5', { email: 'someone@gmail.com', email_verified: true, firebase: { sign_in_provider: 'google.com' } }).firestore();

const k1 = key('Ahmed Ali', '3/2'.replace('/', '-'));
console.log('--- reservations: create ---');
await t('student creates one hold (name + class only)', () => assertSucceeds(setDoc(P(A, 'mols', k1), hold('uidA', 'Ahmed Ali', '3-2', [item('b1')]))));
await t('hold with a phone field is rejected', () => assertFails(setDoc(P(B, 'mols', key('Sara', '4-1')), { ...hold('uidB', 'Sara', '4-1', [item('b1')]), phone: '0100' })));
await t('item with a phone field is rejected', () => assertFails(setDoc(P(B, 'mols', key('Sara', '4-1')), hold('uidB', 'Sara', '4-1', [{ ...item('b1'), phone: '010' }]))));
await t('doc id that is not name|class is rejected', () => assertFails(setDoc(P(B, 'mols', 'random-id'), hold('uidB', 'Sara', '4-1', [item('b1')]))));
await t('uid that is not the signed-in user is rejected', () => assertFails(setDoc(P(B, 'mols', key('Omar', '1-1')), hold('uidA', 'Omar', '1-1', [item('b1')]))));
await t('unsigned visitor cannot reserve', () => assertFails(setDoc(P(anon, 'mols', key('Omar', '1-1')), hold('x', 'Omar', '1-1', [item('b1')]))));
await t('expiry in the past is rejected', () => assertFails(setDoc(P(B, 'mols', key('Omar', '1-1')), hold('uidB', 'Omar', '1-1', [item('b1', -1)]))));
await t('expiry further than the allowed window (30 days) is rejected', () => assertFails(setDoc(P(B, 'mols', key('Omar', '1-1')), hold('uidB', 'Omar', '1-1', [item('b1', 30)]))));
await t('hold created with 2 items at once is rejected', () => assertFails(setDoc(P(B, 'mols', key('Omar', '1-1')), hold('uidB', 'Omar', '1-1', [item('b1'), item('b2')]))));

console.log('--- duplicate and max two books ---');
await t('same student, same book again is rejected', () => assertFails(updateDoc(P(A, 'mols', k1), { items: [item('b1'), item('b1')], consent: true, consentAt: serverTimestamp(), updatedAt: serverTimestamp() })));
await env.clearFirestore();
await assertSucceeds(setDoc(P(A, 'mols', k1), hold('uidA', 'Ahmed Ali', '3-2', [item('b1')])));
const snap = await getDoc(P(A, 'mols', k1));
const old = snap.data().items;
await t('second different book is accepted (old item untouched)', () => assertSucceeds(updateDoc(P(A, 'mols', k1), { items: [...old, item('b2')], consent: true, consentAt: serverTimestamp(), updatedAt: serverTimestamp() })));
const old2 = (await getDoc(P(A, 'mols', k1))).data().items;
await t('third book is rejected (max 2)', () => assertFails(updateDoc(P(A, 'mols', k1), { items: [...old2, item('b3')], consent: true, consentAt: serverTimestamp(), updatedAt: serverTimestamp() })));
await t('duplicate book as second item is rejected', async () => {
  await env.clearFirestore();
  await setDoc(P(A, 'mols', k1), hold('uidA', 'Ahmed Ali', '3-2', [item('b1')]));
  const o = (await getDoc(P(A, 'mols', k1))).data().items;
  await assertFails(updateDoc(P(A, 'mols', k1), { items: [...o, item('b1')], consent: true, consentAt: serverTimestamp(), updatedAt: serverTimestamp() }));
});
await t('changing an existing item (extend expiry) is rejected', async () => {
  const o = (await getDoc(P(A, 'mols', k1))).data().items;
  await assertFails(updateDoc(P(A, 'mols', k1), { items: [{ ...o[0], expiresAt: days(5) }, item('b2')], consent: true, consentAt: serverTimestamp(), updatedAt: serverTimestamp() }));
});
await t('another device (other uid) cannot add to or overwrite this student\'s hold', async () => {
  await assertFails(setDoc(P(B, 'mols', k1), hold('uidB', 'Ahmed Ali', '3-2', [item('b9')])));
  await assertFails(updateDoc(P(B, 'mols', k1), { items: [item('b9')], consent: true, consentAt: serverTimestamp(), updatedAt: serverTimestamp() }));
});
await t('student can cancel one of two items', async () => {
  let o = (await getDoc(P(A, 'mols', k1))).data().items;
  await assertSucceeds(updateDoc(P(A, 'mols', k1), { items: [...o, item('b2')], consent: true, consentAt: serverTimestamp(), updatedAt: serverTimestamp() }));
  o = (await getDoc(P(A, 'mols', k1))).data().items;
  if (o.length !== 2) throw new Error('expected 2 items');
  const oc = (await getDoc(P(A, 'mols', k1))).data().consentAt;
  await assertSucceeds(updateDoc(P(A, 'mols', k1), { items: [o[0]], consent: true, consentAt: oc, updatedAt: serverTimestamp() }));
});
await t('student can cancel the whole hold (delete own)', () => assertSucceeds(deleteDoc(P(A, 'mols', k1))));

console.log('--- privacy: write without reading others ---');
await env.clearFirestore();
await setDoc(P(A, 'mols', k1), hold('uidA', 'Ahmed Ali', '3-2', [item('b1')]));
await t('student A reads own hold', () => assertSucceeds(getDoc(P(A, 'mols', k1))));
await t('student B cannot read A\'s hold', () => assertFails(getDoc(P(B, 'mols', k1))));
await t('visitor cannot read any hold', () => assertFails(getDoc(P(anon, 'mols', k1))));
await t('student B cannot list all holds', () => assertFails(getDocs(collection(B, 'schools', 'mols', 'holds'))));
await t('student B cannot delete A\'s hold', () => assertFails(deleteDoc(P(B, 'mols', k1))));
await t('student A can list only own holds (filtered query)', () => assertSucceeds(getDocs(query(collection(A, 'schools', 'mols', 'holds'), where('uid', '==', 'uidA')))));

console.log('--- admin: only the library owner reads everything ---');
await t('owner (verified Google) lists all Makkah holds', () => assertSucceeds(getDocs(collection(adminM, 'schools', 'mols', 'holds'))));
await t('owner confirms a hold', () => assertSucceeds(updateDoc(P(adminM, 'mols', k1), { items: [{ bookId: 'b1', title: 'كتاب b1', expiresAt: days(3), status: 'confirmed' }], updatedAt: serverTimestamp() })));
await t('Google account with unverified email is rejected', () => assertFails(getDocs(collection(unverified, 'schools', 'mols', 'holds'))));
await t('anonymous user carrying the owner email is rejected', () => assertFails(getDocs(collection(fakeEmailAnon, 'schools', 'mols', 'holds'))));
await t('another Google account is rejected', () => assertFails(getDocs(collection(stranger, 'schools', 'mols', 'holds'))));
await t('signed-out visitor cannot list holds', () => assertFails(getDocs(collection(anon, 'schools', 'mols', 'holds'))));

console.log('--- two schools are separate ---');
await setDoc(P(A, 'alamin', key('Mona', '2-2')), hold('uidA', 'Mona', '2-2', [item('b1')]));
await t('Makkah admin cannot read Al-Amin holds', () => assertFails(getDocs(collection(adminM, 'schools', 'alamin', 'holds'))));
await t('Makkah admin cannot read one Al-Amin hold', () => assertFails(getDoc(P(adminM, 'alamin', key('Mona', '2-2')))));
await t('Al-Amin admin cannot read Makkah holds', () => assertFails(getDocs(collection(adminA, 'schools', 'mols', 'holds'))));
await t('Al-Amin admin reads Al-Amin holds', () => assertSucceeds(getDocs(collection(adminA, 'schools', 'alamin', 'holds'))));
await t('Makkah admin cannot write Al-Amin settings', () => assertFails(setDoc(doc(adminM, 'schools', 'alamin', 'settings', 'public'), { holdWorkingDays: 3, maxHoldDays: 6, updatedAt: serverTimestamp() })));
await t('unknown school id is denied for everyone', () => assertFails(getDocs(collection(adminM, 'schools', 'other', 'holds'))));

console.log('--- settings and honor board ---');
const S = (db, sid) => doc(db, 'schools', sid, 'settings', 'public');
await t('anyone can read settings', () => assertSucceeds(getDoc(S(anon, 'mols'))));
await t('visitor cannot write settings', () => assertFails(setDoc(S(A, 'mols'), { holdWorkingDays: 3, maxHoldDays: 6, updatedAt: serverTimestamp() })));
await t('owner sets auto-cancel to 3 working days', () => assertSucceeds(setDoc(S(adminM, 'mols'), { holdWorkingDays: 3, maxHoldDays: 6, updatedAt: serverTimestamp() })));
await t('owner cannot set 0 days', () => assertFails(setDoc(S(adminM, 'mols'), { holdWorkingDays: 0, maxHoldDays: 6, updatedAt: serverTimestamp() })));
await t('after the owner sets maxHoldDays=4, a 5-day hold is rejected', async () => {
  await setDoc(S(adminM, 'mols'), { holdWorkingDays: 2, maxHoldDays: 4, updatedAt: serverTimestamp() });
  await assertFails(setDoc(P(B, 'mols', key('Omar', '1-1')), hold('uidB', 'Omar', '1-1', [item('b1', 5)])));
  await assertSucceeds(setDoc(P(B, 'mols', key('Omar', '1-1')), hold('uidB', 'Omar', '1-1', [item('b1', 3)])));
});
const H = (db) => doc(db, 'schools', 'mols', 'honor', 'current');
await t('honor board is public to read', () => assertSucceeds(getDoc(H(anon))));
await t('visitor cannot write honor board', () => assertFails(setDoc(H(A), { code: 'A-17', week: '1', achievement: 'x', updatedAt: serverTimestamp() })));
await t('owner writes honor board with name and class', () => assertSucceeds(setDoc(H(adminM), { student: 'Ahmed', klass: '3/2', week: '1', achievement: 'قرأ 5 كتب', updatedAt: serverTimestamp() })));
await t('honor board with a phone or photo field is rejected', async () => {
  await assertFails(setDoc(H(adminM), { student: 'Ahmed', week: '1', achievement: 'x', phone: '010', updatedAt: serverTimestamp() }));
  await assertFails(setDoc(H(adminM), { student: 'Ahmed', week: '1', achievement: 'x', photo: 'u', updatedAt: serverTimestamp() }));
});
const L = (db) => doc(collection(db, 'schools', 'mols', 'auditLog'));
await t('owner appends to the audit log; nobody can edit or delete it; only the owner reads it', async () => {
  const r = L(adminM); await assertSucceeds(setDoc(r, { action: 'confirm', target: k1, by: 'owner', at: serverTimestamp() }));
  await assertFails(updateDoc(r, { action: 'x' })); await assertFails(deleteDoc(r)); await assertSucceeds(getDoc(r));
  await assertFails(getDoc(doc(stranger, 'schools', 'mols', 'auditLog', r.id))); await assertFails(getDoc(doc(A, 'schools', 'mols', 'auditLog', r.id)));
});
console.log('--- parent consent (law 151/2020) ---');
await t('reservation without consent is rejected', () => assertFails(setDoc(P(B, 'mols', key('Noor', '2-1')), { uid: 'uidB', name: 'Noor', klass: '2-1', items: [item('b1')], updatedAt: serverTimestamp() })));
await t('reservation with consent=false is rejected', () => assertFails(setDoc(P(B, 'mols', key('Noor', '2-1')), { ...hold('uidB', 'Noor', '2-1', [item('b1')]), consent: false })));
await t('consent timestamp must be the server time (no back-dating)', () => assertFails(setDoc(P(B, 'mols', key('Noor', '2-1')), { ...hold('uidB', 'Noor', '2-1', [item('b1')]), consentAt: Timestamp.fromMillis(1000) })));
await t('reservation with consent + server timestamp is accepted', () => assertSucceeds(setDoc(P(B, 'mols', key('Noor', '2-1')), hold('uidB', 'Noor', '2-1', [item('b1')]))));
await t('adding a second book needs a fresh consent timestamp', async () => {
  const o = (await getDoc(P(B, 'mols', key('Noor', '2-1')))).data();
  await assertFails(updateDoc(P(B, 'mols', key('Noor', '2-1')), { items: [...o.items, item('b2')], consent: true, consentAt: o.consentAt, updatedAt: serverTimestamp() }));
});
const AL = (db) => doc(collection(db, 'schools', 'mols', 'auditLog'));
await t('guardian consent entry from the visitor device is accepted (fixed shape)', () => assertSucceeds(setDoc(AL(B), { action: 'consent-reserve', target: key('Noor', '2-1'), by: 'guardian', consent: true, at: serverTimestamp() })));
await t('visitor cannot write any other audit action or claim to be the owner', async () => {
  await assertFails(setDoc(AL(B), { action: 'confirm', target: 'x', by: 'guardian', consent: true, at: serverTimestamp() }));
  await assertFails(setDoc(AL(B), { action: 'consent-reserve', target: 'x', by: 'owner', consent: true, at: serverTimestamp() }));
  await assertFails(setDoc(AL(B), { action: 'consent-reserve', target: 'x', by: 'guardian', consent: false, at: serverTimestamp() }));
});
await t('visitor cannot read or change the audit log', async () => {
  const r = AL(B); await assertSucceeds(setDoc(r, { action: 'consent-reserve', target: 'y', by: 'guardian', consent: true, at: serverTimestamp() }));
  await assertFails(getDoc(r)); await assertFails(updateDoc(r, { target: 'z' })); await assertFails(deleteDoc(r));
});
await t('unsigned visitor cannot write the audit log', () => assertFails(setDoc(AL(anon), { action: 'consent-reserve', target: 'y', by: 'guardian', consent: true, at: serverTimestamp() })));
await t('anything outside the known paths is denied', () => assertFails(setDoc(doc(adminM, 'misc', 'x'), { a: 1 })));

await env.cleanup();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);

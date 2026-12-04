# Firebase setup for one school (owner steps, about 15 minutes, free Spark plan, no card)

Do it once per school (Makkah and Al-Amin each get their own project, so data can never mix).

1. Go to https://console.firebase.google.com with the owner's Google account. Add project (name e.g. mols-makkah). Turn Google Analytics off.
2. Build > Firestore Database > Create database > production mode > any region near Egypt (e.g. eur3 or europe-west). Stay on the free plan.
3. Build > Authentication > Get started > Sign-in method: enable **Anonymous** and **Google**. Settings > Authorized domains: add `selim306306.github.io`.
4. Project settings > General > Your apps > Web (</>) > register app. Copy the 4 values: apiKey, authDomain, projectId, appId. (This web config is public by design. It is not a secret. Security comes from the rules.)
5. Rules: Firestore > Rules. Paste the output of
   `OWNER_EMAIL_MOLS=owner@gmail.com OWNER_EMAIL_ALAMIN=owner@gmail.com ./scripts/make-rules.sh`
   (or paste firestore.rules and replace the two __OWNER_EMAIL_*__ words with the owner's Gmail by hand) and Publish. Only that Google account becomes admin. There is no second admin.
6. Put the 4 values into `site/school.config.js` under `firebase: { ... }` (Al-Amin: `sites/alamin/site/school.config.js`). Publish through the normal review step.
7. Open `/admin.html`, press "الدخول بحساب Google" with the owner account, and save the auto-cancel period (3 working days) once. That creates the settings document.
8. Test: reserve a book from a phone, see it in the admin Reservations panel.

## Tests (no account needed)
    export JAVA_HOME=<jdk21> ; cd firebase
    npx firebase emulators:exec --only firestore --project demo-mols "node test/rules.test.mjs"            # 46 rule tests
    node test/logic.test.mjs                                                                                  # 6 logic tests
    npx firebase emulators:exec --only firestore,auth --project demo-mols "node test/e2e.mjs"               # real form in Chrome vs emulator
Logs of the last run: test/rules-test.log, test/logic-test.log, test/e2e-test.log.

## Known limits
- A student is identified by name + class. Different spellings of the same name count as different students.
- A hold made on one device cannot be changed from another (same name+class blocked, tell the librarian). Expired holds are cleaned by the next visitor or by the admin button.
- The server does not know the catalog (it stays static JSON), so it cannot check that a book exists.
- Auto-cancel: the date is computed in the visitor's browser and the rules cap it (maxHoldDays, set from the working-day setting). No server timer exists on the free plan, so expired holds are removed when the admin opens the panel ("إلغاء المنتهية الآن") or when the same student reserves again.
- Spam/rate limiting would need Firebase App Check (free, extra setup). Not included.
- The honor board stays in data/portal-data.json (student name and class, no phone, no photo: owner decision). The honor/current document in the rules is reserved for later.

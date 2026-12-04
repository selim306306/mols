# One code base, many school sites

- Shared code lives in this repo's root: `index.html`, `admin.html`, `assets/`, `games/`.
- Everything that belongs to one school is in two places only:
  - `site/` (this site) or `sites/<id>/site/` (other sites): `school.config.js` (name, administration, governorate, principal, deputies, library days, librarian, WhatsApp/support number, GitHub repo, storage prefix, worker site id) plus the logo, librarian photo and icons.
  - `data/` (catalog, honor board, contest settings), per site, edited from the admin page.
- No school name, administration or number is written in a page or script. Pages carry `data-cfg*` attributes and `assets/site-config.js` fills them from `school.config.js`.
- Build another school from the same code: `./build-site.sh <site-id> <out-dir>`. Shared files are copied, `sites/<id>/site/` becomes `<out-dir>/site/`, and `data/` is seeded once, never overwritten.
- A shared change is made once here, then `build-site.sh` is run for each site.
- Add a school: copy `sites/alamin/` to `sites/<new-id>/`, edit its `school.config.js`, replace the logo/icons, then build.

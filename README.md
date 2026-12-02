# PKPDJB Dental Fee Calculator

A free static web app for internal reference and calculation of dental charges. It has no backend, subscription, login or patient records. The app supports online use and caches its app files for offline use after the first successful HTTPS load.

## Publish free with GitHub Pages
1. Create a GitHub repository according to your organisation’s internal-use and information-security policy.
2. Upload all files in this folder to the repository root.
3. In Settings → Pages, choose Deploy from a branch, select `main` and `/ (root)`.
4. Open the published HTTPS URL once while online. On iPhone, use Share → Add to Home Screen.
5. Test offline mode by opening once online, enabling Airplane Mode, then reopening the app.

## Update fees
- Use Manage fee data → edit/import JSON → Validate → Download.
- The app loads `fees.js`, a JavaScript wrapper containing `window.FEE_DB`. To publish a JSON update, replace `fees.js` with `window.FEE_DB=` followed by the downloaded JSON and a semicolon.
- Increment the cache name in `sw.js` whenever publishing updated app files, so devices fetch the new version.
- Keep dated backups and record the official source, effective date, reviewer and approval before publishing.

## Scope and safeguards
- The database contains all 70 treatment items transcribed from the supplied Lampiran E (12 pages).
- It includes the dental entries from P.U. (A) 363, Third Schedule Part 9 (printed pages 245–248; PDF pages 246–249). P.U. (A) 363 applies to foreign persons only (paragraph 1(3)); paragraph 9 refers dental fees to Part 9 of the Third Schedule.
- For foreign patients, the app displays the P.U. (A) 363 amount and Lampiran E Pesakit Luar amount separately where mapped, and requires the operator to choose a source for each item. It does not determine legal precedence. Confirm the applicable tariff with the authorised KKM/PKPDJB authority.
- Some P.U. (A) 363 entries do not have a sufficiently clear one-to-one match with a Lampiran E item or use a different unit/scope. Those PUA amounts are left blank rather than guessed. A blank amount is not free.
- `RM0` is used only where Lampiran E explicitly states `Percuma`. A dash in Lampiran E is represented as unavailable (`null`), not free.
- The supplied P.U. (A) 363 is the 2014 Order. This app does not establish whether either source has since been amended, superseded or supplemented. Confirm current validity, local implementation and any circulars before using it for actual billing.
- Additional material, metal, supplier and external laboratory costs may be excluded from some listed fees; read each treatment note.
- Do not enter patient names, IC/passport numbers or other identifiable patient data. This is a reference calculator, not an official billing system.

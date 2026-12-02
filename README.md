# DentaFee — Admin-enabled review build

## Selected architecture
- Public users: no login; read-only calculator.
- Admin: one provisioned email/password account; no public sign-up.
- Admin can add/edit/delete treatment rows, edit all tariff fields, edit the foreign outpatient fee, and edit charging notes without coding.
- Changes are saved to Supabase and shared with all users when online.
- No audit/change history is stored.
- GitHub Pages continues to host the static website. Supabase provides authentication and shared database storage.

## Important security note
The browser uses only the Supabase project URL and anon/public key. Never paste a Supabase `service_role` key into `supabase-config.js` or any website file. Database Row Level Security (RLS) is required.

## Setup — one-time

### 1. Create a Supabase project
1. Go to https://supabase.com/ and sign in.
2. Create a new project for DentaFee.
3. Choose a strong database password and keep it private.
4. Wait until the project is ready.

### 2. Create the database and public-read/admin-write rules
1. Open the Supabase project.
2. Go to **SQL Editor** → **New query**.
3. Open `supabase-setup.sql` from this folder.
4. Copy all its contents into the SQL Editor and click **Run**.
5. This creates the configuration table, admin allow-list and RLS policies, and seeds the current fee data and charging notes. It does not create an admin login.

### 3. Create the one authorised admin account
1. In Supabase, go to **Authentication** → **Users**.
2. Click **Add user** / **Create new user**.
3. Enter the authorised admin email and a strong password. Confirm the user if the dashboard offers that option.
4. Copy the new user's **UID**.
5. Go to **SQL Editor** and run this statement, replacing the placeholder with that UID:

```sql
insert into public.admin_users (user_id)
values ('PASTE_AUTH_USER_UID_HERE');
```

6. In **Authentication** settings, disable public sign-ups / enable only invited users. Do not create a public sign-up page.

### 4. Configure the website
1. In Supabase, open **Project Settings** → **API** (or **Data API / API Keys**, depending on the dashboard version).
2. Copy the **Project URL** and the **anon/public key** (not the service_role/secret key).
3. Open `supabase-config.js`.
4. Replace `YOUR_SUPABASE_PROJECT_URL` and `YOUR_SUPABASE_ANON_PUBLIC_KEY` with the values from your project.
5. Save the file.

### 5. Upload to GitHub Pages
Upload/replace all files in this folder in the root of your existing repository:
- `index.html`
- `app.js`
- `fees.js`
- `supabase-config.js`
- `supabase-setup.sql` (optional to keep in repo; better keep a local secure backup)
- `manifest.webmanifest`
- `sw.js`
- `dentafee-icon-192.png`
- `dentafee-icon-512.png`
- `README.md`

You do not need to upload `supabase-setup.sql` publicly after setup. For better security hygiene, keep it as a local backup instead.

In GitHub: **Add file → Upload files**; drag the files into the repository root; commit changes. If GitHub asks to replace existing files, confirm.

### 6. Test
1. Open the GitHub Pages URL in a private/incognito window. It should open directly to the user calculator without login.
2. Click **Admin Login** at the top right.
3. Sign in with the authorised email and password.
4. Edit a test fee and click **Save treatment**. Confirm the user page displays the new amount in another browser/device.
5. Change the outpatient fee temporarily and test the foreigner P.U. (A) 363 scenario. Restore the agreed amount after testing.
6. Test logout and confirm the admin page is no longer accessible.
7. Test offline mode: user calculator should still use the bundled/cached fee data. Admin login and shared updates require internet.

## How the admin edits data
- Select a treatment from the list, edit its details/prices/notes and click **Save treatment**.
- Use **Add treatment** to create a new row.
- Use **Delete treatment** to remove a row.
- Change the foreign outpatient fee in its field.
- Edit user-facing charging notes one per line.
- Click **Save all changes** to save outpatient fee and charging notes.
- No modification history is retained, as requested.

## Limitations and safety
- The current tariff catalogue is a review transcription. It still requires local and current-authority verification before operational billing.
- The RM40 foreign outpatient fee is configured as a provisional editable value, not an approved final PKPDJB direction.
- A static GitHub Pages website cannot securely manage passwords or shared writes by itself; Supabase is required for authentication and database permissions.
- Email/password sign-in uses the administrator's email address as the username. Password recovery depends on Supabase email settings.
- Do not put patient-identifiable information in this calculator.

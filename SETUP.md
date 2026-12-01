# Trail Explorer – Supabase & Deployment Setup

## 1. Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign in.
2. Click **New Project**, choose your organisation, give it a name (e.g. `trail-explorer`), set a database password, and pick the region closest to your users (e.g. `ap-south-1` for India/Nepal).
3. Wait for the project to initialise (~2 minutes).

---

## 2. Run the Schema

1. In the Supabase dashboard, go to **SQL Editor** → **New Query**.
2. Open `supabase/schema.sql` from this repository.
3. Paste the entire contents into the SQL Editor and click **Run**.
4. Confirm all tables (`profiles`, `trails`, `favorites`, `completed_hikes`, `reviews`) appear in the **Table Editor**.

---

## 3. Seed the Trail Data

1. Open **SQL Editor** → **New Query** again.
2. Open `supabase/seed.sql` from this repository.
3. Paste the entire contents and click **Run**.
4. Verify by running `SELECT count(*) FROM trails;` — the result should be **51**.

---

## 4. Enable Authentication Providers

### Email / Password
1. Go to **Authentication** → **Providers** → **Email**.
2. Enable **Email provider**. Leave "Confirm email" enabled for production.

### Google OAuth
1. Go to [Google Cloud Console](https://console.cloud.google.com) → **APIs & Services** → **Credentials** → **Create Credentials** → **OAuth client ID**.
2. Set Application type to **Web application**.
3. Add `https://<your-supabase-project-ref>.supabase.co/auth/v1/callback` as an **Authorised redirect URI**.
4. Copy the **Client ID** and **Client secret**.
5. Back in Supabase → **Authentication** → **Providers** → **Google** → enable and paste the Client ID and Client secret.

---

## 5. Set Redirect URLs

1. In Supabase → **Authentication** → **URL Configuration**:
   - **Site URL**: set to your production Vercel URL, e.g. `https://trail-explorer.vercel.app`
   - **Redirect URLs**: add the following entries:
     - `http://localhost:3000/**`
     - `https://trail-explorer.vercel.app/**`

---

## 6. Add Environment Variables in Vercel

1. Go to your Vercel project → **Settings** → **Environment Variables**.
2. Add the following (found in Supabase → **Project Settings** → **API**):

| Variable | Value |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | `https://<ref>.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | your anon/public key |

> **Never** add `SUPABASE_SERVICE_ROLE_KEY` as a `NEXT_PUBLIC_` variable. Use it only in server-side seeding scripts.

3. Set variables for all three environments: **Production**, **Preview**, and **Development**.

---

## 7. Redeploy

After saving environment variables in Vercel:

1. Go to **Deployments** → click **Redeploy** on the latest deployment, or push any commit to trigger a new deploy.
2. Confirm the site loads, login/signup works, and trail data is visible.

---

## 8. Local Development

```bash
# Copy the example env file and fill in your values
cp .env.example .env.local

# Install dependencies
npm install

# Start the dev server
npm run dev
```

Your `.env.local` should contain:
```
NEXT_PUBLIC_SUPABASE_URL=https://<ref>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<your-anon-key>
```

`.env.local` is in `.gitignore` — never commit it.

---

## 9. Notes

- The `supabase/schema.sql` creates a trigger that automatically creates a `profiles` row whenever a new user signs up via `auth.users`. No manual profile creation is needed.
- Row Level Security (RLS) is enabled on all tables. `trails` and `reviews` are publicly readable. All other tables are restricted to the owner.
- Trail data (`data/trails.ts`) is the TypeScript source of truth. `supabase/seed.sql` is derived from it. If you update `data/trails.ts`, re-run `seed.sql` with `ON CONFLICT (slug) DO NOTHING` removed (or changed to `DO UPDATE`) to sync.

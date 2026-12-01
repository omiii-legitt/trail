# Trail Explorer – Setup Guide

## 1. Create a Supabase Project

1. Go to [https://supabase.com](https://supabase.com) and sign in (or create a free account).
2. Click **New project**.
3. Choose your organisation, give the project a name (e.g. `trail-explorer`), set a strong database password, and pick the region closest to your users (e.g. South Asia).
4. Wait for the project to finish provisioning (~2 minutes).

---

## 2. Run schema.sql

1. In the Supabase dashboard, open **SQL Editor** (left sidebar).
2. Click **New query**.
3. Copy the entire contents of `supabase/schema.sql` and paste it into the editor.
4. Click **Run** (or press `Ctrl+Enter` / `Cmd+Enter`).
5. Verify there are no errors. The output should show success messages for each CREATE TABLE and CREATE POLICY statement.

---

## 3. Run seed.sql

1. In the **SQL Editor**, open another **New query**.
2. Copy the entire contents of `supabase/seed.sql` and paste it into the editor.
3. Click **Run**.
4. The insert uses `ON CONFLICT (slug) DO NOTHING`, so it is safe to run multiple times.
5. After running, go to **Table Editor → trails** and confirm 51 rows are present.

---

## 4. Enable Auth Providers

### Email / Password

1. Go to **Authentication → Providers** in the Supabase dashboard.
2. Ensure **Email** is enabled (it is on by default).
3. Under **Email**, optionally enable "Confirm email" to require email verification.

### Google OAuth

1. In the same **Providers** list, click **Google**.
2. Toggle it **on**.
3. You will need a Google OAuth Client ID and Secret:
   - Go to [https://console.cloud.google.com/apis/credentials](https://console.cloud.google.com/apis/credentials).
   - Create an **OAuth 2.0 Client ID** (Web application).
   - Add the following **Authorized redirect URIs**:
     ```
     https://<your-supabase-project-ref>.supabase.co/auth/v1/callback
     ```
   - Copy the **Client ID** and **Client Secret** back into the Supabase Google provider settings.
4. Click **Save**.

---

## 5. Configure Site URL and Redirect URLs

1. Go to **Authentication → URL Configuration** in the Supabase dashboard.
2. Set **Site URL** to your production Vercel URL, e.g.:
   ```
   https://trail-explorer.vercel.app
   ```
3. Under **Redirect URLs**, add:
   ```
   http://localhost:3000/**
   https://trail-explorer.vercel.app/**
   ```
4. Click **Save**.

---

## 6. Get Your Supabase Credentials

1. Go to **Project Settings → API** in the Supabase dashboard.
2. Note down:
   - **Project URL** (e.g. `https://xxxx.supabase.co`)
   - **anon / public** key (this is `NEXT_PUBLIC_SUPABASE_ANON_KEY`)

> **Never** expose the `service_role` key on the client side or commit it to git.

---

## 7. Add Environment Variables in Vercel

1. Go to your project in the [Vercel dashboard](https://vercel.com/dashboard).
2. Open **Settings → Environment Variables**.
3. Add the following variables for **Production**, **Preview**, and **Development**:

   | Name | Value |
   |------|-------|
   | `NEXT_PUBLIC_SUPABASE_URL` | `https://xxxx.supabase.co` |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `your-anon-key` |
   | `NEXT_PUBLIC_SITE_URL` | `https://trail-explorer.vercel.app` *(optional)* |

4. Click **Save**.

---

## 8. Redeploy

1. After saving the environment variables, go to **Deployments** in the Vercel dashboard.
2. Click the three-dot menu on the latest deployment and choose **Redeploy**.
3. Wait for the build to complete and visit your production URL.

---

## 9. Local Development

1. Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
2. Fill in the values in `.env.local`:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```
3. Start the dev server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000).

---

## Notes

- The `supabase/schema.sql` file uses `DROP TRIGGER IF EXISTS` and `DROP POLICY IF EXISTS` before recreating them, so it is safe to re-run on an existing project.
- The `SUPABASE_SERVICE_ROLE_KEY` is only needed for local seeding scripts. Never prefix it with `NEXT_PUBLIC_`, never commit it, and never expose it to the client.
- All map layers (OpenFreeMap, OpenTopoMap, Esri Imagery, Waymarked Trails, AWS Terrain) are free and require no API key.

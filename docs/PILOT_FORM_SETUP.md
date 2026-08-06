# Pilot form setup — Supabase + Gmail (real submissions)

When the API responds with `"mocked": true`, nothing is saved or emailed. Follow these steps to turn on real Supabase inserts and Gmail notifications for the **Start a Pilot** form.

## What gets created

Each successful submit:

1. Inserts a row into Supabase table `contact_submissions` (`form_type = 'pilot'`)
2. Sends an email via Gmail SMTP to `EMAIL_TO`

Secrets stay **server-side only** (never `VITE_*`). Visitors cannot see them in HTML/JS.

---

## 1. Supabase project

1. Open [https://supabase.com](https://supabase.com) → create or open a project.
2. Go to **Project Settings → API** and copy:
   - **Project URL** → `SUPABASE_URL`
   - **service_role** key (secret) → `SUPABASE_SERVICE_ROLE_KEY`  
     Do **not** use the anon key for this API.
3. Go to **SQL Editor → New query**, paste the contents of:

   [`supabase/migrations/20260806120000_contact_submissions.sql`](./supabase/migrations/20260806120000_contact_submissions.sql)

4. Run the query. Confirm table `contact_submissions` exists under **Table Editor**.

---

## 2. Gmail App Password

1. Use a Google account with **2-Step Verification** enabled.
2. Create an [App Password](https://myaccount.google.com/apppasswords) (Mail / Other → “goAI website”).
3. Copy the 16-character password → `EMAIL_PASSWORD`.
4. Set:
   - `EMAIL_USER` = that Gmail address  
   - `EMAIL_FROM` = same address (or an alias Google allows)  
   - `EMAIL_TO` = inbox for leads (e.g. `info@goai.solutions`)

---

## 3. Local `.env` (real mode)

In `goAI_website_v4/` create a file named `.env` (gitignored):

```bash
# Leave CONTACT_MOCK unset or false for real writes
# CONTACT_MOCK=false

API_PORT=3010

EMAIL_USER=your-gmail@gmail.com
EMAIL_PASSWORD=xxxx xxxx xxxx xxxx
EMAIL_FROM=your-gmail@gmail.com
EMAIL_TO=info@goai.solutions

SUPABASE_URL=https://YOUR_PROJECT.supabase.co
SUPABASE_SERVICE_ROLE_KEY=eyJ...your-service-role-key...
```

Do **not** commit `.env`.

---

## 4. Run locally without mock

1. Create `.env` as in step 3 (dotenv loads it automatically).
2. Do **not** set `CONTACT_MOCK=true`.
3. Start:

```bash
cd goAI_website_v4
npm install
npm run dev:all:live
```

Open: **http://localhost:5280/#pilot**

> `npm run dev:all` always mocks. Use `dev:all:live` for real Supabase + email.

### Verify success

- API JSON should look like:
  ```json
  { "success": true, "message": "Pilot request sent successfully.", "mocked": false }
  ```
  or omit `mocked` / show `mocked: false`.
- Supabase **Table Editor → `contact_submissions`**: new row with your email.
- Inbox at `EMAIL_TO`: new “Pilot request” email.
- API log should **not** say `CONTACT_MOCK enabled — skipping`.

If you still see `"mocked": true`, mock is still on — stop processes using `CONTACT_MOCK=true` and restart as above.

---

## 5. Deploy on Vercel (Hobby)

1. Import the `goAI_website_v4` repo into a Vercel project.
2. **Settings → Environment Variables** (Production + Preview):

   | Name | Value |
   |------|--------|
   | `EMAIL_USER` | Gmail address |
   | `EMAIL_PASSWORD` | App password |
   | `EMAIL_FROM` | From address |
   | `EMAIL_TO` | Lead inbox |
   | `SUPABASE_URL` | Project URL |
   | `SUPABASE_SERVICE_ROLE_KEY` | service_role key |

3. Do **not** set `CONTACT_MOCK` in Vercel.
4. Deploy. Form posts to same-origin `/api/pilot-request`.
5. Smoke-test the live URL; confirm row + email again.

---

## 6. Troubleshooting

| Symptom | Likely cause |
|---------|----------------|
| `"mocked": true` | `CONTACT_MOCK=true` still set (e.g. `npm run dev:all`) |
| `Supabase is not configured` | Missing `SUPABASE_URL` / `SUPABASE_SERVICE_ROLE_KEY` |
| Insert fails / RLS | Using anon key instead of service_role, or migration not run |
| `Email is not configured` / SMTP auth error | Wrong App Password or 2FA not enabled |
| Vite `/api` 502 | Local API not running on port `3010` |

---

## Quick checklist

- [ ] Supabase migration applied  
- [ ] Service role key in env (not anon)  
- [ ] Gmail App Password set  
- [ ] Local `.env` created; `CONTACT_MOCK` off  
- [ ] Submit pilot form → row in Supabase + email received  
- [ ] Same env vars set on Vercel for production  

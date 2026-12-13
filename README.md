# Casa de Vidro Interactive

## Publish free with GitHub Pages

1. Create an empty GitHub repository, such as `casa-de-vidro-interactive`.
2. From this folder, run:

   ```bash
   git init
   git add .
   git commit -m "Prepare Casa de Vidro for GitHub Pages"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
   git push -u origin main
   ```

3. In GitHub, open **Settings → Pages** and choose **GitHub Actions** as the source.

The included workflow deploys to `https://YOUR_USERNAME.github.io/YOUR_REPOSITORY/`.

## Viewing request form (Supabase + Resend)

The form in the Viewing section writes leads to Supabase and emails a notification via Resend. The site is a static export, so all secret work happens in the `notify-viewing` Edge Function.

### 1. Create the table
Run `supabase/migrations/20261213000000_create_viewing_requests.sql` in the Supabase SQL editor (or `supabase db push`). Anonymous visitors can only `insert`; there is no read access.

### 2. Deploy the email function
```bash
supabase functions deploy notify-viewing --no-verify-jwt
supabase secrets set \
  RESEND_API_KEY=... \
  RESEND_FROM_EMAIL=... \
  NOTIFICATION_EMAILS=one@example.com,two@example.com \
  WEBHOOK_SECRET=...
```
(Or set the same secrets in Dashboard → Edge Functions. If you deploy from the Dashboard, turn off “Enforce JWT verification” for this function.)

### 3. Add the database webhook
Dashboard → Database → Webhooks → Create:
- Table: `viewing_requests`
- Events: `INSERT`
- Type: HTTP Request, method `POST`
- URL: `https://<project-ref>.supabase.co/functions/v1/notify-viewing`
- Header: `x-webhook-secret: <WEBHOOK_SECRET>`

### 4. Configure the public build env
For local development add to `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
```
For production, add the same names as GitHub repository Secrets (`Settings → Secrets and variables → Actions`). `deploy.yml` passes them into `pnpm build`. These values are inlined at build time, so redeploy after changing them.

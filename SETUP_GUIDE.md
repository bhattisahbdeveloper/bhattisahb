# Husnain Portfolio — setup guide

The website is complete and works with placeholder content before the database is connected. After setup, all personal information, skills, projects, photos, CV and inbox messages are managed at `/admin`.

## 1. Create the Supabase backend

1. Create a free project at Supabase.
2. Open **SQL Editor**, paste everything from `supabase/schema.sql`, and press **Run**.
3. Open **Authentication → Users → Add user** and create your admin email/password.
4. For another admin, create another Auth user and add that email to `ADMIN_EMAILS`.
5. Open the project's **Connect** dialog and copy the Project URL, Publishable key and Secret key.

Never paste the Secret key into source code, GitHub, chat, or a variable beginning with `NEXT_PUBLIC_`.

## 2. Add Vercel environment variables

In Vercel open **Project → Settings → Environment Variables** and add all four variables shown in `.env.example`:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- `SUPABASE_SECRET_KEY`
- `ADMIN_EMAILS`

Apply them to Production, Preview and Development. Redeploy after adding or changing variables.

## 3. Publish with Vercel

1. Upload this folder to a private GitHub repository.
2. In Vercel choose **Add New → Project**, import that repository and deploy.
3. Set the Vercel project name to `bhattisahb` if it is available. The URL will be `bhattisahb.vercel.app`.
4. Open `https://bhattisahb.vercel.app/admin`, sign in, add your information and click **Save changes**.

## Database connection test

Log into `/admin`. If your data saves and remains after refresh, the database is connected. Also submit the public contact form and confirm that the message appears under **Inbox**.

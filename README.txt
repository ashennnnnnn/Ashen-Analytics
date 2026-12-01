ASHEN WEBSITE: SETUP GUIDE (no coding experience needed)

A. WHAT THIS IS
One-page site for ASHEN. Once a day a scheduled job reads your YouTube and Instagram stats, saves a snapshot in Supabase, and the page shows numbers, growth % and graphs from that saved history. Nothing is typed in by hand and nothing is made up: if a platform fails, the last saved numbers stay on screen marked "Stale".

B. ACCOUNTS (all free)
GitHub (github.com), Vercel (vercel.com, Hobby plan), Supabase (supabase.com), Google Cloud (console.cloud.google.com), Meta for Developers (developers.facebook.com).

C. KEYS (same names go in .env.local locally AND in Vercel > Project > Settings > Environment Variables)
SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY : Supabase > Project Settings > API. Mandatory. Service role key is SECRET.
YOUTUBE_API_KEY : Google Cloud > new project > enable "YouTube Data API v3" > Credentials > API key. Free, mandatory.
IG_USER_ID / IG_ACCESS_TOKEN : Meta for Developers > create an app > add Instagram Graph API > connect your Facebook Page linked to @ashencrm > Graph API Explorer to get the Instagram Business account ID and a long-lived access token. Free, mandatory for Instagram. Use a long-lived token: short ones expire in hours, and Meta's docs describe how to get one that lasts longer. Check its expiry.
CRON_SECRET : any long random text you invent. Mandatory (protects the refresh job).

D. LOCAL RUN
1) Install Node.js (nodejs.org, LTS). 2) In this folder: npm install  3) Copy .env.example to .env.local and fill it in. 4) In Supabase > SQL Editor, paste and run supabase/schema.sql. 5) npm run dev, open http://localhost:3000. 6) Click "Refresh now" on the page to pull the first stats.

E. GITHUB
Create an empty repository, then: git init, git add ., git commit -m "ashen site", git remote add origin <repo-url>, git push -u origin main. .env.local is git-ignored, so keys stay private.

F. VERCEL
Add New > Project > import the repo > add the 6 variables > Deploy. Custom domain: Settings > Domains. After changing variables, Deployments > Redeploy.

G. AUTOMATIC REFRESH
vercel.json schedules /api/cron daily at 03:00 UTC (the most the free plan allows). Each run saves one snapshot per platform. Growth = (current - previous) / previous x 100, using the closest earlier snapshot in the chosen range. Check it worked: Supabase > Table Editor > snapshots gets a new row each day.

H. TROUBLESHOOTING
"failed: 403" on YouTube: key wrong or API not enabled. Instagram 190/OAuth error: token expired, make a new one. Graphs empty: they need 2+ snapshots, so wait a day. Page says live data unavailable: check Supabase keys. Build error: read the Vercel log and check all variables are set.

I. MAINTENANCE
Check the Instagram token's expiry date and replace it before it lapses. Nothing else.

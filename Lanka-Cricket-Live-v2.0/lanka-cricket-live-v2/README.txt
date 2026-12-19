LANKA CRICKET LIVE — VERSION 2.0
=================================

WHAT IS NEW
- Automatically checks live broadcasts from an approved list of official cricket channels.
- Initial allowlist: Sri Lanka Cricket, TalentTV Sports, ThePapare.com and ICC.
- Uses the YouTube Data API from a private Netlify Function (the API key is NOT exposed in browser JavaScript).
- Checks for active broadcasts and videos that YouTube marks as embeddable.
- Filters to the approved channel IDs only.
- Netlify CDN caches the live lookup for one hour to reduce API calls.
- English / Sinhala interface retained.
- Official watch links are the default. Embedded players remain disabled unless you have explicit permission.

IMPORTANT: WHAT THE AUTOMATION CAN AND CANNOT VERIFY
YouTube's API can report that a video is live and embeddable. It cannot prove that:
- the stream is free to watch in Sri Lanka;
- the broadcaster owns the digital rights for that particular match;
- the broadcaster has authorised your website to embed that stream.

Therefore this version does NOT automatically embed streams by default. It displays official YouTube watch links. Do not enable embeds unless the relevant broadcaster has explicitly permitted embedding on your website. A video being embeddable is not, by itself, proof of streaming rights.

PART 1 — CREATE A YOUTUBE DATA API KEY
1. Open https://console.cloud.google.com/
2. Sign in with your Google account.
3. Create a new project, for example: Lanka Cricket Live.
4. Open APIs & Services > Library.
5. Search for "YouTube Data API v3" and enable it.
6. Open APIs & Services > Credentials.
7. Choose Create Credentials > API key.
8. Copy the API key.
9. Restrict the key to YouTube Data API v3 in API restrictions.
10. Keep the key private. Do not paste it into index.html or js/app.js.

Google may ask you to configure a billing profile depending on account or project circumstances. Do not add a payment method if you do not want to. If Google will not issue an API key without billing verification, stop here and do not enter payment details.

PART 2 — DEPLOY TO NETLIFY
IMPORTANT: Version 2 uses a Netlify Function. Opening index.html directly from your computer will show the design, but automatic live discovery works only after deployment to Netlify.

1. Extract Lanka-Cricket-Live-v2.0.zip.
2. Create a new GitHub repository (for example: lanka-cricket-live).
3. Upload the CONTENTS of the extracted folder to the repository. Upload index.html, css, js, assets, netlify.toml and the netlify folder. Do not upload only the ZIP file.
4. Open https://app.netlify.com/ and sign in.
5. Choose Add new site > Import an existing project > GitHub.
6. Select the repository you just created.
7. Build command: leave blank. Publish directory: .
8. Netlify reads netlify.toml and deploys the Function from netlify/functions.
9. Click Deploy site and wait for the published URL.

Do not use Netlify Drop for this version: a manual static drag-and-drop deploy does not run the project build setup needed to publish the server-side Function.

PART 3 — ADD THE API KEY TO NETLIFY
1. Open your Netlify site dashboard.
2. Go to Site configuration (or Project configuration) > Environment variables.
3. Choose Add a variable.
4. Name: YOUTUBE_API_KEY
5. Value: paste your YouTube Data API key.
6. Save the variable.
7. Trigger a new deploy (Deploys > Trigger deploy > Deploy site).

The key is read by the server-side function and is not placed in the public website code.

PART 4 — TEST
1. Open your deployed website.
2. Scroll to "Watch cricket".
3. The status line should check the approved channels.
4. If a channel is live and its stream appears in YouTube's API search, an official watch card will appear.
5. If no approved channel is live, the website will say no approved live broadcast was found.
6. If the API key is missing, the website will show a setup message.

APPROVED CHANNELS IN THIS VERSION
- Sri Lanka Cricket: https://www.youtube.com/@srilankacricket
- TalentTV Sports: https://www.youtube.com/@Talenttvsports
- ThePapare.com: https://www.youtube.com/@thepapareofficial
- ICC: https://www.youtube.com/@ICC

The channel list is intentionally fixed in netlify/functions/live-streams.mjs. Add a new channel only after verifying it is the broadcaster's official channel and that it is appropriate to include.

OPTIONAL: ENABLE EMBEDDED PLAYERS
Keep this disabled unless you have explicit permission from the relevant rights holder to embed its live broadcasts on your website.
If permission is granted:
1. Find the broadcaster's YouTube channel ID (starts with UC).
2. In Netlify Environment variables, add:
   Name: EMBED_APPROVED_CHANNEL_IDS
   Value: the exact channel ID(s), separated by commas.
3. Save and redeploy.
4. The function will still require YouTube to report each video as embeddable.

Do not add a channel ID just because one of its videos is embeddable. Obtain permission first. You can leave this variable unset permanently.

API QUOTA AND REFRESH
- YouTube currently provides a separate default quota of 100 search.list calls per day.
- This project searches each of four approved channels once per cache refresh.
- The response is cached by Netlify for one hour, so it is designed for roughly 4 search calls per cache refresh, not one search per visitor.
- The daily quota can still be exhausted if cache misses occur frequently or the site receives unusual traffic. Check Google Cloud quota usage.
- The API quota and free hosting limits can change. This project is not guaranteed to remain free or unlimited.
- Scheduled Functions are not required for this version; visitors receive a cached result from the Netlify Function.

FILES
- index.html: homepage
- css/style.css: design
- js/app.js: language toggle and live-stream display
- netlify/functions/live-streams.mjs: private server-side YouTube API lookup
- netlify.toml: Netlify deployment configuration
- assets/logo.svg: logo

TROUBLESHOOTING
- "Live discovery is not configured": add YOUTUBE_API_KEY to Netlify environment variables and redeploy.
- "Could not check live streams": verify YouTube Data API v3 is enabled, the key is correct, API restrictions allow YouTube Data API v3, and quota remains.
- No stream shown: the approved channels may not be live, the live stream may not match YouTube's search filters, or the stream may not be available in the Sri Lankan region.
- Directly opening index.html does not run Netlify Functions. Test the deployed Netlify URL.
- Do not use unofficial stream URLs or proxy/rebroadcast streams.

LEGAL / SOURCE POLICY
Lanka Cricket Live is an independent discovery website. It does not host, record, relay or retransmit match video. It links to official broadcaster pages and, only with explicit permission, embeds the broadcaster's own YouTube player. Tournament rights and geographic restrictions vary. Confirm permissions for each relevant broadcaster and competition.

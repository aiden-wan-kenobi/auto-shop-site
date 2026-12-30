# Mark’s Service Center

Static Astro website for Mark’s Service Center in Yorktown, Indiana. The build uses the Astro preset on Vercel. The canonical host is `https://www.markssc.com`.

## Run locally

Use Node.js 22.23.4 or later in the 22.x release line.

```sh
npm ci
npm run dev
npm run verify
```

The verification command builds the static site and checks robots.txt, the sitemap, titles, descriptions, canonical URLs, structured data, links, page assets, booking links, and legacy redirects.

## Search and URL migration

The Google Search Console web export covers November 30, 2025 through November 29, 2026. It reports 545 clicks and 37,567 impressions. Mobile accounted for 365 clicks (67%). The HTTP and HTTPS versions of the old homepage together received 437 clicks. The largest non-home entries were `/leave-a-review` (48 clicks) and `/specials` (29). The export also showed interest in oil changes, mechanics, and Yorktown auto repair.

- The union of the live sitemap and the export yielded 97 distinct paths. The build retains 48, including every path with a recorded click. Vercel permanently redirects 46 older service and vehicle paths to relevant pages. Three unrelated retail URLs in the export have no destination and return a 404.
- Page titles, descriptions, visible breadcrumbs, `AutoRepair` structured data, and the canonical sitemap are rendered into the static output. The ZIP and the full search-query export stay outside the website.
- The migration uses the existing HTTPS www hostname. Vercel normalizes the apex hostname and serves extension-free URLs without trailing slashes. [Google Search Central migration guidance](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes)
- The logo, emblem, and social share art are from the shop’s brand files. Both shop photographs are from the previous website. Typeface licenses are in `public/fonts`. [Mark’s Service Center](https://www.markssc.com/)

## Content

Business details and the AutoLeap appointment URLs live in `src/data/business.mjs`. Services and vehicle details live in `src/data/services.mjs` and `src/data/vehicles.mjs`. Page metadata and the review excerpts live in `src/data/pages.mjs`.

Contact and scheduling use direct phone and AutoLeap links. The review page links to the shop’s Google listing. The previous vendor widgets for promotions, job applications, vehicle inventory, rewards, and texting are represented by call-based pages. Confirm any active offers, listings, or replacement integrations before making those features part of the new site.

## Vercel launch

1. Import the repository into Vercel with the Astro preset and Node.js 22. The build is `npm run build`, with static output in `dist`.
2. On the preview deployment, test the booking handoff, phone links, important legacy redirects, and the 404. Browser QA used the local Astro server, while `npm run verify` checks the generated output and redirect definitions. The edge responses require a Vercel preview to verify.
3. At cutover, attach `www.markssc.com` and `markssc.com`. Verify apex and HTTP URLs redirect to the live HTTPS www URLs, and confirm any existing Search Console property verification is still in place.
4. Submit `https://www.markssc.com/sitemap.xml` in the existing Search Console property. Inspect the homepage, services, reviews, and specials, and compare mobile versus desktop clicks against the export baseline.

## Analytics

Only https://www.markssc.com loads GTM-KLQWVZJ7. Its published Google tag handles page views and currently sends to GA4 stream G-XVZP36JW4M. Avoid adding a second GA4 configuration or duplicate click triggers.

The site sends phone_click, booking_click, directions_click and google_listing_click. These measure clicks to call, open AutoLeap, start directions or open the Google listing. Completed calls, bookings and reviews require separate confirmation from the destination. GA4's automatic outbound click event may also appear for the same interaction.

The shared Booking component resolves every AutoLeap link. Exact `utm_source=google&utm_medium=cpc&utm_campaign=msc_pmax_2027` visits select `https://myalp.io/eom6az`. The default and no-JavaScript destination is `https://myalp.io/ukpeoc`. Each new visit carrying any of those UTM fields or a Google click ID replaces the prior attribution, including its IDs. Untagged visits retain the selection without extending the 30-day window.

The site uses first-party localStorage (`msc.booking`) for the selection, expiry and any gclid, gbraid or wbraid. Expired records are discarded on access. IDs stay out of the booking URL and custom click parameters. Global Privacy Control, Do Not Track and denied gtag ad_storage disable persistence and clear attribution. The site remembers an ad_storage denial until a grant. Without storage, only the current URL determines the destination.

For booking_click, register lead_source as an event-scoped dimension with values msc_pmax_2027 and default. A booking click measures intent only.

Register cta_location as an event-scoped custom dimension to compare header, mobile_menu, mobile_bar, content and footer. Use the built-in page path to identify the originating service page. Check Realtime after deployment and mark booking_click and phone_click as key events if measuring contact intent.

# Divine — Nostr Scrutiny fact sheet

*Checked on 2026-11-22 (updated 2026-12-22 and 2026-12-28; NIP-89 line corrected 2026-12-24). Facts and sources only: no score, no verdict.*

**What it is:** a short-video app on Nostr, a revival of Vine (it also shows the old Vine archive), for iPhone, Android and the web (divine.video). Its relay, relay.divine.video, was in **7.6%** of the relay lists updated between 12 and 19 November 2026 in a count of 15,453 accounts. [divine.video](https://divine.video)

## Who is behind it

- The privacy policy names **Verse Communications PBC dba Divine**, in the United States (Oregon address). The App Store seller is **Verse Communications, Inc.**; on Google Play the developer is "Verse Communication PBC" and the legal name "Verse Communications, Inc.". [Privacy policy](https://divine.video/privacy)
- **Distribution:** App Store (version 1.0.45 of 2026-12-23, first released 2026-04-29, 4.2 stars from 187 ratings) and Google Play (updated 2026-12-27); the web app at divine.video.
- No NIP-89 app announcement (kind 31990) by the project was found, only one published by someone else (2025-11-21). *(Checked again on 2026-12-24 on more relays.)*

## Your keys

- **Two ways in.** With your own Nostr key (imported, or kept in a signer), Divine says it stores no private key. Or with **Divine Login**, an account with **email and password** where Divine keeps the key on its servers, encrypted, through its key-management service (**Keycast**). The policy: Divine "may process and store encrypted key material and related account data". [Privacy policy](https://divine.video/privacy), [keycast](https://github.com/divinevideo/keycast)
- **Code (mobile):** keys kept on the device go in `flutter_secure_storage` (iOS Keychain / Android encrypted storage).

## Code

- Open source, **MPL-2.0**: [divine-mobile](https://github.com/divinevideo/divine-mobile) (Flutter; last commit 2026-12-28; latest GitHub release 1.0.48 of 2026-12-26, ahead of the 1.0.45 in the App Store), [divine-web](https://github.com/divinevideo/divine-web), [divine-blossom](https://github.com/divinevideo/divine-blossom) (video hosting) and more; Keycast is MIT. Some services (push, router, upload server, identity verification) have no licence on GitHub.
- The app uses **Shorebird**, which lets Divine push code updates to installed apps without a new store release (the policy says so).
- **No security audit was found.**

## Privacy: what the policy says

The policy (dated **2026-12-27**; earlier versions read: 2026-11-05 and 2026-12-15) covers only "Divine-controlled infrastructure". Among other things:

- It collects device and browser information, **IP address**, **approximate location** from network signals, and logs.
- **Shorebird** receives a random per-install identifier, versions, platform and update status.
- **When you are signed in, the app tells Divine when it opens and closes, and checks in once a minute while it is open**, "only to time notifications"; kept from three minutes to 90 days depending on the item.
- Moderation records and "identifiers or hashes used to detect abuse".
- **The 2026-12-27 version names Google and Sentry** (the earlier ones read spoke only of "service providers"): Google for Firebase Analytics, Performance Monitoring, Crashlytics and Cloud Messaging in the app; Sentry for errors and performance on divine.video; and Cloudflare, which hosts the identity verification and the supporter purchase records.
- **Usage analytics "are on unless you turn them off"** (Settings → Privacy & safety → "Share usage data") and, when signed in, are linked to your Nostr public key; Divine "may combine them with other information it holds". Crash and error reports are not affected by that switch.
- **View history:** when signed in, the app and divine.video publish view events signed with your key, saying which video you watched, for how long and how you found it. They go to Divine's relay "and to other relays they are connected to". Divine keeps each account's viewing history "with no set end date, until the account is deleted". The switch stops them in the app; **divine.video has no such setting**.
- **Linked accounts** (Bluesky, GitHub, Mastodon, X, Telegram, Discord, TikTok), optional: the list is public. Divine keeps a record of links made by signing in to the other service; deleting the Divine account does not delete it.
- **Supporter membership**, bought through Apple or Google: Divine keeps the purchase record with your public key and says it never receives card details. These records do not expire on their own and are not removed when the account is deleted; you can ask for it.
- **Under 16 (changed 2026-12-15):** Divine "does not offer accounts to people under 16"; a parent or guardian may hold an account and use it with their family. Accounts approved earlier with parental consent stay open. Before, under-16s could use it with that consent.

## Privacy: what the stores say

- **Google Play, "Data safety":** "doesn't collect or share any user data"; no data collected, no data shared.

## Privacy: what the code shows

- **Google Firebase is built in:** Analytics, Crashlytics (crash reports), Performance and Messaging (push). [pubspec.yaml](https://github.com/divinevideo/divine-mobile/blob/24bf123/mobile/pubspec.yaml)
- **Your Nostr public key is the user ID** given to Firebase Analytics and to Crashlytics, so Google's records are tied to your Nostr identity. [analytics_providers.dart](https://github.com/divinevideo/divine-mobile/blob/24bf123/mobile/lib/providers/analytics_providers.dart)
- **Usage analytics are on by default.** A switch in Settings → Privacy & safety turns off Firebase Analytics, Divine's own analytics queue and the view events below; the code says "what the shipped default should be is still decided". [privacy_settings_screen.dart](https://github.com/divinevideo/divine-mobile/blob/24bf123/mobile/lib/screens/settings/privacy_settings_screen.dart), [analytics_service.dart](https://github.com/divinevideo/divine-mobile/blob/24bf123/mobile/lib/services/analytics_service.dart)
- **Crash reports are always on in store builds**, outside that switch. [crash_reporting_service.dart](https://github.com/divinevideo/divine-mobile/blob/24bf123/mobile/lib/services/crash_reporting_service.dart)
- **What you watch is published as Nostr events signed with your key:** "ephemeral video view events" (kind 22236) for each video, with the video, the seconds watched, the loops and where it was found (which feed, list or hashtag), "processed by analytics services in real-time" for creator statistics and recommendations. They are governed by the analytics switch. [view_event_publisher.dart](https://github.com/divinevideo/divine-mobile/blob/24bf123/mobile/lib/services/view_event_publisher.dart)
- **A location check at start-up:** before showing anything, the app asks a Cloudflare Worker (`openvine-geo-blocker.protestnet.workers.dev`) whether the user's region is blocked, which reveals the IP address to that service. The answer is kept for 24 hours, so the check repeats about once a day. [geo_blocking_service.dart](https://github.com/divinevideo/divine-mobile/blob/24bf123/mobile/lib/services/geo_blocking_service.dart)
- **Help desk:** when a signed-in user first asks for support or reports something, the app gives Zendesk their display name and, as the email, their NIP-05 or an address made from their npub. Until then those details stay on the device. *(Corrected on 2026-12-28: this line did not say when it happens.)* [zendesk_support_service.dart](https://github.com/divinevideo/divine-mobile/blob/24bf123/mobile/lib/services/zendesk_support_service.dart), [auth_providers.dart](https://github.com/divinevideo/divine-mobile/blob/24bf123/mobile/lib/providers/auth_providers.dart)

## Privacy: what the website does

Opened as a first-time visitor (divine.video, the web app), with nothing clicked, for 8 seconds:

- **WebSocket connections to 4 relays:** relay.divine.video, relay.primal.net, relay.damus.io and purplepag.es. On 2026-12-22 and 2026-12-28, only to relay.divine.video.
- **Other sites contacted:** Google Fonts, **storage.googleapis.com**, and for the Vine archive v.cdn.vine.co, vines.s3.amazonaws.com and web.archive.org (these three were not contacted on 2026-12-22 or 2026-12-28).
- **Sentry (seen on 2026-12-22 and 2026-12-28, not on 2026-11-22):** opening the page sends the start of a session to Sentry, an error-monitoring company in the US, with the browser's user agent and the site version. The web code also reports errors, and timings for 30% of page loads; for signed-in users it **sets their Nostr public key as the user ID**. Session recording is switched off in the served code. [sentry.ts](https://github.com/divinevideo/divine-web/blob/17d9b71/src/lib/sentry.ts), [SentryUserSync.tsx](https://github.com/divinevideo/divine-web/blob/17d9b71/src/components/SentryUserSync.tsx)
- **No cookies**; one item in browser storage (`nostr:login`); on 2026-12-22 also two lists of the videos watched, kept in the browser (seen again on 2026-12-28; the policy now describes them).
- **Security headers:** none of HSTS, Content-Security-Policy, referrer policy or framing protection.

## Where the sources differ

- **Data collection:** Google Play says the app collects and shares no data (still so on 2026-12-28). The policy lists IP address, approximate location, device information, logs, per-minute check-ins, usage analytics and view history; the code sends analytics and crash reports to Google with the Nostr public key as the user ID, and publishes view events.
- **Third parties:** the policy does not name Zendesk or mention the location check at start-up. The earlier versions read did not name Google/Firebase or Sentry either.

## What could not be checked

- What Divine's servers (relay, Keycast, analytics, push) keep beyond what the policy says.
- The iPhone privacy label.
- Which commit each store build was made from, and what Shorebird has pushed since.
- The app's behaviour after signing in (it was not installed).

## Sources

- Website and policy: https://divine.video, https://divine.video/privacy (copies of 2026-11-22, 2026-12-22 and 2026-12-28 in `data/divine/`)
- App Store: https://apps.apple.com/app/id6747959501
- Google Play: https://play.google.com/store/apps/details?id=co.openvine.app (and its Data safety page)
- Repositories: https://github.com/divinevideo/divine-mobile (commit `24bf123`, release 1.0.48: `mobile/pubspec.yaml`, `mobile/lib/providers/analytics_providers.dart`, `mobile/lib/services/analytics_service.dart`, `mobile/lib/services/crash_reporting_service.dart`, `mobile/lib/services/view_event_publisher.dart`, `mobile/lib/services/geo_blocking_service.dart`, `mobile/lib/services/zendesk_support_service.dart`, `mobile/lib/screens/settings/privacy_settings_screen.dart`, `mobile/lib/providers/auth_providers.dart`), https://github.com/divinevideo/keycast, https://github.com/divinevideo/divine-web (commit `17d9b71`: `src/lib/sentry.ts`, `src/components/SentryUserSync.tsx`)
- Relay-list count of 2026-11-19 (NIP-65 lists on purplepag.es), published on Nostr
- Collected data: `data/divine/2026-11-22.json`, `data/divine/2026-12-22.json` and `data/divine/2026-12-28.json` in the Nostr Scrutiny repository
- NIP-89 announcements, checked again on 2026-12-24: `data/nip89-2026-12-24.json` in the Nostr Scrutiny repository

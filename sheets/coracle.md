# Coracle — Nostr Scrutiny fact sheet

*Checked on 2026-11-30. Facts and sources only: no score, no verdict.*

**What it is:** a Nostr web client (coracle.social, app.coracle.social), also packaged as an Android app, built around the outbox model and a web-of-trust score. [coracle.social](https://coracle.social), [Repository](https://github.com/coracle-social/coracle)

## Who is behind it

- The privacy policy names **Coracle Social LLC**; the code's copyright is **Jon Staab** (hodlbod). [Privacy policy](https://coracle.social/privacy.html)
- **Distribution:** the web app, and an Android APK through **Zapstore** (`zapstore.yaml` in the repository). **Not on Google Play or F-Droid** (package `social.coracle.app` not found in either); no iPhone app.
- A NIP-89 app announcement (kind 31990) was found, published 2026-09-16, for web and Android.

## Your keys

- **The login screen offers no way to paste a private key:** only a browser extension (NIP-07), a signer app on Android (NIP-55, such as Amber) or a remote signer (NIP-46). [Login.svelte](https://github.com/coracle-social/coracle/blob/15ba9fe/src/app/views/Login.svelte)
- Sessions are kept in the browser's **localStorage**. Older sessions made with a private key are still loaded, and that key is stored there unencrypted. [core.ts](https://github.com/coracle-social/coracle/blob/15ba9fe/src/engine/core.ts)
- **Policy:** "If you sign in with a private key, it is kept on your device only"; with a signer, "your key stays with that signer".

## Code

- Open source, **MIT**. Svelte/TypeScript, using the welshman libraries (also by hodlbod); Android through Capacitor. Last commit 2026-11-30; the code is at version 0.6.42 and tags reach 0.6.41, but the latest **GitHub release** is **0.6.35** (2026-06-16).
- **No security audit was found.**

## Privacy: what the policy says

The policy (dated **2026-10-12**) covers app.coracle.social and the native apps, and lists "every outside service the official app talks to, and what each one learns". Among other things:

- "We don't have accounts, passwords, or a user database"; no ads, no cookies, no selling or sharing of data.
- **Default relays** named one by one, including indexer.coracle.social and bucket.coracle.social, which Coracle runs.
- **Dufflepud**, "our own helper service, hosted on Render": link previews, NIP-05 checks, lightning address lookups, and checking images from people you don't follow for sensitive content. "The sites behind them don't see your IP address — Dufflepud does instead."
- **Analytics:** its own **Plausible** server (plausible.coracle.social) counts page views, with Nostr identifiers removed from the address first; can be turned off in Settings.
- The web server runs on Linode (Akamai) and logs IP addresses.
- Access and deletion requests by email, answered within a month; for people 18 and older.

## Privacy: what the code shows

- **Analytics are on by default** (`report_analytics: true`): each screen opened sends a page view to plausible.coracle.social, with npub/note/nevent/naddr codes replaced by placeholders, as the policy says. The switch is "Report errors and analytics" in Settings. [state.ts](https://github.com/coracle-social/coracle/blob/15ba9fe/src/engine/state.ts), [app/state.ts](https://github.com/coracle-social/coracle/blob/15ba9fe/src/app/state.ts)
- **Dufflepud is on by default** (dufflepud.onrender.com): link previews are on by default, and with "hide sensitive content" (on by default) the address of every image in notes from people you don't follow is sent to it for a score. Settings allow another address or none. [NoteCheckImages.svelte](https://github.com/coracle-social/coracle/blob/15ba9fe/src/app/shared/NoteCheckImages.svelte), [MediaLinkPreview.svelte](https://github.com/coracle-social/coracle/blob/15ba9fe/src/partials/MediaLinkPreview.svelte)
- **No image proxy by default** (`imgproxy_url` empty), so images load straight from where they are hosted, as the policy says.
- **Automatic relay authentication (NIP-42) is on by default**; there is a switch in Settings.
- **No analytics or crash-reporting library** other than Plausible among the dependencies. [package.json](https://github.com/coracle-social/coracle/blob/15ba9fe/package.json)

## Privacy: what the website does

Opened as a first-time visitor (coracle.social, the web app), with nothing clicked, for 8 seconds:

- **WebSocket connections to 62 relays**, from the defaults to relays of the accounts shown in the default feed.
- **Coracle's own hosts:** coracle.social, indexer.coracle.social, bucket.coracle.social and **plausible.coracle.social**.
- **dufflepud.onrender.com: 27 requests**; pictures from nostr.build, Primal, Ditto, Jumble and other servers.
- **One cookie, set by nostr.wine** (`__cflb`, a load-balancer cookie), none by Coracle. In browser storage: session, theme and feed settings.
- **Security headers:** HSTS; a Content-Security-Policy set inside the page (not as a header); no referrer policy or framing protection.

## Where the sources differ

- No differences were found between the policy and the code on the points checked.

## What could not be checked

- What Dufflepud, plausible.coracle.social and Coracle's relays keep.
- Which commit the APK on Zapstore was built from.
- The app's behaviour after signing in (it was not used with an account).

## Sources

- Website and policy: https://coracle.social, https://coracle.social/privacy.html (served copy checked on 2026-11-30)
- Repository: https://github.com/coracle-social/coracle (commit `15ba9fe`: `public/privacy.html`, `.env.template`, `index.html`, `package.json`, `zapstore.yaml`, `src/app/views/Login.svelte`, `src/engine/core.ts`, `src/engine/state.ts`, `src/app/state.ts`, `src/app/shared/NoteCheckImages.svelte`, `src/partials/MediaLinkPreview.svelte`, `src/app/views/UserSettings.svelte`)
- Collected data: `data/coracle/2026-11-30.json` in the Nostr Scrutiny repository

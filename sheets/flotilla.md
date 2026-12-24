# Flotilla — Nostr Scrutiny fact sheet

*Checked on 2026-12-23 (NIP-89 line corrected 2026-12-24). Facts and sources only: no score, no verdict.*

**What it is:** a Discord-like Nostr client for communities ("spaces"), where each space is a relay (NIP-29 groups), with chat rooms, threads, calendars, direct messages, and voice and video calls. Web, Android, iPhone and desktop. [flotilla.social](https://flotilla.social), [Repository](https://gitea.coracle.social/coracle/flotilla)

## Who is behind it

- **Coracle Social LLC** (Idaho, United States) on the App Store, Google Play and in the terms of service. The code's author is **Jon Staab** (hodlbod), who also makes [Coracle](coracle.html). [App Store](https://apps.apple.com/us/app/flotilla-chat/id6741344107), [Google Play](https://play.google.com/store/apps/details?id=social.flotilla), [Terms](https://flotilla.social/terms)
- **It is a paid service too:** the same company hosts spaces, free or from $5 a month, and sells branded versions of the app. The app can also be self-hosted. [Pricing](https://flotilla.social/pricing)
- **Distribution:** web app, App Store, Google Play, Zapstore, and installers for Linux, macOS and Windows on GitHub. An F-Droid build is prepared in the repository, but the app was not found on F-Droid.
- A NIP-89 app announcement (kind 31990) was found, published 2026-09-16, for the web, Android, iOS and desktop, signed by hodlbod. It was on relay.ditto.pub. *(Corrected on 2026-12-24: an earlier check did not ask that relay.)*

## Your keys

- **Logging in:** browser extension (NIP-07), Android signer app (NIP-55, such as Amber), remote signer (NIP-46), email, or a pasted key (nsec, hex or password-protected ncryptsec). [LogIn.svelte](https://github.com/coracle-social/flotilla/blob/0ab1bf4/src/app/components/LogIn.svelte), [LogInKey.svelte](https://github.com/coracle-social/flotilla/blob/0ab1bf4/src/app/components/LogInKey.svelte)
- **Where a pasted or generated key is kept:** on the web, **unencrypted in the browser's localStorage** (seen in the live web app with a throwaway key); on Android, encrypted with a key from the Android Keystore; on iPhone, in the Keychain; on desktop, encrypted through the system's keyring. The storage library's own documentation says its web version is "for debugging purposes only". [storage.ts](https://github.com/coracle-social/flotilla/blob/0ab1bf4/src/app/core/storage.ts), [library's README](https://github.com/aparajita/capacitor-secure-storage#web), [desktop storage](https://github.com/coracle-social/flotilla/blob/0ab1bf4/packages/desktop-secure-storage/README.md)
- **Signing up by email** splits a new key into **3 shares, any 2 of which can sign**, held by servers run by different people: hodlbod, fiatjaf, sebastix and mplorentz are the four configured. It uses Pomade, a protocol by the same developer. [SignUpEmail.svelte](https://github.com/coracle-social/flotilla/blob/0ab1bf4/src/app/components/SignUpEmail.svelte), [signers](https://github.com/coracle-social/pomade#signers)
- **Pomade describes itself as alpha:** "Neither the protocol nor the code has been audited". Its specification says email providers "are completely trusted since they can login to a user's session or even steal key material". The app offers a way to take the full key out later. [README](https://github.com/coracle-social/pomade#security-warning), [PROTOCOL.md](https://github.com/coracle-social/pomade/blob/0cb90be/PROTOCOL.md)

## Code

- Open source, **MIT**. Svelte and TypeScript with the welshman libraries (same developer), packaged with Capacitor and Electron.
- Development happens on **the project's own Gitea server**. GitHub carries the releases and a copy of the code; its default branch was last updated on 2026-11-03, with newer work in the `dev` branch.
- **Latest release: 1.17.0 (2026-12-22)**, the same version as on the App Store and Zapstore; Google Play was updated that day. [Releases](https://github.com/coracle-social/flotilla/releases)
- **The live web app was an older build:** its files were dated 2026-11-26, and its login screen differs from the one in 1.17.0.
- **No security audit of the app was found.**

## Privacy: what the policy and the site say

- The [privacy policy](https://flotilla.social/privacy) is undated and general. It says the app may ask for "name, company name, address, email address, and telephone number" when registering, keeps server logs with IP addresses, uses cookies, and answers data requests within a month.
- It **names none of the services the app uses** (listed below).
- The project's own article says spaces are protected "through self-hosted community infrastructure rather than encryption", calls them "non-public" rather than "private", and adds: "Flotilla is built for small communities, not for journalists or activists." [Is Flotilla Private?](https://flotilla.social/articles/is-flotilla-private)
- **App Store label**, linked to you: coarse location, other contact info, contacts, other user content, user ID. Not linked: usage data (analytics) and crash data.
- **Google Play label**, shared and collected: user-generated content, calendar events, photos and videos, contacts, in-app messages and approximate location. Also collected: crash logs.

## Privacy: what the code shows

- **Messages in a space are not end-to-end encrypted:** whoever runs that space's relay can read them. **Direct messages are** (NIP-17).
- **Which conversations you open is sent to a Coracle server, by default.** To sync what is read between devices, the app sends the pages you have visited and when, signed with your key, to dufflepud.coracle.social. For a direct message, the page address contains the **public keys of the other people in it**. This was seen in the live web app with a throwaway key; message contents are not included. The published server code keeps the list for 7 days without encryption. [checked.ts](https://github.com/coracle-social/flotilla/blob/0ab1bf4/src/app/tools/checked.ts), [pages.ts](https://github.com/coracle-social/flotilla/blob/0ab1bf4/src/app/navigation/pages.ts), [server code](https://github.com/coracle-social/dufflepud/blob/ec45de9/dufflepud/app.py)
- **The same server, Dufflepud,** also handles link previews, map tiles, place search and address lookups. Settings → Privacy explains what it is for, including "syncing what you've read between your devices", and leaving the field blank turns it all off. [Privacy settings](https://github.com/coracle-social/flotilla/blob/0ab1bf4/src/routes/settings/privacy/%2Bpage.svelte)
- **Usage statistics are on by default:** each screen opened sends a page view to plausible.coracle.social, the developer's own server. Only the type of screen is sent, not which space or person. The switch is "Report usage?". The F-Droid build removes it. [analytics.ts](https://github.com/coracle-social/flotilla/blob/0ab1bf4/src/app/shell/analytics.ts)
- **Push notifications are off until you turn them on.** On phones they go through Coracle's push server and then Apple or Google. For messages in spaces, the notification carries the text; direct messages stay encrypted. For relays without push support, a Coracle bridge reads the relay instead. [capacitor.ts](https://github.com/coracle-social/flotilla/blob/0ab1bf4/src/app/tools/push/adapters/capacitor.ts), [push server](https://github.com/coracle-social/nps/blob/25e7538/src/domain.ts)
- **Calls in a space** use the LiveKit server chosen by whoever runs the space. **Calls from direct messages** (new in 1.17.0) connect the people directly, using Google and Cloudflare servers to find each other; the call screen says "The others in the call can see your IP address." [endpoint.ts](https://github.com/coracle-social/flotilla/blob/0ab1bf4/src/app/areas/spaces/calls/endpoint.ts), [direct.ts](https://github.com/coracle-social/flotilla/blob/0ab1bf4/src/app/tools/calls/direct.ts)
- **No crash-reporting library** was found in 1.17.0. Logs stay in memory unless you press "Send Logs", which sends them to the team as an encrypted direct message. [logger.ts](https://github.com/coracle-social/flotilla/blob/0ab1bf4/src/app/core/logger.ts)
- **Location** is a city you type in for your profile. The Android app does not ask for the location permission. [location.ts](https://github.com/coracle-social/flotilla/blob/0ab1bf4/src/lib/location.ts)
- **Logging in to relays (NIP-42)** is limited by default to relays you already use or have visited; a switch allows all of them.

## Privacy: what the website does

Opened as a first-time visitor (app.flotilla.social), with nothing clicked, for 8 seconds:

- **One other site contacted:** plausible.coracle.social, which receives a page view before any choice is offered.
- **No relay connections and no cookies.** In browser storage: theme, notification and display settings.
- **Security headers:** HSTS; a Content-Security-Policy set inside the page (not as a header); no referrer policy or framing protection.

## Where the sources differ

- **Tracking:** the home page says "No ads. No spying. No catch." and "No tracking"; the app sends usage statistics by default, without identifying the user in them.
- **Cookies:** the policy says Flotilla uses them; none were set on the first visit to the web app.
- **Crash data:** both stores list it as collected; no crash reporting was found in the code of 1.17.0. The project's help article still describes a "Report errors?" switch that is no longer there. [Article](https://flotilla.social/articles/privacy-settings)
- **Email:** signing up by email gives the address to the key servers; neither store label lists "email address" by name.
- **Age:** the terms say the service is not for people under 18; the policy speaks of children under 13; the App Store rates it 17+.

## What could not be checked

- What Coracle's servers (Dufflepud, Plausible, push, hosting) actually keep, and whether they run the published code.
- Whether the store builds match the published code.
- The app in normal use: it was only opened with a throwaway key, with relay connections blocked, to see where the key is kept and what is sent to Dufflepud.
- How spaces hosted by third parties are configured: that depends on each one.

## Sources

- Website, policy, terms and articles: https://flotilla.social, https://flotilla.social/privacy, https://flotilla.social/terms, https://flotilla.social/pricing, https://flotilla.social/articles/is-flotilla-private, https://flotilla.social/articles/privacy-settings (checked on 2026-12-23)
- Stores: https://apps.apple.com/us/app/flotilla-chat/id6741344107, https://play.google.com/store/apps/details?id=social.flotilla and its Data safety page
- Repository: https://gitea.coracle.social/coracle/flotilla (release 1.17.0, commit `0ab1bf4`, also on https://github.com/coracle-social/flotilla)
- Servers' code: https://github.com/coracle-social/dufflepud (`ec45de9`), https://github.com/coracle-social/nps (`25e7538`), https://github.com/coracle-social/npb (`c47fa66`), https://github.com/coracle-social/pomade (`0cb90be`)
- Collected data: `data/flotilla/2026-12-23.json` in the Nostr Scrutiny repository
- NIP-89 announcements, checked again on 2026-12-24: `data/nip89-2026-12-24.json` in the Nostr Scrutiny repository

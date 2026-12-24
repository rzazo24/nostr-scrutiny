# Iris — Nostr Scrutiny fact sheet

*Checked on 2026-12-12 (updated 2026-12-22; NIP-89 line corrected 2026-12-24). Facts and sources only: no score, no verdict.*

**What it is:** a Nostr web client, "Iris social" at [social.iris.to](https://social.iris.to), part of a set of apps under [iris.to](https://iris.to) ("Iris: The Freedom Toolkit": social, chat, market, meet). Its author describes a home feed ranked in the browser: it "starts with recent posts from people you follow and posts they like or repost, then uses an on-device linear model to rank posts based on your reading and interactions". [Repository](https://github.com/irislib/iris-client)

## Who is behind it

- **Martti Malmi** (Sirius on Nostr), through the GitHub organisation **irislib**. No company is named on the site.
- **Distribution:** the web app; desktop apps for Windows, macOS and Linux as GitHub releases (latest **app-v2.3.1, 2025-11-03**).
- No NIP-89 app announcement (kind 31990) by the project was found, only one published by someone else (2023-09-03). *(Checked again on 2026-12-24 on more relays.)*
- **No privacy policy could be read:** iris.to/privacy redirects to an "old" page of the app that shows no text without running it.

## Your keys

From what the live web app's code accepts:

- **Ways in:** a browser extension (NIP-07), a remote signer (NIP-46, `bunker://` and `nostrconnect`), a pasted private key (`nsec`), a password-locked key (`ncryptsec`), a read-only `npub`, or a key generated in the app.
- **Where a pasted key is kept** could not be established from the live app. In the GitHub code, a pasted key is kept as `privateKey` in the browser's storage under `user-storage`, with no encryption found. [user.ts](https://github.com/irislib/iris-client/blob/c18b0fa/src/stores/user.ts)
- The app offers to back up a key on `login.iris.to`. [Keys.tsx](https://github.com/irislib/iris-client/blob/c18b0fa/src/pages/settings/Keys.tsx)

## Code

- Open source, **MIT**. The GitHub repository `irislib/iris-client` (version 2.5.68, last commit 2026-12-12) says "Main development is on decentralized git" at `git.iris.to` (Hashtree).
- **The live app does not match the GitHub code exactly:** its browser storage keys start with `iris-social:` where the GitHub code uses `iris-client:`, and the live app asks Kraken for bitcoin prices, which the GitHub code does not do. The algorithmic feed its author describes was not found in the GitHub code either.
- **No analytics or crash-reporting library** (Sentry, PostHog, Plausible, Google Analytics) was found in the live app's main script. The code that formats error messages removes keys, bunker and wallet strings and long hex values from them.
- **No security audit was found.**

## Privacy: what the website does

Opened as a first-time visitor (social.iris.to), with nothing clicked, for 8 seconds:

- **Bitcoin prices from Coinbase and Kraken:** the app asks `api.coinbase.com` and `api.kraken.com` for exchange rates at once, so both see the visitor's IP address. The live code keeps the answer for five minutes.
- **A peer network:** WebSocket connections to `fips1.iris.to` and `fips2.iris.to`, and a device secret is created in the browser's storage (`iris-social:fips-device-secret`). In the GitHub code these are the seeds of Iris's peer network (FIPS), used to exchange public events between browsers.
- **Relays:** relay.primal.net, nos.lol, relay.ditto.pub, relay.snort.social and Iris's own `temp.iris.to`. Default relays in the GitHub code also include relay.damus.io. [relays.ts](https://github.com/irislib/iris-client/blob/c18b0fa/src/shared/constants/relays.ts)
- **Pictures through Iris's proxy:** images and videos are loaded through `imgproxy.iris.to` and `vidproxy.iris.to` by default, so the hosts of the pictures do not see the visitor, and Iris's proxy does. [imgproxy.ts](https://github.com/irislib/iris-client/blob/c18b0fa/src/shared/utils/imgproxy.ts)
- **No cookies.** The site is served through Cloudflare.
- **Security headers:** a strict Content-Security-Policy (scripts only from the site itself, plus Cloudflare's challenge page; no framing), HSTS, a referrer policy and a permissions policy. By 2026-12-22 it also allows the page to embed `wallet.iris.to`; nothing was loaded from there on a first visit.

## Where the sources differ

- **Published code and live app:** see Code. The live app is built from the decentralized repository, which was not read.

## What could not be checked

- The source of the live app at `git.iris.to`, and so how the ranked feed works.
- Where the live app keeps a pasted private key, and whether it is encrypted.
- What Iris's proxies, `temp.iris.to` and the FIPS seeds keep.
- Whether the desktop apps match any published code.

## Sources

- Website: https://social.iris.to and https://iris.to (visited 2026-12-12); the live app's main script, `assets/index-CHoGjGFW.js`
- Repository: https://github.com/irislib/iris-client (commit `c18b0fa`: `README.md`, `LICENSE`, `package.json`, `src/stores/user.ts`, `src/pages/settings/Keys.tsx`, `src/shared/constants/relays.ts`, `src/shared/utils/imgproxy.ts`, `src/lib/peerRuntime.ts`)
- Releases: https://github.com/irislib/iris-client/releases
- The author's note on the ranked feed (Nostr, 2026-12-10)
- Collected data: `data/iris/2026-12-12.json` and `data/iris/2026-12-22.json` in the Nostr Scrutiny repository
- NIP-89 announcements, checked again on 2026-12-24: `data/nip89-2026-12-24.json` in the Nostr Scrutiny repository

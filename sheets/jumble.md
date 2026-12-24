# Jumble — Nostr Scrutiny fact sheet

*Checked on 2026-12-06 (updated 2026-12-22; NIP-89 line corrected 2026-12-24). Facts and sources only: no score, no verdict.*

**What it is:** a Nostr client "focused on browsing relays": a web app (jumble.social), also packaged for Android, the desktop (Electron) and Flatpak. Its links appear widely across Nostr, and several forks run their own copies. It runs a few services of its own: a paid translation API, a link-preview server, a Blossom media server and a server for "Login with Google". [jumble.social](https://jumble.social), [Repository](https://github.com/CodyTseng/jumble)

## Who is behind it

- An individual developer, the GitHub account **CodyTseng**. No company.
- **Distribution:** the web app; Android through **Zapstore** (`zapstore.yaml`; not on Google Play); desktop builds and Flatpak. Latest release **v26.11.2** (2026-11-22).
- A NIP-89 app announcement (kind 31990) was found, published 2025-06-25, for the web, signed by the developer. It was on relay.ditto.pub. *(Corrected on 2026-12-24: an earlier check did not ask that relay.)*
- **No privacy policy was found** (jumble.social/privacy shows the app's home page).

## Your keys

- **Several ways in:** a browser extension (NIP-07), a remote signer (NIP-46), a pasted private key, a password-locked key (NIP-49, `ncryptsec`), or **"Login with Google"** through Pomegranate, a remote signer that splits the key into shards held by several operators (auth.njump.me, with operators at Jumble, Coracle, njump, f7z, YakiHonne and oslim.dev). [constants.ts](https://github.com/CodyTseng/jumble/blob/c01a91a/src/constants.ts)
- **Where a pasted key is kept:** in the Android and desktop apps, in the system's secure storage, and never written to browser storage (the code refuses to fall back). **On the web, it stays inside the saved account in the browser's localStorage, unencrypted** unless the password-locked (NIP-49) option is used. [local-storage.service.ts](https://github.com/CodyTseng/jumble/blob/c01a91a/src/services/local-storage.service.ts)

## Code

- Open source, **MIT** (with a LICENSE file). TypeScript/React; Android with Capacitor. Repository created 2024-10-25; last commit 2026-12-05.
- **No analytics or crash-reporting library** among the dependencies. [package.json](https://github.com/CodyTseng/jumble/blob/c01a91a/package.json)
- **No security audit was found.**

## Privacy: what the code shows

- **Link previews go through Jumble's own server** (scout.jumble.social), which receives the address of each link shown; previews are on unless turned off in Settings. [web.service.ts](https://github.com/CodyTseng/jumble/blob/c01a91a/src/services/web.service.ts)
- **Translation** is a paid service on api.jumble.social, used only by those who set it up. [translation.service.ts](https://github.com/CodyTseng/jumble/blob/c01a91a/src/services/translation.service.ts)
- **Default relays** include nos.lol, relay.primal.net, offchain.pub and relay.ditto.pub; **search** goes to search.nos.today and **trending notes** to trending.relays.land.
- **Media uploads** default to nostr.build (NIP-96), with blossom.jumble.social first among the suggested Blossom servers.

## Privacy: what the website does

Opened as a first-time visitor (jumble.social, the web app), with nothing clicked, for 8 seconds:

- **Cloudflare Web Analytics (gone by 2026-12-22):** on 2026-12-06 the page loaded Cloudflare's analytics script (static.cloudflareinsights.com), which was not in the repository's code but added by the hosting. On 2026-12-22 it was no longer loaded, and the page contacted no other site.
- **No WebSocket connections** before choosing a feed, **no cookies**; browser storage holds language and feed settings only.
- **Security headers:** a referrer policy; no HSTS, Content-Security-Policy or framing protection.

## Where the sources differ

- **No policy to compare.** The app sends link addresses to Jumble's preview server by default, with no privacy policy describing it.

## What could not be checked

- What scout.jumble.social, api.jumble.social and the Pomegranate operators keep.
- Which commit each app build was made from.
- The app's behaviour after signing in (it was not used with an account).

## Sources

- Website: https://jumble.social (visited 2026-12-06 and 2026-12-22)
- Repository: https://github.com/CodyTseng/jumble (commit `c01a91a`: `README.md`, `LICENSE`, `package.json`, `zapstore.yaml`, `src/constants.ts`, `src/services/local-storage.service.ts`, `src/services/web.service.ts`, `src/services/translation.service.ts`)
- Release v26.11.2: https://github.com/CodyTseng/jumble/releases/tag/v26.11.2
- Collected data: `data/jumble/2026-12-06.json` and `data/jumble/2026-12-22.json` in the Nostr Scrutiny repository
- NIP-89 announcements, checked again on 2026-12-24: `data/nip89-2026-12-24.json` in the Nostr Scrutiny repository

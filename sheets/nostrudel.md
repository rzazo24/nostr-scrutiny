# noStrudel — Nostr Scrutiny fact sheet

*Checked on 2026-12-07. Facts and sources only: no score, no verdict.*

**What it is:** a Nostr web client "for exploring the nostr protocol", which shows the raw events behind what it displays; also packaged for Android and iOS (Capacitor) and listed on Zapstore. Made by **hzrd149**, the author of Blossom. The README itself warns: "This client is still in development and will have bugs". [nostrudel.ninja](https://nostrudel.ninja), [Repository](https://github.com/hzrd149/nostrudel)

## Who is behind it

- An individual developer, the GitHub account **hzrd149**. No company.
- **Distribution:** the web app (nostrudel.ninja), a Docker image, and Android through **Zapstore** (`zapstore.yaml`, id `ninja.nostrudel`). No GitHub releases; the code is at version 1.1.0.
- A NIP-89 app announcement (kind 31990) was found, published 2025-05-26, for the web.
- **No privacy policy was found** (nostrudel.ninja/privacy answers "not found").

## Your keys

- **The README asks you not to paste your secret key:** "Please don't trust my app with your nsec … there is always a chance of XSS attacks that could steal your secret key", and recommends a browser extension. Extensions, remote signers and pasted keys are all supported. [README](https://github.com/hzrd149/nostrudel/blob/571e62a/README.md)
- Accounts are saved, signer included, in the app's preferences (`CapacitorStorage` in the browser's localStorage on the web). No encryption of a pasted key was found in noStrudel's own code; exporting it offers a password (NIP-49). [accounts.ts](https://github.com/hzrd149/nostrudel/blob/571e62a/src/services/accounts.ts), [simple-signer-backup.tsx](https://github.com/hzrd149/nostrudel/blob/571e62a/src/views/settings/accounts/components/simple-signer-backup.tsx)

## Code

- Open source, **MIT** (with a LICENSE file). TypeScript/React. Repository created 2022-12-23; last commit 2026-12-05.
- **No analytics or crash-reporting library** among the dependencies. [package.json](https://github.com/hzrd149/nostrudel/blob/571e62a/package.json)
- **No security audit was found.**

## Privacy: what the code shows

- **Username search goes to Primal** by default: typing a name to find people asks Primal's cache server (cache2.primal.net), always so when not signed in; Vertex can be chosen instead. [user-lookup.ts](https://github.com/hzrd149/nostrudel/blob/571e62a/src/services/user-lookup.ts), [preferences.ts](https://github.com/hzrd149/nostrudel/blob/571e62a/src/services/preferences.ts)
- **Zaps pay by themselves with a WebLN wallet:** `autoPayWithWebLN` is on by default, so with a WebLN browser wallet an invoice is handed to it without a confirmation step in noStrudel (the wallet may still ask). [app-settings.ts](https://github.com/hzrd149/nostrudel/blob/571e62a/src/helpers/app-settings.ts), [invoice-modal-provider.tsx](https://github.com/hzrd149/nostrudel/blob/571e62a/src/providers/route/invoice-modal-provider.tsx)
- **No proxies by default:** image proxy, CORS proxy and the Twitter/Reddit/YouTube redirects are empty until set in Settings › Privacy.
- **Defaults:** fallback relays relay.primal.net and nos.lol; lookup relays purplepag.es, index.hzrd149.com and indexer.coracle.social; search relays include relay.ditto.pub, search.nos.today, relay.noswhere.com and filter.nostr.wine; media uploads to **nostr.build**. [const.ts](https://github.com/hzrd149/nostrudel/blob/571e62a/src/const.ts)

## Privacy: what the website does

Opened as a first-time visitor (nostrudel.ninja, the web app), with nothing clicked, for 8 seconds:

- **WebSocket connections:** relay.damus.io, relay.primal.net, and **ws://localhost:4869**, a relay on the visitor's own computer: noStrudel looks for a local cache relay there (`LOCAL_RELAY_URL`).
- **No other sites contacted, no cookies.** In browser storage: settings, an event cache and an "encryption-salt".
- **Security headers:** none of HSTS, Content-Security-Policy, referrer policy or framing protection.

## Where the sources differ

- **No policy to compare.**

## What could not be checked

- Whether the store build on Zapstore matches the published code.
- What Primal's cache server keeps of name searches.
- The app's behaviour after signing in (it was not used with an account).

## Sources

- Website: https://nostrudel.ninja (visited 2026-12-07)
- Repository: https://github.com/hzrd149/nostrudel (commit `571e62a`: `README.md`, `LICENSE`, `package.json`, `zapstore.yaml`, `src/const.ts`, `src/helpers/app-settings.ts`, `src/services/accounts.ts`, `src/services/preferences.ts`, `src/services/user-lookup.ts`, `src/services/lookup/primal.ts`, `src/providers/route/invoice-modal-provider.tsx`, `src/views/settings/accounts/components/simple-signer-backup.tsx`)
- Collected data: `data/nostrudel/2026-12-07.json` in the Nostr Scrutiny repository

# Sidecar — Nostr Scrutiny fact sheet

*Checked on 2026-12-02 (updated 2026-12-28). Facts and sources only: no score, no verdict.*

**What it is:** a **signer** in the browser: an extension for Chrome and Firefox that keeps Nostr private keys in the browser and signs for the web apps you visit (NIP-07, `window.nostr`). It also has a Lightning wallet (Nostr Wallet Connect), a composer for posting notes from the side panel, a livestream player and, as of 2026-12-28, music and radio. **It cannot act as a client of a remote signer (NIP-46):** the keys have to be pasted into it. [Repository](https://github.com/dmnyc/sidecar), [sidecar.top](https://sidecar.top)

## Who is behind it

- An individual developer, published as **"The Daniel"** on both stores (GitHub account **dmnyc**; on Nostr, `daniel@sidecar.top`). No company. On the Chrome Web Store it is declared a **non-trader**, which the store says means EU consumer rights do not apply.
- **Distribution:** Chrome Web Store (version 1.22.1 of 2026-12-27, **242 users**, 5.0 stars from 3 ratings) and Firefox Add-ons (version 1.22.2 of 2026-12-28, first listed 2026-07-21, 17 daily users, 1 rating).
- No NIP-89 app announcement (kind 31990) was found on four large relays.

## Your keys

- Keys are kept in the browser's extension storage **encrypted behind a PIN or passphrase** of at least 8 characters: PBKDF2 with **600,000 rounds**, then AES-GCM (Web Crypto). Decrypted keys stay in memory only while unlocked; it **locks itself after 15 minutes** of the computer being idle by default. [crypto.js](https://github.com/dmnyc/sidecar/blob/77a4b2e/crypto.js), [keystore.js](https://github.com/dmnyc/sidecar/blob/77a4b2e/keystore.js), [background.js](https://github.com/dmnyc/sidecar/blob/77a4b2e/background.js)
- The wallet connection string, unsent drafts and payment notes are encrypted the same way.
- **No recovery:** a forgotten PIN means the stored keys are lost (the policy says so).

## Code

- Open source; `package.json` and the Firefox listing say **MIT**, but the repository has **no LICENSE file**, so GitHub shows no licence. Plain JavaScript, no build step; third-party code is bundled with pinned hashes (`NOTICE`, `VENDOR.md`). Repository created 2026-06-18; last commit and release **v1.22.2** on 2026-12-28.
- **No analytics or crash-reporting code** was found, and the extension loads no remote code (the policy says so too).
- **No security audit was found.**

## Privacy: what the policy says

The policy (dated **2026-12-27**; first read in its 2026-11-20 version) is detailed. Among other things:

- "Sidecar has **no backend servers**"; keys "never leave your device"; "**no analytics, no telemetry, and no tracking** of any kind".
- It names every outside service and when it is contacted: the relays, your wallet, link previews (fetched straight from the linked site), relay icons, NIP-05 favicons, media uploads (your Blossom servers, otherwise **nostr.build**), GIF search (nostr.build), livestreams (named public relays and the stream's host), @-mention search (by default **search.brainstorm.world**, only after you agree, without your public key), the Bitcoin price (**mempool.space** or **Coinbase**), an optional on-chain balance (mempool.space), and an optional wallet set-up through **Rizful**.
- **Settings copied to your relays, on by default** (not mentioned in the 2026-11-20 version): preferences such as theme, zap amount, language and lock timer are published to your relays, encrypted to your own key, so that another browser can restore them. Keys, PIN, wallet connections, site permissions and spending budgets are never in it. It can be turned off, and the copy removed, in Settings → Security & backup.
- **Default relays and indexers** are now named: the five below, plus purplepag.es, profiles.nostr1.com, user.kindpag.es and indexer.coracle.social for profiles, follow lists and relay lists.
- **Music and radio:** nothing is sent until you open those tabs; then it contacts Wavlake, the Radio Browser directory and the host of each track or station, which see your IP address and what you play. Publishing what you are playing as a public status is **off by default**.
- **Lightning invoices:** it looks for one shown or copied on the pages you visit, to offer to pay it; "this happens on your device, and no page content is collected".
- On uninstall the browser opens sidecar.top/uninstall, with nothing about you in the address.

## Privacy: what the stores say

- **Chrome Web Store:** handles "Financial and payment information" and "Authentication information"; not sold, not used for unrelated purposes.

## Privacy: what the code shows

- **Default relays** for an account without its own list: relay.primal.net, relay.ditto.pub, relay.nostr.net and nostr.data.haus (read and write), plus relay.nos.social (read). [relay-policy.js](https://github.com/dmnyc/sidecar/blob/77a4b2e/relay-policy.js)
- **Reply-spam filter runs on the device:** the nspam model is bundled with the extension (`models/nspam.bin`), not called as a service.
- **Update checks** go through the browser's own store mechanism (`chrome.runtime.requestUpdateCheck`), not a server of Sidecar's.
- **Permissions:** access to all `https://` sites (to provide `window.nostr` on any page), storage, side panel, alarms, idle, context menus, notifications and scripting. [manifest.json](https://github.com/dmnyc/sidecar/blob/77a4b2e/manifest.json)

## Privacy: what the website does

Opened as a first-time visitor (sidecar.top, not an app), with nothing clicked, for 8 seconds:

- **Other sites contacted:** only images from i.nostr.build and onlydans.blossom.band; on 2026-12-28, none. **No WebSocket connections, no cookies**, nothing stored in the browser.
- **Security headers:** none of HSTS, Content-Security-Policy, referrer policy or framing protection.

## Where the sources differ

- **Licence:** `package.json` and the Firefox listing say MIT; the repository has no LICENSE file.
- **Default relays (no longer differ):** the 2026-11-20 policy did not name the five relays used before you set any; the 2026-12-27 one does.

## What could not be checked

- That the store builds are made from the published code (the repository has a hash list for bundled files, but the store packages were not compared).
- What nostr.build, search.brainstorm.world and the other named services keep.
- The extension's behaviour after installing it (it was not installed).

## Sources

- Website and policy: https://sidecar.top, https://sidecar.top/privacy (copies of 2026-12-02 and 2026-12-28 in `data/sidecar/`)
- Chrome Web Store: https://chromewebstore.google.com/detail/sidecar-a-classy-nostr-si/moimlikilhheabdafocpmneehpblhiln (read on 2026-12-02 and 2026-12-28, including its privacy section)
- Firefox Add-ons: https://addons.mozilla.org/firefox/addon/sidecar-a-classy-nostr-signer/
- Repository: https://github.com/dmnyc/sidecar (commit `77a4b2e`, release 1.22.2: `README.md`, `PRIVACY.md`, `NOTICE`, `package.json`, `manifest.json`, `background.js`, `relay-policy.js`, `crypto.js`, `keystore.js`, `sidepanel.js`, `welcome.js`)
- Collected data: `data/sidecar/2026-12-02.json` and `data/sidecar/2026-12-28.json` in the Nostr Scrutiny repository

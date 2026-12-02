# Sidecar — Nostr Scrutiny fact sheet

*Checked on 2026-12-02. Facts and sources only: no score, no verdict.*

**What it is:** a **signer** in the browser: an extension for Chrome and Firefox that keeps Nostr private keys in the browser and signs for the web apps you visit (NIP-07, `window.nostr`). It also has a Lightning wallet (Nostr Wallet Connect), a composer for posting notes from the side panel and a livestream player. **It cannot act as a client of a remote signer (NIP-46):** the keys have to be pasted into it. [Repository](https://github.com/dmnyc/sidecar), [sidecar.top](https://sidecar.top)

## Who is behind it

- An individual developer, published as **"The Daniel"** on both stores (GitHub account **dmnyc**; on Nostr, `daniel@sidecar.top`). No company. On the Chrome Web Store it is declared a **non-trader**, which the store says means EU consumer rights do not apply.
- **Distribution:** Chrome Web Store (version 1.19.4 of 2026-12-02, **218 users**, 5.0 stars from 3 ratings) and Firefox Add-ons (same version, first listed 2026-07-21, 13 daily users, 1 rating).
- No NIP-89 app announcement (kind 31990) was found on four large relays.

## Your keys

- Keys are kept in the browser's extension storage **encrypted behind a PIN or passphrase** of at least 8 characters: PBKDF2 with **600,000 rounds**, then AES-GCM (Web Crypto). Decrypted keys stay in memory only while unlocked; it **locks itself after 15 minutes** of the computer being idle by default. [crypto.js](https://github.com/dmnyc/sidecar/blob/4b3d5ef/crypto.js), [keystore.js](https://github.com/dmnyc/sidecar/blob/4b3d5ef/keystore.js), [background.js](https://github.com/dmnyc/sidecar/blob/4b3d5ef/background.js)
- The wallet connection string, unsent drafts and payment notes are encrypted the same way.
- **No recovery:** a forgotten PIN means the stored keys are lost (the policy says so).

## Code

- Open source; `package.json` and the Firefox listing say **MIT**, but the repository has **no LICENSE file**, so GitHub shows no licence. Plain JavaScript, no build step; third-party code is bundled with pinned hashes (`NOTICE`, `VENDOR.md`). Repository created 2026-06-18; last commit and release **v1.19.4** on 2026-12-02.
- **No analytics or crash-reporting code** was found, and the extension loads no remote code (the policy says so too).
- **No security audit was found.**

## Privacy: what the policy says

The policy (dated **2026-11-20**, the same text in the repository and on the website) is detailed. Among other things:

- "Sidecar has **no backend servers**"; keys "never leave your device"; "**no analytics, no telemetry, and no tracking** of any kind".
- It names every outside service and when it is contacted: the relays, your wallet, link previews (fetched straight from the linked site), relay icons, NIP-05 favicons, media uploads (your Blossom servers, otherwise **nostr.build**), GIF search (nostr.build), livestreams (named public relays and the stream's host), @-mention search (by default **search.brainstorm.world**, only after you agree, without your public key), the Bitcoin price (**mempool.space** or **Coinbase**), an optional on-chain balance (mempool.space), and an optional wallet set-up through **Rizful**.
- On uninstall the browser opens sidecar.top/uninstall, with nothing about you in the address.

## Privacy: what the stores say

- **Chrome Web Store:** handles "Financial and payment information" and "Authentication information"; not sold, not used for unrelated purposes.

## Privacy: what the code shows

- **Default relays** for an account without its own list: relay.primal.net, relay.ditto.pub, relay.nostr.net and nostr.data.haus (read and write), plus relay.nos.social (read). [background.js](https://github.com/dmnyc/sidecar/blob/4b3d5ef/background.js)
- **Reply-spam filter runs on the device:** the nspam model is bundled with the extension (`models/nspam.bin`), not called as a service.
- **Update checks** go through the browser's own store mechanism (`chrome.runtime.requestUpdateCheck`), not a server of Sidecar's.
- **Permissions:** access to all `https://` sites (to provide `window.nostr` on any page), storage, side panel, alarms, idle, context menus, notifications and scripting. [manifest.json](https://github.com/dmnyc/sidecar/blob/4b3d5ef/manifest.json)

## Privacy: what the website does

Opened as a first-time visitor (sidecar.top, not an app), with nothing clicked, for 8 seconds:

- **Other sites contacted:** only images from i.nostr.build and onlydans.blossom.band. **No WebSocket connections, no cookies**, nothing stored in the browser.
- **Security headers:** none of HSTS, Content-Security-Policy, referrer policy or framing protection.

## Where the sources differ

- **Licence:** `package.json` and the Firefox listing say MIT; the repository has no LICENSE file.
- **Default relays:** the policy says the relays are ones "you configure" and "you control the relay list", but does not name the five relays used before you set any.

## What could not be checked

- That the store builds are made from the published code (the repository has a hash list for bundled files, but the store packages were not compared).
- What nostr.build, search.brainstorm.world and the other named services keep.
- The extension's behaviour after installing it (it was not installed).

## Sources

- Website and policy: https://sidecar.top, https://sidecar.top/privacy (copy of 2026-12-02 in `data/sidecar/`)
- Chrome Web Store: https://chromewebstore.google.com/detail/sidecar-a-classy-nostr-si/moimlikilhheabdafocpmneehpblhiln (read on 2026-12-02, including its privacy section)
- Firefox Add-ons: https://addons.mozilla.org/firefox/addon/sidecar-a-classy-nostr-signer/
- Repository: https://github.com/dmnyc/sidecar (commit `4b3d5ef`: `README.md`, `PRIVACY.md`, `NOTICE`, `package.json`, `manifest.json`, `background.js`, `crypto.js`, `keystore.js`, `sidepanel.js`, `welcome.js`)
- Collected data: `data/sidecar/2026-12-02.json` in the Nostr Scrutiny repository

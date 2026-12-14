# Alby (browser extension) — Nostr Scrutiny fact sheet

*Checked on 2026-12-14. Facts and sources only: no score, no verdict.*

**What it is:** a browser extension that is mainly a **Lightning wallet companion** (it connects to Alby Hub, Nostr Wallet Connect and other wallets and pays from websites) and also a **Nostr signer** (NIP-07, `window.nostr`), keeping a Nostr key in the extension. Wallet and signer live in the same extension. [Repository](https://github.com/getAlby/lightning-browser-extension), [getalby.com](https://getalby.com)

## Who is behind it

- **Alby Inc.**, Dover, Delaware (US), per the Chrome Web Store, where it is declared a **trader** under EU rules.
- **Chrome Web Store:** version **3.15.1, updated 2026-10-28**, about **40,000 users**, 4.4 stars from 135 ratings. **Firefox Add-ons:** same version and date, about 1,400 daily users. [Chrome Web Store](https://chromewebstore.google.com/detail/alby/iokeahhehimjnekafflcihljlcjccdbe)
- The store's privacy section says it handles **financial and payment information** and **authentication information**, not sold and not used for unrelated purposes.
- No NIP-89 app announcement (kind 31990) was found.

## Your keys

- **The Nostr key is encrypted with the extension's unlock password**, as are the wallet connection details and the recovery phrase. [state.ts](https://github.com/getAlby/lightning-browser-extension/blob/91dba0a/src/extension/background-script/state.ts)
- **How the password protects it:** the code uses crypto-js `AES.encrypt` with the password directly. In that mode crypto-js derives the key with OpenSSL's method, **MD5 with a single iteration**, so a stolen copy of the extension's storage can be tested against many passwords quickly. [crypto.ts](https://github.com/getAlby/lightning-browser-extension/blob/91dba0a/src/common/lib/crypto.ts), [crypto-js evpkdf.js](https://github.com/brix/crypto-js/blob/4.2.0/src/evpkdf.js)
- **While unlocked**, the password is kept in the browser's session storage, cleared when the browser closes or the extension is locked by hand. No automatic lock after inactivity was found in the code.
- **Websites cannot ask for the private key:** reading it is an internal action, not one of the calls exposed to pages.
- **No remote signer (NIP-46)** support was found.

## What a website can do with it

- **Nostr permissions are per website,** and the approval window can remember the answer **per event kind** ("always allow" for kind 1 covers future notes, not other kinds), or block it. [signEventOrPrompt.ts](https://github.com/getAlby/lightning-browser-extension/blob/91dba0a/src/extension/background-script/actions/nostr/signEventOrPrompt.ts)
- **Payments** are asked for separately from signing, through the wallet's own prompts and per-site allowances.

## Code

- Open source, **MIT**. TypeScript and React. Last commit on the main branch 2026-10-27; the store version (3.15.1) matches the code's version.
- **No analytics or crash-reporting library** was found in the extension's dependencies.
- **Services built into the extension:** exchange rates from `api.yadio.io` or `api.coindesk.com`, on-chain data from `blockstream.info`, and getalby.com for Alby accounts. [getCurrencyRate.ts](https://github.com/getAlby/lightning-browser-extension/blob/91dba0a/src/extension/background-script/actions/cache/getCurrencyRate.ts)
- **No security audit was found.**

## Privacy: what the policy says

The policy at getalby.com is the company's general one, effective **2023-03-01**, mostly about the website (log files kept 60 days, analytics, cookies). It does not describe the extension separately. [Privacy policy](https://getalby.com/privacy-policy)

## Privacy: what the website does

Opened as a first-time visitor (getalby.com, the company's website, not the extension), with nothing clicked, for 8 seconds:

- **Analytics:** requests to `plausible.io` and Cloudflare's analytics (`static.cloudflareinsights.com`), and to Framer (`events.framer.com`), the site builder.
- No cookies. Security headers: HSTS only.

## What could not be checked

- Whether the store builds match the published code.
- What getalby.com keeps for users with an Alby account.

## Sources

- Repository: https://github.com/getAlby/lightning-browser-extension (commit `91dba0a`: `package.json`, `src/common/lib/crypto.ts`, `src/extension/background-script/state.ts`, `src/extension/background-script/router.ts`, `src/extension/background-script/actions/nostr/signEventOrPrompt.ts`, `src/extension/background-script/actions/cache/getCurrencyRate.ts`)
- crypto-js 4.2.0: `evpkdf.js`, `cipher-core.js` (default key derivation for a password)
- Chrome Web Store: https://chromewebstore.google.com/detail/alby/iokeahhehimjnekafflcihljlcjccdbe and its privacy page (visited 2026-12-14); Firefox Add-ons: https://addons.mozilla.org/firefox/addon/alby/
- Privacy policy: https://getalby.com/privacy-policy (copy of 2026-12-14 in `data/alby/`)
- Collected data: `data/alby/2026-12-14.json` in the Nostr Scrutiny repository

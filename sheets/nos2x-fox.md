# nos2x-fox — Nostr Scrutiny fact sheet

*Checked on 2026-12-15. Facts and sources only: no score, no verdict.*

**What it is:** a **signer** in the browser for Firefox: a fork of [nos2x](nos2x.html) that keeps your Nostr private keys and gives web apps a `window.nostr` object (NIP-07). It adds several key profiles, an optional PIN that encrypts the keys, and permissions that can expire. The nos2x README points Firefox users to it. [Repository](https://github.com/diegogurpegui/nos2x-fox)

## Who is behind it

- **Diego Gurpegui** (GitHub account diegogurpegui), an individual. No company.
- **Firefox Add-ons:** version **1.21.0, updated 2026-09-21**, about 940 daily users, 4.4 stars from 14 ratings. [Firefox Add-ons](https://addons.mozilla.org/firefox/addon/nos2x-fox/)
- No NIP-89 app announcement (kind 31990) was found.
- **No privacy policy was found.**

## Your keys

- **Unencrypted unless you turn the PIN on.** The PIN is off by default; without it the key is kept as is in the extension's storage. [storage.ts](https://github.com/diegogurpegui/nos2x-fox/blob/5636b2c/src/storage.ts)
- **With the PIN on:** keys are encrypted with AES-GCM-256, the key derived from the PIN with PBKDF2-SHA-256 and **100,000 rounds**. The PIN is **4 to 6 digits**, so there are at most a million possible PINs. Once entered it is kept in memory for **10 minutes**, and forgotten when the browser closes. [pinEncryption.ts](https://github.com/diegogurpegui/nos2x-fox/blob/5636b2c/src/pinEncryption.ts), [pin.tsx](https://github.com/diegogurpegui/nos2x-fox/blob/5636b2c/src/pin.tsx), [README](https://github.com/diegogurpegui/nos2x-fox/blob/5636b2c/README.md)
- **Several profiles** (keys), all under the same PIN.
- **It cannot use a remote signer (NIP-46):** the keys have to be in the extension.

## What a website can do with it

- **Permissions are per website and come in levels:** reading your public key, reading your relays, signing, and encrypting and decrypting messages (NIP-04, NIP-44). A higher level includes the lower ones. [common.ts](https://github.com/diegogurpegui/nos2x-fox/blob/5636b2c/src/common.ts)
- **Signing is not limited by event kind:** a site allowed to sign can sign any kind of event. nos2x, the original, limits a standing "forever" to one kind since February 2025.
- **Permissions can expire:** the approval window offers "forever", 5 minutes, 1 hour, 8 hours or a custom time. [prompt.tsx](https://github.com/diegogurpegui/nos2x-fox/blob/5636b2c/src/prompt.tsx)
- `window.nostr` is put into every page before its own scripts run (`document_start`).

## Code

- Open source, **public domain** (Unlicense, with a LICENSE file). TypeScript and React. Repository created 2022-01-09 (it carries nos2x's history); last commit **2026-12-08**, with commits most months this year. The code's version is the same as the store's (1.21.0).
- **No network code** was found in the extension other than opening links you choose. **No analytics or crash reporting.**
- The repository has an `AGENTS.md`, instructions for AI coding assistants.
- **No security audit was found.**

## What could not be checked

- Whether the store build matches the published code.

## Sources

- Repository: https://github.com/diegogurpegui/nos2x-fox (commit `5636b2c`: `README.md`, `LICENSE`, `AGENTS.md`, `package.json`, `src/manifest.json`, `src/storage.ts`, `src/pinEncryption.ts`, `src/pin.tsx`, `src/common.ts`, `src/prompt.tsx`, `src/background.ts`)
- Firefox Add-ons: https://addons.mozilla.org/firefox/addon/nos2x-fox/ (visited 2026-12-15)
- Collected data: `data/nos2x-fox/2026-12-15.json` in the Nostr Scrutiny repository

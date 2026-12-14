# nos2x — Nostr Scrutiny fact sheet

*Checked on 2026-12-14. Facts and sources only: no score, no verdict.*

**What it is:** a **signer** in the browser, the original NIP-07 extension ("notes and other stuff signed by an extension"): it keeps your Nostr private key and gives web apps a `window.nostr` object to ask for signatures and encryption. Chromium only; the README points Firefox users to a fork, **nos2x-fox**, maintained by someone else. [Repository](https://github.com/fiatjaf/nos2x)

## Who is behind it

- **fiatjaf**, the developer who started Nostr. No company.
- **Chrome Web Store:** offered by fiatjaf, **version 2.5.2, updated 2025-04-02**, about **9,000 users**, 4.8 stars from 17 ratings. Declared a **non-trader**, which the store says means EU consumer rights do not apply. The store's privacy section: the developer "has disclosed that it will not collect or use your data". [Chrome Web Store](https://chromewebstore.google.com/detail/nos2x/kpgefcfmnafjgpblomihpgmejjdanjjp)
- No NIP-89 app announcement (kind 31990) was found.

## Your keys

- **The key is kept unencrypted** in the extension's local storage, as hex (`private_key`). A key pasted in its password-locked form (`ncryptsec`, NIP-49) is decrypted with the password and then saved unencrypted. The password form is offered only to display or export the key. [options.jsx](https://github.com/fiatjaf/nos2x/blob/014493f/extension/options.jsx)
- **It cannot use a remote signer (NIP-46):** the key has to be in the extension.

## What a website can do with it

- **Permissions are per website and per action:** reading your public key, signing, and NIP-04 / NIP-44 encryption and decryption. The first time a site asks, a window offers "authorize just this", or a standing answer. [common.js](https://github.com/fiatjaf/nos2x/blob/014493f/extension/common.js), [prompt.jsx](https://github.com/fiatjaf/nos2x/blob/014493f/extension/prompt.jsx)
- **Standing answers for signing are per event kind:** "authorize kind 1 forever" lets that site sign every future note without asking again; other kinds still ask. Since February 2025 a "forever" for signing is always limited to one kind.
- **The operation is done before asking:** the extension signs, encrypts or decrypts first and shows the result in the approval window, returning it to the site only if you accept. [background.js](https://github.com/fiatjaf/nos2x/blob/014493f/extension/background.js)
- The extension runs in every page and frame (`<all_urls>`, `all_frames`), as NIP-07 requires, and other extensions can call it too, each with its own permissions.

## Code

- Open source. `package.json` says **WTFPL**, but there is **no LICENSE file**, so GitHub shows no licence. React and nostr-tools, built with esbuild. Repository created 2022-01-09.
- **Last commit 2026-03-21** (adding `peekPublicKey`, by a contributor); the commit before that is from 2025-04-02.
- **No network code** was found in the extension, other than opening links you choose (a profile page on nosta.me, and `nostr:` links through a handler you set, `njump.me` by default). **No analytics or crash reporting.**
- **No security audit was found.**

## Where the sources differ

- **Store and code:** the store version, 2.5.2 of 2025-04-02, is the same number as the code on GitHub, but the code has one later change (`peekPublicKey`, which lets a site read your public key without a prompt if it was already allowed to). The version number was not changed for it, so the published code and the store build may differ by that change.

## What could not be checked

- Whether the store build matches the published code.
- The Firefox fork, nos2x-fox.
- The privacy policy linked from the store.

## Sources

- Repository: https://github.com/fiatjaf/nos2x (commit `014493f`: `README.md`, `package.json`, `extension/manifest.json`, `extension/background.js`, `extension/common.js`, `extension/prompt.jsx`, `extension/options.jsx`, `extension/nostr-provider.js`)
- Chrome Web Store: https://chromewebstore.google.com/detail/nos2x/kpgefcfmnafjgpblomihpgmejjdanjjp (visited 2026-12-14)
- Collected data: `data/nos2x/2026-12-14.json` in the Nostr Scrutiny repository

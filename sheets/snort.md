# Snort — Nostr Scrutiny fact sheet

*Checked on 2026-12-18 (NIP-89 line corrected 2026-12-24). Facts and sources only: no score, no verdict.*

**What it is:** a Nostr web client at [snort.social](https://snort.social), "a nostr UI built with React aiming for speed and efficiency", one of the long-running ones (repository created in December 2022). Also packaged as an Android app. It includes an AI assistant, "Ask Snort". [Repository](https://github.com/v0l/snort)

## Who is behind it

- **Kieran** (v0l on GitHub), who made nearly all of this year's commits. No company is named in the repository or the privacy policy.
- **Distribution:** the web app (with a Tor address), and Android APKs on GitHub releases (latest **v0.5.6, 2026-11-16**); the repository also has a Zapstore configuration. [Releases](https://github.com/v0l/snort/releases)
- A NIP-89 app announcement (kind 31990) was found, published 2023-06-06, for the web, signed by the official Snort account (`_@snort.social`). It was on relay.ditto.pub. *(Corrected on 2026-12-24: an earlier check did not ask that relay.)*

## Your keys

- **Ways in** offered by the sign-in page: a browser extension (NIP-07), a remote signer (NIP-46, `bunker://`), a pasted private key, or a key generated in the app. The README also lists Android signers (NIP-55); the code has one, but the sign-in page does not offer it.
- **A pasted or generated key is kept unencrypted** in the browser's storage (`sessions`, as `raw`). [sign-in.tsx](https://github.com/v0l/snort/blob/7634ded/packages/app/src/Pages/onboarding/sign-in.tsx), [pin-encrypted.ts](https://github.com/v0l/snort/blob/7634ded/packages/system/src/encryption/pin-encrypted.ts), [MultiAccountStore.ts](https://github.com/v0l/snort/blob/7634ded/packages/app/src/Utils/Login/MultiAccountStore.ts)
- **The code has a PIN-encrypted format** (scrypt with 2^20 cost, XChaCha20 and an HMAC; PIN of at least 4 characters), and the app asks for the PIN when a session is stored that way. **No place in the app was found where a new key gets encrypted with a PIN:** sign-up and sign-in both store it unencrypted. [PinPrompt.tsx](https://github.com/v0l/snort/blob/7634ded/packages/app/src/Components/PinPrompt/PinPrompt.tsx)
- **With a remote signer**, the app asks for: encrypting and decrypting NIP-04 messages (old-style direct messages, so it can read them), and signing kinds 0 (profile), 1 (notes), 3 (follow list), 4 (old-style direct messages), 6 (reposts), 7 (reactions) and 30078 (app data).

## AI assistant

- **"Ask Snort"** appears in the side column for logged-in users and opens a chat page. By default it talks to `yalr.v0l.io`, an OpenAI-compatible service run under the developer's domain; the address and a shared access key are written into the public code. You can set your own address, key and model. [useAiAgent.ts](https://github.com/v0l/snort/blob/7634ded/packages/app/src/Hooks/useAiAgent.ts)
- **It can sign events of any kind** with your key when the model asks (tool `create_event`), and the signed event is returned to the model. Publishing it needs a click on "Post Event". [AgentPage.tsx](https://github.com/v0l/snort/blob/7634ded/packages/app/src/Pages/Agent/AgentPage.tsx)

## Code

- Open source, **MIT**. TypeScript and React, Bun. Last commit 2026-12-18; about 260 commits this year. **snort.social runs commit `7634ded` (2026-11-28)**; the later commits change the logo and the sign-in layout, not what this sheet describes.
- The repository has an `AGENTS.md`, instructions for AI coding assistants, and an `AUDIT.md` (2026-03-03) reviewing its Nostr library, with no reviewer named. **No external security audit was found.**

## Privacy: what the code shows

All of these were also found in the scripts snort.social serves.

- **Usage metrics, on by default:** page views, logins (with the method), note posting (with features used, such as polls) and app errors are sent to `pa.v0l.io`, with the page address and the referring page. A setting, "Send anonymous usage metrics", turns it off. On 2026-12-18 `pa.v0l.io` answered with a placeholder certificate ("Kubernetes Ingress Controller Fake Certificate"), which browsers refuse, so these requests would fail until it is fixed. [Utils/index.ts](https://github.com/v0l/snort/blob/7634ded/packages/app/src/Utils/index.ts), [Preferences.ts](https://github.com/v0l/snort/blob/7634ded/packages/app/src/Utils/Login/Preferences.ts)
- **Automatic translation, on by default:** the text of each note shown is sent to Snort's API (`api.snort.social/api/v1/translate`) with your language, whatever language the note is in; the answer is cached in the browser. A setting turns it off. [NoteContext.tsx](https://github.com/v0l/snort/blob/7634ded/packages/app/src/Components/Event/Note/NoteContext.tsx)
- **Pictures load directly from where they are hosted** by default (no image proxy), so those hosts see the visitor. A proxy can be set in the preferences.
- **Default relays:** relay.snort.social, relay.damus.io and nos.lol (read and write) and nostr.wine (read). [default.json](https://github.com/v0l/snort/blob/7634ded/packages/app/config/default.json)
- **Push notifications** go through Snort's API, which registers the browser's subscription.
- **New accounts follow one account by default**, set in the configuration.

## Privacy: what the website does

- **The site is behind Cloudflare**, which showed the automated browser a challenge page instead of the app, so the page's own traffic could not be observed. A plain request gets the app.
- **Security headers:** a Content-Security-Policy that limits scripts to the site, Cloudflare's challenge and two embed hosts (`platform.twitter.com`, `embed.tidal.com`), but lets the page connect to and load images from anywhere (`connect-src *`, `img-src *`); `Cross-Origin-Opener-Policy`. **No HSTS, referrer policy or permissions policy.** Snort's code loads no scripts from the two embed hosts (Tidal is shown as an iframe), so those allowances are not used by the app itself.
- **Cloudflare's network error reports (NEL):** the site sends `nel` and `report-to` headers, so browsers that support them (Chromium-based ones) report failed connections to the site to `a.nel.cloudflare.com` for a week. Successful loads are not reported (`success_fraction` 0). Snort's metrics setting does not cover this.

## Privacy: what the policy says

- **The privacy link is broken:** snort.social/privacy redirects to `data.v0l.io`, a name that no longer exists in DNS (checked 2026-12-18).
- **An archived copy** (effective 2023-07-17, saved by the Internet Archive in January 2025) says Snort "does not collect, store, or use any personal information" and may collect device information "solely for the purpose of improving the App's performance". It does not mention the usage metrics, the translation service or the AI assistant. [Archived policy](https://web.archive.org/web/20250126104346/https://data.v0l.io/snort_privacy.html)

## Where the sources differ

- **Policy and code:** the archived policy says no personal information is collected; the code sends page addresses, referrers and the text of notes to Snort's own services by default (see above).

## What could not be checked

- The app's network traffic in a real browser session (Cloudflare challenge), and whether it has cookies.
- What `api.snort.social`, `pa.v0l.io` and `yalr.v0l.io` keep, and which model is behind the AI assistant.
- Whether the Android builds match the published code.

## Sources

- Repository: https://github.com/v0l/snort (commit `7634ded`, the one snort.social serves: `README.md`, `AGENTS.md`, `maintainers.yaml`, `zapstore.yaml`, `packages/app/config/default.json`, `packages/app/src/Utils/index.ts`, `packages/app/src/Utils/Login/Preferences.ts`, `packages/app/src/Utils/Login/MultiAccountStore.ts`, `packages/app/src/Pages/onboarding/sign-in.tsx`, `packages/app/src/Pages/onboarding/sign-up.tsx`, `packages/app/src/Components/PinPrompt/PinPrompt.tsx`, `packages/app/src/Components/Event/Note/NoteContext.tsx`, `packages/app/src/External/SnortApi.ts`, `packages/app/src/Hooks/useAiAgent.ts`, `packages/app/src/Pages/Agent/AgentPage.tsx`, `packages/system/src/encryption/pin-encrypted.ts`, `packages/system/AUDIT.md`)
- Website: https://snort.social (visited 2026-12-18): headers, version and scripts read with plain requests
- Privacy policy: archived copy of https://data.v0l.io/snort_privacy.html (copy in `data/snort/`)
- Collected data: `data/snort/2026-12-18.json` and `data/snort/2026-12-18-live.json` in the Nostr Scrutiny repository
- NIP-89 announcements, checked again on 2026-12-24: `data/nip89-2026-12-24.json` in the Nostr Scrutiny repository

# Keychat — Nostr Scrutiny fact sheet

*Checked on 2026-12-20 (website checked again 2026-12-28). Facts and sources only: no score, no verdict.*

**What it is:** a messenger that carries Signal-protocol (one-to-one) and MLS (groups) encrypted messages over Nostr relays, with a Bitcoin wallet (Cashu ecash, Lightning, Nostr Wallet Connect) and a built-in browser for "mini apps". It changes sending and receiving addresses "for nearly every message" and pays relays per message with ecash "stamps". For iPhone, Android, macOS, Windows and Linux; it now calls itself a "super app for humans and agents". [Repository](https://github.com/keychat-io/keychat-app), [keychat.io](https://www.keychat.io)

## Who is behind it

- **KEYME PTE. LTD.**, Singapore, per the App Store and Google Play.
- **Distribution:** App Store (version **1.41.3, 2026-05-23**; first released 2025-04-23); Google Play (updated **2026-07-23**); GitHub releases for Android, macOS, Windows and Linux (latest **v1.41.1, 2026-05-19**), each file with a PGP signature (`.asc`) and the key in the repository. The README still says "GooglePlay: Coming", and tells Windows users to "turn off anti-virus software before installation" because the build is not signed. [Releases](https://github.com/keychat-io/keychat-app/releases)
- No NIP-89 app announcement (kind 31990) was found.

## Your keys

- **Keys come from a recovery phrase (NIP-06)** kept in the system's secure storage (iOS and macOS Keychain, Android's encrypted storage). Several identities can be derived from it, and a private key can also be imported. Signing with Amber (NIP-55) is also supported. [secure_storage.dart](https://github.com/keychat-io/keychat-app/blob/0cdb462/packages/app/lib/service/secure_storage.dart)
- **On iPhone** the Keychain entries are readable "after first unlock" and are not marked "this device only", so they travel in encrypted backups. **On Mac they are set to sync through iCloud Keychain.**
- An optional app PIN and biometric lock.

## Messages and push notifications

- **Relays:** relay.keychat.io, relay.damus.io, relay.primal.net, relay.nostr.band and relay.0xchat.com by default. **relay.nostr.band did not answer** on 2026-12-20 (Nostr.Band's server has been unreachable since October, per other projects' reports). [config_prod.dart](https://github.com/keychat-io/keychat-app/blob/0cdb462/packages/app/lib/utils/config_prod.dart)
- **relay.keychat.io charges per message:** its relay information asks for 1 sat (Cashu, mint.keychat.io) or 1 "stamp" (stamp.keychat.io) for kinds 4 and 1059. The default Cashu mint in the app is mint.minibits.cash.
- **Push notifications are on by default** (once the system's notification permission is given). The app then sends to `notify.keychat.io` the device's push token together with **every public key it listens on**: identity keys, each chat's current receiving key and each MLS group's key, plus the user's relays. Firebase Cloud Messaging is used, or UnifiedPush on Android. [notify.service.dart](https://github.com/keychat-io/keychat-app/blob/0cdb462/packages/app/lib/service/notify.service.dart)

## The built-in browser

- Websites opened in it get a `window.nostr` (NIP-07) and WebLN. The first time a site asks, you pick which identity it gets; after that it is remembered for that site. [WebviewTab.dart](https://github.com/keychat-io/keychat-app/blob/0cdb462/packages/app/lib/page/browser/WebviewTab.dart)
- **"Auto sign event" is on by default:** a site that has an identity can sign events of any kind without a prompt. A setting turns the prompt on. [browser_config.dart](https://github.com/keychat-io/keychat-app/blob/0cdb462/packages/app/lib/page/browser/browser_config.dart)
- **Encrypting and decrypting** (NIP-04, NIP-44) for a site happen **without a prompt**, so a site with an identity can read that identity's old-style direct messages.
- A site can read the wallet's total balance without a prompt. A payment request opens the wallet's pay screen, and one tap pays it.

## Code

- Open source, **AGPL-3.0**. Flutter with Rust (Signal, MLS, Cashu through Keychat's own forks). Repository created 2024-07-17; **last commit 2026-07-23** (preparing version 1.42.1). Other repositories in the organisation (its forks of the Nostr library, libsignal, the relay) had commits in December 2026.
- The repository has `CLAUDE.md` and `AGENTS.md`, instructions for AI coding assistants, and some commits carry co-author lines from AI models.
- **No analytics or crash-reporting library** was found among the dependencies. Firebase is used only for push messages.
- **No security audit was found.**

## Privacy: what the policy says

The policy (effective **2025-03-11**) says the app "does not obtain any information when you download and use it" and that "all info is stored locally on your device", but "if you enable notifications, the app will collect your device's temporary ID and local public key for remote push messaging". Google Play's data-safety section says the app collects and shares no data. [Privacy policy](https://www.keychat.io/assets/privacy.html)

## Privacy: what the website does

Opened as a first-time visitor (keychat.io, the website, not the app), with nothing clicked, for 8 seconds: fonts from Google Fonts and a script from cdn.jsdelivr.net. No cookies. Security headers: HSTS and `X-Frame-Options: DENY`; no Content-Security-Policy. On 2026-12-28, with the site redesigned: no other sites contacted, no cookies, `X-Frame-Options: DENY` but **no HSTS**.

## Where the sources differ

- **Policy and code on push:** the policy names "local public key"; the code sends every key the app listens on, including each chat's receiving key, which links those addresses to one device token at notify.keychat.io.
- **Versions:** App Store 1.41.3, GitHub releases 1.41.1, code 1.42.1; Google Play's version was not shown.

## What could not be checked

- Whether the store builds match the published code.
- What notify.keychat.io and the Keychat relay and mints keep.
- The app's network traffic once installed (it was not run).

## Sources

- Repository: https://github.com/keychat-io/keychat-app (commit `0cdb462`: `README.md`, `LICENSE`, `AGENTS.md`, `CLAUDE.md`, `packages/app/pubspec.yaml`, `packages/app/lib/global.dart`, `packages/app/lib/utils/config_prod.dart`, `packages/app/lib/service/secure_storage.dart`, `packages/app/lib/service/notify.service.dart`, `packages/app/lib/service/identity.service.dart`, `packages/app/lib/page/browser/WebviewTab.dart`, `packages/app/lib/page/browser/browser_config.dart`, `packages/keychat_ecash/lib/PayInvoice/PayInvoice_controller.dart`)
- relay.keychat.io relay information (NIP-11), read 2026-12-20 (copy in `data/keychat/`)
- App Store: https://apps.apple.com/us/app/keychat-io/id6447493752; Google Play: https://play.google.com/store/apps/details?id=com.keychat.io and its data-safety page (visited 2026-12-20)
- Privacy policy: https://www.keychat.io/assets/privacy.html (copy of 2026-12-20 in `data/keychat/`)
- Collected data: `data/keychat/2026-12-20.json` and `data/keychat/2026-12-28.json` in the Nostr Scrutiny repository

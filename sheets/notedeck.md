# Notedeck — Nostr Scrutiny fact sheet

*Checked on 2026-12-16 (NIP-89 line corrected 2026-12-24). Facts and sources only: no score, no verdict.*

**What it is:** a multi-column Nostr client ("TweetDeck-style") for desktop (Linux, macOS, Windows) and Android, written in Rust, by the team behind [Damus](damus.html). It includes **Dave**, an AI assistant, and an **updater that reads signed releases from Nostr** (NIP-82). [Repository](https://github.com/damus-io/notedeck)

## Who is behind it

- **William Casarin** (jb55), Damus's author; the licence names him as copyright holder and the security policy gives his address for reports. [SECURITY.md](https://github.com/damus-io/notedeck/blob/73b4078/SECURITY.md)
- **Distribution:** GitHub releases. The newest marked as a full release is **v0.4.0 (2025-05-05)**; after it come pre-releases up to **v0.10.0-beta.4 (2026-04-21)**, with installers for Windows, macOS, Linux and an Android APK. The code is at 0.11.0-beta.1. [Releases](https://github.com/damus-io/notedeck/releases)
- A NIP-89 app announcement (kind 31990) was found on relay.ditto.pub, published 2026-09-17, signed with jb55's earlier key. Since 2026-12-15 that key's profile says it is compromised and points to a new one, the one jb55.com lists. *(Corrected on 2026-12-24: an earlier check did not ask that relay.)*
- **No privacy policy was found.**

## Your keys

- **Desktop, by default, the private key is written to the account file on disk**, next to the rest of the account. Keeping it in the operating system's secure store (keychain) is an **opt-in, with the `--use-keystore` command-line option**. [app.rs](https://github.com/damus-io/notedeck/blob/73b4078/crates/notedeck/src/app.rs), [account_storage.rs](https://github.com/damus-io/notedeck/blob/73b4078/crates/notedeck/src/storage/account_storage.rs)
- **No remote signer (NIP-46) or Android signer (NIP-55, Amber) support** was found in the code.

## Updates

- **Self-updates come from Nostr:** the app looks for NIP-82 release events and installs only those signed by one public key written into the code. On **2026-12-10** that key was replaced: "Releases signed by the old key are no longer accepted." [updater/nostr.rs](https://github.com/damus-io/notedeck/blob/73b4078/crates/notedeck/src/updater/nostr.rs), [commit 73b4078](https://github.com/damus-io/notedeck/commit/73b407800fbc9badf54395c9f84e857f16460407)
- **An Android keystore with its password is in the public repository**, set as the release signing key in the build configuration (`damus.keystore`, certificate of 2023). **The APK published on GitHub (v0.10.0-beta.4) is signed by a different certificate**, created in April 2026, so the published build does not use that key. [Cargo.toml](https://github.com/damus-io/notedeck/blob/73b4078/crates/notedeck_chrome/Cargo.toml)

## Code

- Open source, **GPL-3.0 or later** (LICENSE file; GitHub does not detect it automatically and shows "NOASSERTION"). Rust, egui, nostrdb. Last commit 2026-12-10.
- The repository has `CLAUDE.md` and `AGENTS.md`, instructions for AI coding assistants, and commits carry trailers from AI tooling.
- **No analytics, crash-reporting or telemetry library** was found among the dependencies.
- **No security audit was found.**

## Privacy: what the code shows

- **Default relays:** relay.damus.io, nos.lol, nostr.wine and purplepag.es. [relay.rs](https://github.com/damus-io/notedeck/blob/73b4078/crates/notedeck/src/account/relay.rs)
- **Dave, the AI assistant,** talks to a provider you set: OpenAI or Anthropic with your own API key, a local Ollama, or Codex. Nothing is sent to one by default without that set-up. [config.rs](https://github.com/damus-io/notedeck/blob/73b4078/crates/notedeck_dave/src/config.rs)

## What could not be checked

- Whether the release files match the published code.
- The app's network traffic once installed (it was not run).
- Which key signs releases distributed through Nostr, and whether the Android builds there use the certificate found in the GitHub APK.

## Sources

- Repository: https://github.com/damus-io/notedeck (commit `73b4078`: `README.md`, `LICENSE`, `SECURITY.md`, `CLAUDE.md`, `AGENTS.md`, `Cargo.toml`, `crates/notedeck/src/app.rs`, `crates/notedeck/src/storage/account_storage.rs`, `crates/notedeck/src/storage/keyring_store.rs`, `crates/notedeck/src/updater/nostr.rs`, `crates/notedeck/src/account/relay.rs`, `crates/notedeck_chrome/Cargo.toml`, `crates/notedeck_dave/src/config.rs`)
- Release v0.10.0-beta.4: `notedeck.apk`, signing certificate read with `keytool` (SHA-256 `41:03:BB:D6:…:A3:F9`); repository keystore certificate SHA-256 `A3:03:42:09:…:5F:F1`
- Collected data: `data/notedeck/2026-12-16.json` in the Nostr Scrutiny repository
- NIP-89 announcements, checked again on 2026-12-24: `data/nip89-2026-12-24.json` in the Nostr Scrutiny repository

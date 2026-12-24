# Gossip — Nostr Scrutiny fact sheet

*Checked on 2026-12-08 (NIP-89 line corrected 2026-12-24). Facts and sources only: no score, no verdict.*

**What it is:** a desktop Nostr client for Linux, macOS and Windows, written in Rust with its own graphics (no web technology), and the client the "gossip model" (outbox, NIP-65) was named after: it reads each person you follow from their own relays. Made by **Mike Dilger**. **The README now opens with "THIS REPOSITORY IS IDLE"** and points to a fork. [Repository](https://github.com/mikedilger/gossip)

## Who is behind it

- An individual developer, **Mike Dilger** (GitHub account mikedilger). No company, no website: the repository is the project's home.
- **The original is idle, by the author's own account:** "I haven't had time to spend on NOSTR development for many months now. This repository has become idle." He points to a fork by **YGGverse**, which he "approve[s] of but cannot vouch for since I haven't had time to look at it". [README](https://github.com/mikedilger/gossip/blob/1640544/README.md)
- **The fork** ([YGGverse/gossip](https://github.com/YGGverse/gossip)) describes itself as adding "native IPv6 support, I2P features, SOCKS5 proxy settings and more"; last push 2026-11-28. This sheet covers the original only.
- **Distribution:** GitHub releases (Windows .msi, macOS .dmg, Linux .deb, AppImage and Flatpak file, with a `SHA256sums.txt`), Homebrew (`brew install gossip`, version 0.14.0) and the AUR. Not on Flathub.
- **The macOS build is not signed by Apple:** "Because I am not an Apple Developer (I didn't like their contract)", macOS may call it damaged; the instructions are to check its SHA-256 sum and let it through. [README.macos.txt](https://github.com/mikedilger/gossip/blob/1640544/docs/README.macos.txt)
- A NIP-89 app announcement (kind 31990) was found on offchain.pub, published 2025-01-31, signed by a "Gossip Client" account whose profile calls itself the official one; it has no verified address (NIP-05). *(Corrected on 2026-12-24: an earlier check did not ask that relay.)*
- **No privacy policy was found.**

## Your keys

- **The private key is kept encrypted under a passphrase** (NIP-49, scrypt with 2^18 rounds by default), asked for at every start; the README says memory is zeroed before it is freed. [user_identity.rs](https://github.com/mikedilger/gossip/blob/1640544/gossip-lib/src/user_identity.rs), [storage/mod.rs](https://github.com/mikedilger/gossip/blob/1640544/gossip-lib/src/storage/mod.rs), [README](https://github.com/mikedilger/gossip/blob/1640544/README.md)
- **It cannot use a remote signer (bunker)**: "Gossip does not yet support using a remote NIP-46 remote signer (bunker) to manage your private key." It can **act as one** for other apps (Account › Nostr Connect). [CONFIGURATION.md](https://github.com/mikedilger/gossip/blob/1640544/docs/CONFIGURATION.md)
- One account per window; more through separate profiles (`GOSSIP_PROFILE`).

## Code

- Open source, **MIT** (LICENSE.txt; GitHub does not detect it automatically and shows "NOASSERTION"). Rust, egui, LMDB. Repository created 2022-11-19.
- **Last release v0.14.0, 2025-03-16.** The code is at 0.15.0-unstable; the last commit, 2026-10-17, only edits the README. Commits since the release: about 100 in March–May 2025, a handful a month until September 2025, about ten in April–June 2026, and that one in October.
- **No analytics, crash-reporting or update-check library** among its 816 locked dependencies, and no such code was found. [Cargo.lock](https://github.com/mikedilger/gossip/blob/1640544/Cargo.lock)
- **No security audit was found.**

## Privacy: what the code shows

- **Pictures load by themselves:** avatars and media are fetched straight from where they are hosted (`load_avatars` and `load_media` on by default), so those hosts see the reader's IP address. Both can be turned off, and there is an offline mode. No image proxy. [storage/mod.rs](https://github.com/mikedilger/gossip/blob/1640544/gossip-lib/src/storage/mod.rs)
- **Nostr addresses are checked** (`check_nip05` on): Gossip asks each address's domain (`https://<domain>/.well-known/nostr.json`).
- **No link previews** were found, and no client tag is added to what you post unless you turn it on (`set_client_tag` off).
- **Relays:** the first-run wizard offers a list of 36 relays to choose from ("Last updated: 2025-03-17"), and asks for at least 4 discovery relays. After that, Gossip connects to the relays of the people you follow. [wizard/mod.rs](https://github.com/mikedilger/gossip/blob/1640544/gossip-bin/src/ui/wizard/mod.rs), [setup_relays.rs](https://github.com/mikedilger/gossip/blob/1640544/gossip-bin/src/ui/wizard/setup_relays.rs)
- **Tor:** the README recommends running it over Tor (Tails, Whonix, Qubes, torsocks) for anonymity; Gossip itself has no Tor setting.

## Where the sources differ

- **Remote signer.** The documentation says it is not supported, and the app offers no way to set one up; the library (`gossip-lib`) has the code for it (`SetupRemoteSigner`), not reached from the app's screens. [overlord.rs](https://github.com/mikedilger/gossip/blob/1640544/gossip-lib/src/overlord.rs), [CONFIGURATION.md](https://github.com/mikedilger/gossip/blob/1640544/docs/CONFIGURATION.md)
- **The NIP list says NIP-46 is supported "as signer, not as client"**, which matches the app, not the library. [NIP_SUPPORT.md](https://github.com/mikedilger/gossip/blob/1640544/docs/NIP_SUPPORT.md)

## What could not be checked

- Whether the release files match the published code.
- The app's network traffic once installed (it was not run).
- The YGGverse fork.

## Sources

- Repository: https://github.com/mikedilger/gossip (commit `1640544`: `README.md`, `LICENSE.txt`, `Cargo.lock`, `gossip-bin/Cargo.toml`, `docs/CONFIGURATION.md`, `docs/NIP_SUPPORT.md`, `docs/INSTALLATION.md`, `docs/README.macos.txt`, `gossip-lib/src/user_identity.rs`, `gossip-lib/src/overlord.rs`, `gossip-lib/src/storage/mod.rs`, `gossip-bin/src/ui/wizard/mod.rs`, `gossip-bin/src/ui/wizard/setup_relays.rs`)
- Release v0.14.0: https://github.com/mikedilger/gossip/releases/tag/v0.14.0
- Fork: https://github.com/YGGverse/gossip
- Homebrew: https://formulae.brew.sh/formula/gossip
- Collected data: `data/gossip/2026-12-08.json` in the Nostr Scrutiny repository
- NIP-89 announcements, checked again on 2026-12-24: `data/nip89-2026-12-24.json` in the Nostr Scrutiny repository

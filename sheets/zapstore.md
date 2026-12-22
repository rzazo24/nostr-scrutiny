# Zapstore — Nostr Scrutiny fact sheet

*Checked on 2026-12-05 (updated 2026-12-22). Facts and sources only: no score, no verdict.*

**What it is:** an **app store** for Android, aimed at phones without Google services (GrapheneOS, LineageOS and similar). The catalog is a set of Nostr events kept on the phone; the app files are served over Blossom; apps are signed by developers' Nostr keys, and many listings are indexed by the catalog itself from public forges such as GitHub. Several apps reviewed here are distributed only or mainly through it (Coracle, T-Bone, Amber's offline build). [zapstore.dev](https://zapstore.dev), [Repository](https://github.com/zapstore/zapstore)

## Who is behind it

- **"The Zapstore team"**, per the terms; the About page names a founder and a backend developer by their handles, says it is "incubated by And Other Stuff" and lists **OpenSats**, **HRF** and **Freedom Tech Co.** as donors. No company is named as the operator.
- **Distribution:** GitHub releases and zapstore.dev (version **2.0.6**, 2026-12-09). **Not on Google Play** or F-Droid.
- No NIP-89 app announcement (kind 31990) was found on four large relays.

## Your keys

- **No account is needed** to browse, install or update. Commenting, zapping and sharing "stacks" sign in through an external Nostr signer app or a browser extension; the app does not ask for a private key. A **Social** switch in Settings turns all of that off.

## Code

- Open source, **MIT**, Kotlin / Jetpack Compose. The repository has had a LICENSE file since 2026-12-09; before, only the README and `zapstore.yaml` said MIT. [Commit](https://github.com/zapstore/zapstore/commit/1066269) Last commit 2026-12-09. The README says pull requests are not accepted.
- **Reproducible builds documented:** each release APK "rebuilds byte for byte from its tag", with a script to check it (`tools/release/verify.sh`). [README](https://github.com/zapstore/zapstore/blob/421c98d/README.md)
- **No analytics, crash-reporting or Google library** among the dependencies. [build.gradle.kts](https://github.com/zapstore/zapstore/blob/421c98d/build.gradle.kts)
- **No security audit was found.**

## Privacy: what the policy says

The privacy page (help section of the website, undated) says, among other things:

- **Searches, the list of installed apps and update checks stay on the phone**: the whole catalog is downloaded, so "what it holds says nothing about you".
- A catalog update tells the relay how far your copy goes and the Zapstore version. **The first check of each day also says whether it is the first of the day, week or month, "so the relay can count how many people use Zapstore"**; it can be turned off ("Count this phone in daily usage totals").
- App files come from the developer's own source (such as GitHub) or Zapstore's CDN, which see the IP address.
- **Refreshing the web of trust** on the install sheet sends one request signed with your public key to a ranking service.
- **Bug reports are off unless you say yes**; when on, they go as an encrypted message from a one-time key.
- An optional **Tor** mode routes everything through Tor and never falls back to a direct connection.
- Its servers keep no IP addresses in logs; the website counts page views with **GoatCounter**, run by Zapstore itself.

## Privacy: what the code shows

- **The catalog is downloaded whole**, as a bundle from the catalog relay, with only the copy's position and the app version in the request, so installed apps are not revealed by the sync. [Iolite.kt](https://github.com/zapstore/zapstore/blob/421c98d/iolite/src/main/kotlin/dev/zapstore/iolite/Iolite.kt), [CatalogSync.kt](https://github.com/zapstore/zapstore/blob/421c98d/src/main/kotlin/dev/zapstore/app/catalog/CatalogSync.kt)
- **Background updates run every hour by default**; every 6 or 12 hours, daily, weekly or never can be chosen. [DeviceSettings.kt](https://github.com/zapstore/zapstore/blob/421c98d/src/main/kotlin/dev/zapstore/app/DeviceSettings.kt)
- **Bug reports start off** (`bugReports = false`), as the policy says.
- **The web-of-trust check** goes to **Vertex** (relay.vertexlab.io); profiles and follower lists are read from Zapstore's own relay, relay.vertexlab.io, purplepag.es and relay.primal.net. [AppConfig.kt](https://github.com/zapstore/zapstore/blob/421c98d/src/main/kotlin/dev/zapstore/app/AppConfig.kt)
- **Permissions** include seeing all installed apps, installing, updating without asking (where Android allows) and removing apps, as a store needs.

## Privacy: what the website does

Opened as a first-time visitor (zapstore.dev), with nothing clicked, for 8 seconds:

- **No other site contacted, no WebSocket connections, no cookies**, nothing stored in the browser.
- **Security headers:** HSTS, referrer policy, permissions policy and framing protection; no Content-Security-Policy.

## Where the sources differ

- **Daily usage count:** the policy describes a first-of-the-day/week/month flag on catalog updates and a setting to turn it off; neither was found in the published code (looked for again on 2026-12-22: latest commit 2026-12-09, release 2.0.6). It may come in a later version.
- **Licence (fixed 2026-12-09):** MIT was claimed in the README and `zapstore.yaml` while the repository had no LICENSE file. It has one now.

## What could not be checked

- What the catalog relay, the CDN and Vertex keep.
- The reproducible build itself (it needs a full Docker build).
- The app's behaviour after installing it (it was not installed).

## Sources

- Website and policy: https://zapstore.dev, https://zapstore.dev/help/privacy (copy of 2026-12-05 in `data/zapstore/`), https://zapstore.dev/terms, https://zapstore.dev/about
- Repository: https://github.com/zapstore/zapstore (commit `421c98d`: `README.md`, `zapstore.yaml`, `build.gradle.kts`, `src/main/AndroidManifest.xml`, `src/main/kotlin/dev/zapstore/app/` — `AppConfig.kt`, `DeviceSettings.kt`, `catalog/CatalogSync.kt`; `iolite/src/main/kotlin/dev/zapstore/iolite/Iolite.kt`)
- Releases: https://github.com/zapstore/zapstore/releases/tag/2.0.5, https://github.com/zapstore/zapstore/releases/tag/2.0.6
- Collected data: `data/zapstore/2026-12-05.json` and `data/zapstore/2026-12-22.json` in the Nostr Scrutiny repository

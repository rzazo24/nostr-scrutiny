# bitchat — Nostr Scrutiny fact sheet

*Checked on 2026-12-27. Facts and sources only: no score, no verdict.*

**What it is:** a messenger that works between nearby phones over a Bluetooth mesh, with no internet, and that also uses Nostr relays for two things: public chat channels tied to a place, and private messages when the other person is out of Bluetooth range. For iPhone, Mac and Android. [bitchat.free](https://bitchat.free), [iPhone and Mac code](https://github.com/permissionlesstech/bitchat), [Android code](https://github.com/permissionlesstech/bitchat-android)

**This sheet covers only the Nostr part.** The Bluetooth mesh, its encryption and the Cashu wallet were not looked at. The code read is that of the published versions: **2.2.3 for iPhone and Mac, 2.2.0 for Android**. The two apps are written separately and differ.

## Who is behind it

- **App Store:** permissionless tech, llc. **Google Play:** Verse Communication PBC (Verse Communications, Inc., United States), the same company that publishes [Divine](divine.html). [App Store](https://apps.apple.com/us/app/bitchat-mesh/id6748219622), [Google Play](https://play.google.com/store/apps/details?id=com.bitchat.droid)
- **Distribution:** App Store (**2.2.3, 2026-12-20**; first released 2025-07-28), Google Play (updated 2026-10-28) and GitHub, with APKs for Android (**2.2.0, 2026-10-28**). It was not found on F-Droid.
- The project says its repository "has been the target of takedown demands" and warns about modified copies. [Verifying bitchat](https://github.com/permissionlesstech/bitchat/blob/465d963/docs/VERIFYING-A-BUILD.md)
- No NIP-89 app announcement (kind 31990) was found.

## Your keys

- **The app makes its own Nostr key.** No way was found to log in with an existing nsec, a remote signer (NIP-46) or a signer app (NIP-55).
- **A different key for each place.** In location channels the app signs with a key derived from a secret on the device and the place's code (geohash), so the key does not link one channel with another. The key for one place is always the same, and the nickname travels with the messages in every channel. [iPhone](https://github.com/permissionlesstech/bitchat/blob/465d963/bitchat/Nostr/NostrIdentityBridge.swift), [Android](https://github.com/permissionlesstech/bitchat-android/blob/20501fd/app/src/main/java/com/bitchat/android/nostr/NostrIdentity.kt)
- **Private messages use one fixed key** for the account.
- **Where they are kept:** on iPhone and Mac, in the Keychain, marked "this device only" and not synced with iCloud; on Android, in storage encrypted with a key from the Android Keystore and left out of system backups. [KeychainManager.swift](https://github.com/permissionlesstech/bitchat/blob/465d963/bitchat/Services/KeychainManager.swift), [SecureIdentityStateManager.kt](https://github.com/permissionlesstech/bitchat-android/blob/20501fd/app/src/main/java/com/bitchat/android/identity/SecureIdentityStateManager.kt)
- **Backup:** the iPhone and Mac version can export the identity as a file encrypted with a passphrase, or link another device. No equivalent was found in Android 2.2.0. [IdentityRecoveryKit.swift](https://github.com/permissionlesstech/bitchat/blob/465d963/bitchat/Identity/IdentityRecoveryKit.swift)
- A "panic wipe" erases the keys and the app's data.

## Relays, Tor and private messages

- **Tor is on by default** in both apps, for relays and the other internet features, and it is built in. It can be turned off; relays then see your IP address. [iPhone](https://github.com/permissionlesstech/bitchat/blob/465d963/bitchat/Services/NetworkActivationService.swift), [Android](https://github.com/permissionlesstech/bitchat-android/blob/20501fd/app/src/main/java/com/bitchat/android/net/TorPreferenceManager.kt)
- **Relays for private messages:** relay.damus.io, relay.primal.net and offchain.pub, plus nos.lol (iPhone and Mac) or nostr21.com (Android). On iPhone and Mac up to 8 more can be added. [iPhone](https://github.com/permissionlesstech/bitchat/blob/465d963/bitchat/Nostr/NostrRelayManager.swift), [Android](https://github.com/permissionlesstech/bitchat-android/blob/20501fd/app/src/main/java/com/bitchat/android/nostr/NostrRelayManager.kt)
- **Location channels** go to the 5 relays nearest to the place, chosen from a list of over 300 that the app refreshes from GitHub.
- **Encryption of private messages:** the iPhone and Mac version supports the Nostr standard (NIP-17 with NIP-44) and bitchat's own older format. **Android 2.2.0 only has the older format.** Its code calls it "NIP-44 v2", but it uses a different cipher and encoding, so other Nostr apps can't read it, and it adds no padding, so a relay can work out the length of the message. The standard format was added to the Android code on 2026-12-20 and is not in a published version yet. [NostrCrypto.kt](https://github.com/permissionlesstech/bitchat-android/blob/20501fd/app/src/main/java/com/bitchat/android/nostr/NostrCrypto.kt)
- Neither format protects old messages if the account key is stolen later (no forward secrecy). The iPhone policy says so.
- **iPhone and Mac also publish a list of the relays** where the account receives private messages (kind 10050), signed with the account key, except in Stealth Mode.

## Location

- **Location is optional**, and off by default on Android.
- **What relays receive is an area, not coordinates.** The size depends on the channel: from a large region (2 characters) to a building (8 characters, about 19 by 38 metres).
- **With location allowed, the app announces that you are there** about once a minute while it is open, even if you write nothing. It does so for region, province and city only, never for neighbourhood, block or building. [Specification](https://github.com/permissionlesstech/bitchat/blob/465d963/docs/GeohashPresenceSpec.md)
- **Location notes on Android are public, use building precision** and are ordinary notes (kind 1), which relays can keep indefinitely. [LocationNotesManager.kt](https://github.com/permissionlesstech/bitchat-android/blob/20501fd/app/src/main/java/com/bitchat/android/nostr/LocationNotesManager.kt)
- **To show place names, Android sends the exact coordinates to a geocoding service:** the phone's own (usually Google's) or, on phones without one, OpenStreetMap's Nominatim. The request to OpenStreetMap goes through Tor unless it is off. [GeocoderFactory.kt](https://github.com/permissionlesstech/bitchat-android/blob/20501fd/app/src/main/java/com/bitchat/android/geohash/GeocoderFactory.kt), [OpenStreetMapGeocoderProvider.kt](https://github.com/permissionlesstech/bitchat-android/blob/20501fd/app/src/main/java/com/bitchat/android/geohash/OpenStreetMapGeocoderProvider.kt)
- On iPhone and Mac the place names come from Apple's service, and the policy says so.

## Push notifications (iPhone)

- **Off by default.** When turned on, the app registers with `bitchat-push.fly.dev`, a server run by Permissionless Tech, which keeps **the account's public key together with the device's Apple push token**. The record expires after 30 days without use. [Policy](https://github.com/permissionlesstech/bitchat/blob/465d963/PRIVACY_POLICY.md), [server code](https://github.com/permissionlesstech/bitchat/tree/465d963/push-gateway)
- The server passes on messages still encrypted, and the phone decrypts them.

## Code

- **Open source.** iPhone and Mac: public domain (Unlicense). Android: the licence file in 2.2.0 is GPL-3.0, and since 2026-12-13 the repository has the MIT license. Last commits: 2026-12-25 and 2026-12-27.
- **No analytics or crash-reporting library** was found in either app.
- **Android builds are documented as reproducible**, with instructions to compare them with GitHub and Google Play. This was not tried here. For iPhone, the project says compiled apps can't be checked against the code. [Reproducible builds](https://github.com/permissionlesstech/bitchat-android/blob/20501fd/docs/reproducible-builds.md)
- **The Android repository contains a security review** of the code as of July 2026, with 2 critical and 12 high-severity findings, and it already lists the missing padding and the coordinates sent to OpenStreetMap. Some findings have been fixed since: for example, 2.2.0 checks the signatures of location-channel messages. Which others remain was not checked. [Review](https://github.com/permissionlesstech/bitchat-android/blob/20501fd/docs/security-review-jul-27.md)
- No audit by an outside firm was found.

## Privacy: what the policies say

- **iPhone and Mac** (December 2026): long and detailed. It lists what is stored and for how long, what relays can see, and the push server.
- **Android:** "WE DO NOT COLLECT ANY INFORMATION." The policy in version 2.2.0 is dated January 2025; the one now in the repository, December 2026. [Android policy](https://github.com/permissionlesstech/bitchat-android/blob/main/PRIVACY_POLICY.md)
- **Store labels:** "Data Not Collected" on the App Store; no data collected or shared on Google Play.

## Privacy: what the website does

Opened as a first-time visitor (bitchat.free), with nothing clicked, for 8 seconds: no other sites contacted, no cookies, nothing stored in the browser. None of the security headers these sheets look for (HSTS, Content-Security-Policy, referrer policy, framing protection) were set.

## Where the sources differ

- **Coordinates on Android:** the policy says "Your precise GPS coordinates are **never** sent to any server or peer". The code sends them to the geocoding service, as described above.
- **App Store label:** it says "Data Not Collected". The app's own privacy manifest declares a device ID and a user ID, for the optional push server, and the project's privacy assessment says that declaration is there "to match App Store Connect". [PrivacyInfo.xcprivacy](https://github.com/permissionlesstech/bitchat/blob/465d963/bitchat/PrivacyInfo.xcprivacy), [assessment](https://github.com/permissionlesstech/bitchat/blob/465d963/docs/privacy-assessment.md)
- **Push server:** the README and the policy call it "zero-knowledge". The server's own README says "content-blind (not strictly zero-knowledge)", because it links public keys to Apple devices.
- **Android licence:** the README of 2.2.0 says "public domain"; the licence file it links to was the GPL-3.0 (now MIT).
- **Contact:** the Android policy sends privacy questions to a placeholder address, `github.com/yourusername/bitchat`.

## What could not be checked

- Whether the store builds match the published code.
- What the push server, the relays and the geocoding services actually keep.
- The apps in use: they were not run, so everything about them comes from their code and documents.

## Sources

- iPhone and Mac: https://github.com/permissionlesstech/bitchat (release 2.2.3, commit `465d963`)
- Android: https://github.com/permissionlesstech/bitchat-android (release 2.2.0, commit `20501fd`; later changes read on 2026-12-27)
- Stores: https://apps.apple.com/us/app/bitchat-mesh/id6748219622, https://play.google.com/store/apps/details?id=com.bitchat.droid and its Data safety page
- Collected data and copies of the policies: `data/bitchat/` in the Nostr Scrutiny repository

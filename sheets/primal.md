# Primal — Nostr Scrutiny fact sheet

*Checked on 2026-10-24 (updated 2026-12-12: the December web worm; and 2026-12-22). Facts and sources only: no score, no verdict.*

**What it is:** a Nostr client for the web, iPhone and Android, with a hosted wallet and a paid "Premium" tier. [primal.net](https://primal.net)

## Who is behind it

- **App Store:** sold by **Primal Systems Incorporated.**, version 3.5.65 of 2026-10-20, still the current one on 2026-12-22. [App Store](https://apps.apple.com/us/app/primal/id1673134518)
- **Google Play:** developer **Primal Systems Inc**, contact support@primal.net, updated 2026-11-23. [Google Play](https://play.google.com/store/apps/details?id=net.primal.android)
- **Privacy policy:** Primal Systems Inc. and its affiliates; the website gives Doral, Florida (US). The hosted wallet is offered "in partnership with our affiliate Zap Solutions, Inc. ("Strike")". [Privacy policy](https://primal.net/privacy)
- **People:** Primal's website names no one. On Nostr, the account **miljan**, whose address `miljan@primal.net` is verified by primal.net itself (NIP-05), describes itself as "Building Primal". Added after a reader pointed it out. [Verification](https://primal.net/.well-known/nostr.json?name=miljan)
- No NIP-89 app announcement (kind 31990) was found for Primal on four large relays.

## Your keys

From its source code:

- **Web app:** login with a browser extension (NIP-07) or a remote signer (NIP-46) is supported. [Web repository](https://github.com/PrimalHQ/primal-web-app)
- **Android app:** login with Amber (NIP-55) is supported, and the code includes a remote-signer component. [Android repository](https://github.com/PrimalHQ/primal-android-app)

## Security incident: the web worm (December 2026)

- **What happened:** a note could run code inside primal.net. The web app turned Twitch links into an embedded player, but the check that recognised them was not anchored at the start, so a link of the form `javascript:…//HTTPs://player.twitch.tv/…` passed it and was used as the player's address. Just viewing such a note in the web app ran it. Reported publicly on 2026-12-10 at 02:54 UTC in [issue #253](https://github.com/PrimalHQ/primal-web-app/issues/253); the malicious note quoted there is dated 02:08 UTC the same day, while a tracker linked from Nostr ([BTCforPlebs](https://btcforplebs.com/primal-worm/)) says it had been spreading since 9 December. The downloaded script was hosted on `blossom.primal.net`, Primal's own file server.
- **What the script did**, according to two analyses posted in the issue (both say they were written with help from an LLM; one is a static reading of the script, never run): it tried to pay the attacker from any wallet reachable through Primal (saved wallet connections, or a browser wallet extension allowed on primal.net), to swap in the attacker's invoice when zapping, to publish the same link from the victim's account (signed with whatever the login allowed: a stored key, a remote signer or an extension), and to send the attacker the wallet connection strings and the private key if it was stored in the browser. [Analysis](https://github.com/PrimalHQ/primal-web-app/issues/253#issuecomment-7577217804)
- **The fix:** commit `2a5d893` ("Allow only http(s) URLs and the services' own hosts in links and embeds, sanitize zap messages last (#253)"), released as **web 3.0.133**. A Primal developer wrote in the issue at 11:53 UTC on 10 December: "Fix has been released to production. Reload all open Primal tabs." [Commit](https://github.com/PrimalHQ/primal-web-app/commit/2a5d8935abf34e8c6a8d967b1c9705288ca857c1)
- **Scope, per Primal:** replying on Nostr to a warning, Primal's account wrote: "Should clarify that this is for web only."
- **Reporting channel:** on 10 December a commenter asked for a security policy and private reporting for the repository. As of 12 December, GitHub's private vulnerability reporting is turned on; there is still no security policy file.

## Code

- Open source, **MIT** licence, in three repositories: web, Android and iOS. No tagged releases. The web app went from version 3.0.122 (last commit 2026-08-13, when this sheet was first written) to 3.0.133 on 2026-12-10.
- The Android and iOS repositories were updated the same days as the store versions; the code alone does not prove which commit each build comes from.

## Privacy: what the policy says

The policy is dated **February 21, 2024**. Among other things:

- "Primal doesn't monetize your personal information", with no advertising and no sale of personal information.
- The mobile apps collect no data beyond what is published to Nostr and the optional hosted wallet.
- **Hosted wallet:** Primal collects "the minimum amount of personal information required by law" and must share it with Strike.

## Privacy: what the stores say

- **Google Play, "Data safety":** no data shared with third parties; data collected: **photos and videos**, and **name, email address and user IDs**; data encrypted in transit; deletion can be requested.

## Privacy: what the web app does

Opened as a first-time visitor, with nothing clicked, for 8 seconds:

- **One WebSocket connection, to `cache2.primal.net`:** the web app reads Nostr through Primal's own caching service, not directly from relays. That service sees what is asked for and the visitor's IP address.
- **The browser contacted 35 other sites**, nearly all of them hosting the pictures and videos in the feed (for example `pbs.twimg.com`, `i.nostr.build`, `primaldata.s3.us-east-005.backblazeb2.com`). Each of these sites receives the visitor's IP address.
- No cookies, 3 entries in the browser's storage, and no security headers such as a Content-Security-Policy (as of 2026-10-24). **As of 2026-12-12 the web app sends a Content-Security-Policy** that only allows scripts from primal.net itself and a short list of named services (Stripe, Google and Apple sign-in, a video player).
- **YouTube videos in the feed** load YouTube's own player without a click: on 2026-12-22, with one in view, the browser also contacted youtube.com, google.com and Google's advertising hosts (doubleclick.net), and YouTube set five cookies. All of it came from inside YouTube's player; Primal set no cookies.
- **Android app:** uses Firebase Cloud Messaging (Google) for push notifications, according to its code.

## Moderation: what the terms say

The terms of service (dated **February 19, 2024**) say, among other things: [Terms](https://primal.net/terms)

- Users agree not to share content that is "obscene", including "pornographic material", violent images, hate speech or content harmful to minors.
- Primal may, "in our sole discretion", suspend or terminate all or part of its services or an account, "with or without reason" and with or without notice.
- The terms never mention relays, so they do not say how this applies to content stored on relays Primal does not run.

## Where the sources differ

- **Company:** the terms describe Primal Systems Inc. as "an Ontario corporation"; the website and the policy give Doral, Florida (US).
- Google Play lists photos, videos, name, email and user IDs as collected; the policy says the mobile apps collect nothing beyond what is published to Nostr and the hosted wallet. The policy is two and a half years older than the current apps.

## What could not be checked

- Which commits the store versions were built from.
- What `cache2.primal.net` keeps about requests and for how long (the policy does not mention the caching service).
- The App Store privacy label (Apple's API does not return it).
- How many accounts the worm reached, and how much was taken: neither Primal nor the issue gives a figure.
- Whether the mobile apps could be reached the same way, beyond Primal's statement that the problem was web only.

## Sources

- App Store: https://apps.apple.com/us/app/primal/id1673134518
- Google Play: https://play.google.com/store/apps/details?id=net.primal.android (and its Data safety page)
- Repositories: https://github.com/PrimalHQ/primal-web-app, https://github.com/PrimalHQ/primal-android-app, https://github.com/PrimalHQ/primal-ios-app
- Privacy policy: https://primal.net/privacy (copy of 2026-10-24 in `data/primal/`)
- Terms of service: https://primal.net/terms (copy of 2026-11-08 in `data/primal/`)
- Issue #253 and the fix: https://github.com/PrimalHQ/primal-web-app/issues/253, https://github.com/PrimalHQ/primal-web-app/commit/2a5d8935abf34e8c6a8d967b1c9705288ca857c1 (copy of the issue, the fix and the web app's headers as of 2026-12-12 in `data/primal/2026-12-12-incident.json`)
- Collected data: `data/primal/2026-10-24.json` and `data/primal/2026-12-22.json` in the Nostr Scrutiny repository

# Quill — Nostr Scrutiny fact sheet

*Checked on 2026-10-25 (updated 2026-11-19, 2026-12-22 and 2026-12-28). Facts and sources only: no score, no verdict.*
*Disclosure: Quill is made by the same person who publishes Nostr Scrutiny. It goes through exactly the same checks as any other client.*

**What it is:** a text-first Nostr client that runs in the browser and can be installed as a web app (PWA). No App Store or Google Play listing. [quill.hivescope.xyz](https://quill.hivescope.xyz)

## Who is behind it

- Published by an individual, not a company: the GitHub account **rzazo24**, who also runs the relay `relay.hivescope.xyz`. [Repository](https://github.com/rzazo24/quill)
- There is no company and no terms of service. A privacy policy was published on 2026-10-24, after the first version of this sheet pointed out it had none; it gives the author's npub as the contact. [Privacy policy](https://quill.hivescope.xyz/privacy.html)
- No NIP-89 app announcement (kind 31990) was found for Quill on four large relays.

## Your keys

- Quill never asks for a private key (nsec). Reading only needs a public key (npub); the login form refuses an nsec. [Source code](https://github.com/rzazo24/quill)
- Writing goes through a remote signer (NIP-46: Amber, Primal, Clave or your own bunker) or, since 2026-10-25, a browser extension (NIP-07, such as Alby or nos2x). The signer or extension holds the key and signs; Quill checks each event against its own policy before asking, and checks what comes back. [In-app help](https://quill.hivescope.xyz/#/help)

## Your notes

- **"Your notes, safe"** (Settings): asks each of the reader's relays which of their notes it holds, re-sends the missing ones unchanged, and saves a file with everything found (notes, articles, profile and lists). Since 2026-10-26 that file can be loaded back: only events validly signed by the logged-in account are re-sent, unchanged. Deletions are sent last; afterwards each relay is asked which of the accepted events it really serves (notes by id; a profile, list or article by its slot, since a relay keeps only the newest version), and what did not land can be downloaded as a file to load again. [Source code](https://github.com/rzazo24/quill/blob/main/src/data/rescue.ts)

## Code

- Open source, **MIT** licence. Last commit: 2026-12-28.
- No tagged releases. The site is deployed by its author from that repository; from the outside there is no way to prove that what the server sends is exactly a given commit.

## Privacy: what the policy says

The policy (dated 2026-12-22) says, among other things, that Quill never sees the private key; settings, drafts, saved notes and wallet connections stay in the browser; the web server keeps no access log; the picture proxy keeps small copies for 7 days and logs only the site of a picture that fails; the Pick of the day is made by Claude from public notes without data about the reader; Quill sets no cookies and uses no analytics; and photos, off by default, go from the browser to a Blossom server, never to Quill's. It also says that relay.hivescope.xyz, one of the default relays, is run by the same person. Since the 2026-12-06 version it also describes the two items marked with that date below. A paragraph added on 2026-12-22 (the page kept its old date, 2026-12-06, until 2026-12-28) says that Quill also keeps in the browser public profiles and follow lists already read from the relays; they are deleted on signing out, and any unused for 30 days are deleted too.

## Privacy: what the web app does

Opened as a first-time visitor, with nothing clicked, for 8 seconds:

- **No third-party scripts, trackers, analytics or cookies.** All requests went to `quill.hivescope.xyz` itself, and nothing was stored in the browser.
- **WebSocket connections to 7 Nostr relays:** relay.hivescope.xyz, relay.primal.net, relay.damus.io, nos.lol, nostr.mom, nostr.oxtr.dev, nostr.bitcoiner.social. These relays see the visitor's IP address and what is asked for.
- **Default relays changed on 2026-11-13, 2026-11-14 and 2026-11-18:** nos.lol and nostr.mom were taken out and then put back, relay.damus.io was added and then replaced by relay.ditto.pub, and nostr.oxtr.dev was replaced by offchain.pub, so the default list is now relay.hivescope.xyz, relay.primal.net, nostr.bitcoiner.social, relay.ditto.pub, nos.lol, nostr.mom and offchain.pub (the connections above were observed on 2026-10-25; on 2026-12-22 they were these seven). [Source code](https://github.com/rzazo24/quill/blob/main/src/net/fetcher.ts)
- **Security headers:** a strict Content-Security-Policy (only its own scripts and styles), no referrer sent to other sites, and camera, microphone, location and payment turned off.

From its source code and server configuration (not visible to a visitor):

- **Profile pictures** of people you follow are off by default. When turned on, Quill's server fetches each picture and sends back a small copy, so the picture's site sees the server's address instead of yours. The server therefore sees which pictures are requested.
- **"Pick of the day":** a daily selection of notes chosen by an AI model (Claude) on the server, from public notes. The selection is a public file; the reader's own data is not sent to the AI.
- **The client tag:** notes written with Quill carry a public `["client","Quill"]` tag by default (NIP-89); it can be turned off in Settings. Since 2026-11-12 reactions never carry it (before, they did by default). [Source code](https://github.com/rzazo24/quill/blob/main/src/sign/policy.ts)
- **Server logs:** the web server configuration has no access log set up. [Server config](https://github.com/rzazo24/quill/blob/main/deploy/quill.caddy.template)
- **Zaps:** a wallet connection (Nostr Wallet Connect) is kept only in the browser of the device.
- **Photos (since 2026-10-31, off by default):** when turned on, a photo is redrawn in the browser (which drops camera metadata such as location) and uploaded from the browser to a Blossom server from the writer's own list, or one they chose; Quill's server does not receive it. The Blossom server sees the IP address and the photo. [Source code](https://github.com/rzazo24/quill/blob/main/src/core/blossom.ts)

- **Translation (since 2026-11-15, off by default):** with the reader's own key from an AI provider (presets for DeepSeek, OpenAI, OpenRouter and Mistral, or any compatible one, https only), a note, or the reader's draft before publishing, is sent from the browser straight to that provider; Quill asks before the first one, the key stays on the device and there is a limit of 50 translations a day per device. Quill's server does not see the text. [Source code](https://github.com/rzazo24/quill/blob/main/src/core/translate.ts)
- **Delivery checks (since 2026-11-15):** after publishing, Quill asks each relay for the event by id over the next day and re-sends the same signed event to any relay that does not have it. The list is kept on the device. [Source code](https://github.com/rzazo24/quill/blob/main/src/net/delivery.ts)

- **Replies, mentions and reactions (in the policy since 2026-12-06)** also go to up to 2 of the relays where each person they name reads, a setting that is on by default when the reader can publish. Those relays see the IP address too.
- **"Check my relays" (since 2026-12-06, only when tapped):** asks each of the reader's relays for its public description over the web and sends it a throwaway event that is not stored, signed by a key made for that test.

## What could not be checked

- That the files served match the published source exactly (there are no reproducible builds or signed releases).
- What the operator's server does beyond the published configuration.

## Sources

- Repository: https://github.com/rzazo24/quill
- Web app: https://quill.hivescope.xyz
- Privacy policy: https://quill.hivescope.xyz/privacy.html (copies up to 2026-12-28 in `data/quill/`)
- Collected data: `data/quill/2026-10-25.json`, `data/quill/2026-12-22.json` and `data/quill/2026-12-28.json` in the Nostr Scrutiny repository

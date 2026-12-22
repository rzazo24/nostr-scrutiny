# Nostrich — Nostr Scrutiny fact sheet

*Checked on 2026-10-24 (updated 2026-11-19 and 2026-12-22). Facts and sources only: no score, no verdict.*

**What it is:** a Nostr client for the web, iPhone/iPad, Android and Mac, with a marketplace, chat, "Spaces" and paid zap campaigns. [nostrich.org](https://nostrich.org)

## Who is behind it

- **App Store:** sold by **RHXO Technology, LLC**; first released 2026-09-23, version 1.2.5 as of 2026-12-22. [App Store](https://apps.apple.com/us/app/nostrich-nostr-client/id6807898323)
- **Google Play:** developer **RHXO TECHNOLOGY LLC**, with a postal address in Jersey City, New Jersey (US) and the contact address info@rhxo.com. [Google Play](https://play.google.com/store/apps/details?id=org.nostrich.app)
- **Privacy policy:** names a different entity as operator: **RHXO, Inc., a Delaware corporation**, which it calls the controller of the data its servers hold. [Privacy policy](https://nostrich.org/privacy)
- **On Nostr**, the account "nostrich" says RHXO stands for "Reserve Holdings Exclusively Orange", describes itself as a Bitcoin-native company and says it plans to seek a public listing, subject to the SEC. [Note](https://njump.me/nevent1qvzqqqqqqypzpunng8mv78n6hhufgdezgcej7k8708yeyh2gnljewgvqzuc54h7nqyvhwumn8ghj7un9d3shjtngd9mx2umrdacx2tnc09aqz9nhwden5te0wfjkccte9ec8y6tdv9kzumn9wsqzqmh720zeqyl5mm4a79htcs2hzst7v229cj6yyju3mtec8m97569adtpdyq)
- No NIP-89 app announcement (kind 31990) was found for Nostrich on four large relays.

## Your keys

According to its privacy policy:

- Keys are stored on the device: the iOS Keychain, the Android Keystore, or the browser's storage on the web. The private key is not sent to its servers.
- A remote signer can be used instead; then Nostrich does not receive the private key.

## Code

- The policy calls Nostrich free and open source. The GitHub account **nostrichOS** (created 2026-09-02) has a repository `nostrich-client` under the **MIT** licence. [Repository](https://github.com/nostrichOS/nostrich-client)
- Its **last commit is of 2026-11-03**; Google Play was updated on 2026-11-08 (checked 2026-12-22). When this sheet was first written the last commit was of 2026-09-24, a month behind the store versions. No tagged releases, so the published code still cannot be matched to the apps in the stores.

## Privacy: what the stores say

- **Google Play, "Data safety":** "The developer says that this app doesn't collect or share any user data": no data shared, no data collected.

## Privacy: what the policy says

The policy (dated 2026-10-23) describes server-side processing, among other things:

- **Zap campaigns:** advertisers pay to send zaps with a message to people who posted recently. For this, Nostrich keeps an index of public notes from about the last week, with each author's Lightning address and an "Activity score" calculated from public Nostr data. This covers authors on Nostr in general, not only Nostrich users. Everyone is included unless they turn on "Don't include me in zap campaigns" in Nostrich's settings; that choice is kept with the public key, even after deleting other data.
- **Marketplace:** listings are described and sorted with large language models (LLMs), and sellers get an Activity score.
- **LLMs** also translate and summarise on request (the policy says the text is not stored), check custom @nostrich.org names, describe public content such as custom emoji, and write a bot's replies to public notes.
- **Images (changed by 2026-12-22):** the policy now says Nostrich "does not copy, resize or store anyone's photos or videos" and that the device loads each image directly from where it was published, so those sites see the visitor's IP address. Until then (copy of 2026-11-19) it described an image optimisation service run for Nostrich, with copies cached for up to a year and checked against lists of known child sexual abuse material.
- **Push notifications** use Apple's and Google's services and store registration data, including a one-way hash of muted keys.
- **Server logs** may record IP addresses and similar technical data "for security, reliability and abuse prevention".

## Privacy: what the web app does

Opened as a first-time visitor, with nothing clicked, for 8 seconds:

- **No analytics or advertising trackers were seen.** One first-party cookie (`nostrich_lang`) and 17 entries in the browser's storage, all named `nostrich:`.
- **The browser contacted 35 other sites**, nearly all of them hosting profile pictures and media of people in the feed (for example `pbs.twimg.com`, `i.nostr.build`, `blossom.primal.net`, `files.catbox.moe`). Each of these sites receives the visitor's IP address.
- **WebSocket connections to 8 Nostr services:** relay.primal.net, relay.damus.io, nos.lol, nostr.mom, nostr.oxtr.dev, nostr.bitcoiner.social, directory.yabu.me and profiles.nostr1.com.
- **Security headers:** no restrictive Content-Security-Policy (only `upgrade-insecure-requests`), no HSTS header on the page; camera and microphone are allowed for the page itself and for `cornychat.com`.

## Moderation: what the terms say

The terms of service (dated **2026-10-19**) say, among other things: [Terms](https://nostrich.org/terms)

- Nostrich "cannot delete content from relays we do not run"; what it decides is what Nostrich shows and which of its services someone may use, with automated tools and manual review.
- If it believes someone broke the terms, it may, without notice, hide content or accounts from its trending, discovery, search and suggestion lists, filter spam, stop services it runs for them (push notifications, an @nostrich.org address, campaigns, scheduled posts), and report content to the authorities.
- The acceptable-use list does not name adult content as such, but the terms say Nostrich "has no tolerance for objectionable content or abusive users". Adult content is banned outright in its Marketplace.
- Users can mute accounts, words and hashtags; reports go to an email address.

## Moderation: what the code shows

From the published code (commit `d696d78`, 2026-11-03): [spam-rules.ts](https://github.com/nostrichOS/nostrich-client/blob/d696d78bccb9372836c8713aa5f96039467a7039/packages/nostr/src/spam-rules.ts)

- **Three hand-kept lists of accounts:** `SUPPRESSED` ("accounts that do not exist in this client": everything from them is dropped, including notes, reactions, zaps and notifications), `BLOCKED` (kept out of discovery, trending and notifications, and marked as suspect) and `NOT_TRENDING` (kept off the charts only).
- **In the published code each list holds only a placeholder** (a made-up key with the note "Example entry, replace with a real one"). So the code shows how the lists work, but not who is on them in the apps people install.
- **A filter on names:** an account whose display name, name or NIP-05 contains a word from a fixed list (such as porn, nsfw, onlyfans, escort or xxx) is left out of the lists Nostrich puts together. Notes tagged #nsfw, #porn or #xxx are never promoted.


## Where the sources differ

- The Google Play listing says the app collects no data. The privacy policy describes indexes, Activity scores, campaign and payout records, push registrations and server logs. Part of this concerns public Nostr data rather than data taken from the device, which may be why it is not declared in the store; the store label does not mention it either way.
- The stores name RHXO Technology LLC; the privacy policy names RHXO, Inc. (Delaware) as operator.
- The lists of hidden accounts in the published code hold only placeholders, so the code alone cannot show which accounts the installed apps hide.
- **The policy changed without a new date.** The copy of 2026-11-19 still says 2026-10-23 but has a new section, "Open Source Software and Privacy": the published code "may be incomplete, outdated, or different from the software we operate" and "should not be considered a complete representation of our data practices"; the production apps "may include proprietary components [...] not available in our public repositories"; and Nostrich is "not obligated to publish, maintain, or update" its code and may make components proprietary. The copy of 2026-12-22, with the images section replaced (see above), **still says 2026-10-23**.
- **Images:** the published code (commit `d696d78`, 2026-11-03) still has the server route that fetches and resizes profile pictures (`/api/pfp`), which the policy now rules out. On a visit on 2026-12-22 the website did not use it for the pictures shown.

## What could not be checked

- Whether the apps in the stores are built from the published code (there are no tagged releases).
- What the servers actually store and for how long, beyond what the policy says.
- Which accounts are on the hidden-account lists in the apps people install.
- The iPhone app's privacy label (Apple's API does not return it).

## Sources

- Website and policy: https://nostrich.org, https://nostrich.org/privacy (copies of 2026-10-24, 2026-11-19 and 2026-12-22 in `data/nostrich/`)
- Terms of service: https://nostrich.org/terms (copy of 2026-11-08 in `data/nostrich/`)
- App Store: https://apps.apple.com/us/app/nostrich-nostr-client/id6807898323
- Google Play: https://play.google.com/store/apps/details?id=org.nostrich.app (and its Data safety page)
- Repository: https://github.com/nostrichOS/nostrich-client
- Collected data: `data/nostrich/2026-10-24.json` and `data/nostrich/2026-12-22.json` in the Nostr Scrutiny repository

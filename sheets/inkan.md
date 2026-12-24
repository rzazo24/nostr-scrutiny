# Inkan — Nostr Scrutiny fact sheet

*Checked on 2026-12-21, at its author's invitation (NIP-89 line corrected 2026-12-24). Facts and sources only: no score, no verdict.*

**What it is:** a Nostr web client at [www.inkan.cc](https://www.inkan.cc) built on [Jumble](jumble.html), whose own addition is **identities that can rotate keys**: a master key delegates signing to other keys through an Ethereum contract, so a leaked signing key can be revoked and replaced without losing the account, and events carry Bitcoin timestamps (OpenTimestamps). Other clients see these identities only if they implement the same rules, proposed as a NIP. [NIP proposal, PR #2578](https://github.com/nostr-protocol/nips/pull/2578)

## Who is behind it

- **Not named:** the terms and privacy notice speak of "the operator of www.inkan.cc", with contact@inkan.cc. The terms are governed by California law, with courts in San Francisco. The author posts on Nostr as "inkan".
- A NIP-89 app announcement (kind 31990) was found, published 2026-08-21, for the web, signed by Inkan's own account. It was on relay.ditto.pub and relay.primal.net. *(Corrected on 2026-12-24: an earlier check missed it.)*

## Your keys

- **Ways in:** a browser extension (NIP-07), a remote signer (NIP-46), or a public key alone to read. **A private key cannot be pasted in:** the build checked first (`7b8b8a0`) still had Jumble's pasted-key login in its script, kept unencrypted unless a password was set, though nothing led to it; the author removed it on 2026-12-21 after this sheet, and the build served now (`98af6bc`) has none of it. Creating a plain new account is switched off.
- **Inkan identities** are made with a **Management Utility** meant to run on an offline computer: it produces a master key, intermediate keys and a signing key, and only the signing key goes to the online browser. The site also offers a **"toy identity"** generated in the browser, which the app itself says to "treat as already compromised" and use only to try Inkan.
- Recording a delegation on Ethereum costs a transaction fee. The operator offers to pay it ("sponsored" transactions) on request, reviewed by hand.

## The Ethereum contract

- **Verified on Etherscan with an exact match** to its published source: contract `Inkan` at `0x385C0A272b1f44687cb360557b25827bD7CdB7eb`, Solidity 0.8.27, created in May 2026. **No proxy, so it cannot be upgraded**, and **no owner or admin functions**: its functions create delegation, revocation and permanent-invalidation records, checked against the keys' own signatures. No licence is declared and no audit is listed. This sheet reports what Etherscan shows; the contract was not audited here. [Etherscan](https://etherscan.io/address/0x385C0A272b1f44687cb360557b25827bD7CdB7eb#code)
- The app checks delegations against an Ethereum archive it downloads from the site and verifies in the browser, and asks public Ethereum nodes (nownodes.io, onfinality.io, publicnode.com) when needed.

## Code

- **No public code repository.** The app's About page says it "is based on the open-source project Jumble, which is licensed under the MIT License"; no licence for Inkan's own code was found. The site serves version **0.0.2** (build `7b8b8a0` when checked, `98af6bc` after the change above), so the facts here come from the scripts it serves. Downloadable "Experimental Software" (the Management Utility and related scripts) is offered from the site.
- **No analytics or crash-reporting library** was found in the served script.
- **No security audit was found**, for the app or the contract.

## Privacy: what the website does

Opened as a first-time visitor, with nothing clicked, for 8 seconds:

- **Bitcoin block data from mempool.space and blockstream.info**, used to check timestamps, before any login. Both see the visitor's IP address.
- No relay connections yet and no cookies. Browser storage holds only settings (language, relay sets, what kinds to show).
- **Security headers:** HSTS, `X-Frame-Options: DENY` and a referrer policy; **no Content-Security-Policy.**

From the code: like Jumble, it loads each relay's and website's icon from `https://{hostname}/favicon.ico`, and uses Jumble's trust-score server (fayan.jumble.social).

## Privacy: what the policy says

The privacy notice (effective **2026-09-30**) is shown inside the app, under Settings → About. It is detailed:

- The operator's servers keep **ordinary technical logs** of requests: IP address, time, request and browser details.
- **Inkan Relay** (relay.inkan.cc): access must be applied for, with the terms signed by your key. The operator may add **Bitcoin timestamps** to events stored there, which "cannot be removed", and is "not obliged to act on deletion requests", including Nostr ones.
- **AI search** (ai.inkan.cc): your conversation and public key are forwarded to the model provider, **currently DeepInfra running DeepSeek-V4.1-Flash**. The operator keeps usage records per conversation round and per key (times, token counts, costs).
- The operator assumes "no obligation of confidentiality" for the information it holds.

## What could not be checked

- The source code of Inkan's own parts, and whether it matches what the site serves (there is no repository to compare).
- The Management Utility and other downloadable software.
- What the operator's servers actually keep, beyond what the notice says.

## Sources

- Website: https://www.inkan.cc (visited 2026-12-21); its main script `assets/main-Cdzekw3y.js` (About text, terms, privacy notice, settings, account storage), and `assets/main-Bck0N1-S.js` (build `98af6bc`, sign-in types)
- Etherscan: https://etherscan.io/address/0x385C0A272b1f44687cb360557b25827bD7CdB7eb (visited 2026-12-21)
- NIP proposal: https://github.com/nostr-protocol/nips/pull/2578
- Privacy notice text extracted from the script: `data/inkan/2026-12-21-privacy-notice.txt`
- Collected data: `data/inkan/2026-12-21.json` and `data/inkan/2026-12-21-live.json` in the Nostr Scrutiny repository
- NIP-89 announcements, checked again on 2026-12-24: `data/nip89-2026-12-24.json` in the Nostr Scrutiny repository

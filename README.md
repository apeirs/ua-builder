# Unified Address Builder

Choose which receivers your Zcash unified address carries, or combine separate addresses into one. Everything is built locally in the browser; nothing is sent anywhere.

**Live demo:** https://apeirs.github.io/ua-builder/ (dark mode: append `#dark`)

- Paste a unified address (`u1`, or ZIP 316 revision 2 `zu1`/`tu1`) and untick the transparent receiver: you get a shielded-only address that still pays the same wallet, because its shielded receivers are unchanged
- Or paste several addresses, one per line (`t1`, `t3`, `zs1`, `u1`), and combine their receivers into one unified address
- Outputs a revision 0 `u1` address (accepted by every wallet that supports unified addresses) plus the revision 2 form: `zu1` when there is no transparent receiver, `tu1` when there is one. Not every wallet reads `zu1` yet
- Mainnet and testnet; expiry metadata and unknown typecodes are kept as set by the wallet; TEX and Sprout addresses, conflicting receivers and typos (bad checksums) are refused

Why: users asked for unified addresses without a transparent receiver in the forum threads [Let's remove t-addresses from UAs](https://forum.zcashcommunity.com/t/lets-remove-t-addresses-from-uas/51234) and [Unified Addresses Composition](https://forum.zcashcommunity.com/t/unified-addresses-composition/51024). ZIP 316 revision 2 added the `zu`/`tu` prefixes for exactly this, so a shielded-only address is visible from its prefix.

Tested against the official [zcash-test-vectors](https://github.com/zcash/zcash-test-vectors) (F4Jumble, unified addresses revision 0 and revision 2, ZIP 320 transparent bytes) and the `zcash_address` encoding strings from librustzcash, byte-exact decode and re-encode, plus rejection cases: `npm test` (180 tests).

Built as a drop-in tab for the ZecHub wiki `/tools` page: `UnifiedAddressBuilder.tsx` (React + Tailwind), `unifiedAddress.ts` (encoder/decoder) and `f4jumble.ts`. Dependencies: `@noble/hashes`, `bech32`. Demo: `npm install && npm run demo`, then open `demo/index.html`.

| Drop the transparent receiver | Keep it (rev 2 `tu1`) | Combine t1 + zs1 |
|---|---|---|
| ![](screenshots/ua-builder-strip-transparent-dark.png) | ![](screenshots/ua-builder-keep-transparent-light.png) | ![](screenshots/ua-builder-combine-t1-zs1-dark.png) |

MIT licensed.

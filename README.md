# Bitcoin Price Call — One Number, One Case

[![Bounty](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![Rank](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/cocolats18-svg/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78-entry/rank.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![Reward](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/cocolats18-svg/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78-entry/reward.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)

A single definite Bitcoin price forecast for 21:00 WIB (14:00 UTC) on 5 December 2026, with the reasoning behind it in one tight text: BTC/USD at $92,000, because Bitcoin is range-bound with $90,000 support holding and $95,000 capping rallies, so price drifts near the middle of that range into the weekend — and a clean break above $95,000 would void the call.

`main.ts` (Node 22, standard library only) writes the forecast to `entry.txt` deterministically: two runs produce byte-identical output.

Run it:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Referral: https://make.fun/r/8z4pvdk9

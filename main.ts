// Bitcoin Price Call: One Number, One Case
// Writes a single 1-280 character forecast to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt): one definite BTC/USD price for 21:00 WIB
// (14:00 UTC) on 5 December 2026, plus the reasoning behind it.
//
// No live market feed is available to this program, so the forecast reasons
// from market structure in general terms (round-number support/resistance,
// range behaviour) rather than claiming any specific current quote. The call
// sits just below the middle of the $90,000-$95,000 range: support holds and
// rallies stall at the top of the range, so price drifts near mid-range
// into the weekend, with weak momentum keeping it under the midpoint.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const forecast =
  "BTC/USD: $92,000 at 21:00 WIB on 5 Dec 2026. Bitcoin is range-bound: $90,000 support keeps holding while $95,000 caps every rally, so price drifts near mid-range into the weekend. A clean break above $95,000 voids this call.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), forecast, "utf8");

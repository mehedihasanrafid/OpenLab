# OL-02 Universal Converter

The existing `/labs/converter` route hosts the converter. Run the app separately with `npm run dev -- --host 127.0.0.1 --port 5182 --strictPort` and open `http://127.0.0.1:5182/labs/converter`. The core calculations use local definitions and do not fetch conversion data.

## Definitions and scope

The registry in `conversions.ts` uses the [BIPM SI Brochure, ninth edition](https://www.bipm.org/en/si-brochure-9), [NIST SP 811, Appendix B](https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors), and [NIST SI and binary prefixes](https://www.nist.gov/pml/owm/metric-si-prefixes), as referenced in the module proposal. Length uses the international foot and mile; mass uses the avoirdupois pound and ounce; volume uses the US liquid gallon. Days and weeks are fixed durations. Storage distinguishes decimal and binary byte prefixes. Temperature conversions are for absolute temperatures, with a lower bound of absolute zero.

Results are rounded to 10 significant digits for display; the swap control uses the unformatted computed value. Calculations use IEEE 754 JavaScript numbers, so they are approximate and do not provide arbitrary precision. Very large or small values outside the representable range are rejected. Input accepts signed decimal and scientific notation with a period as the decimal separator. Currency, region-dependent land units, temperature differences, advanced precision controls, and the broader proposal's batch, history, and reference workspaces are not included.

## Checks

A lightweight module-only TypeScript check can be run with:

```sh
./node_modules/.bin/tsc --noEmit --strict --skipLibCheck --target ES2020 --module ESNext --moduleResolution bundler --jsx react-jsx --allowSyntheticDefaultImports src/modules/converter/index.tsx src/modules/converter/conversions.ts src/modules/converter/conversions.test.ts
```

For known-answer checks, compile `conversions.ts` and `conversions.test.ts` as CommonJS into a temporary directory outside this ESM package, then run the emitted test with Node. The checks cover each category, temperature offsets and bounds, decimal and binary storage, and malformed input.

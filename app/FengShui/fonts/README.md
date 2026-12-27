# FengShui route-local fonts

The owner approved Cormorant Garamond for display type and DM Sans for body and contact numbers on 27 December 2026. Both are published under the SIL Open Font License 1.1 (see the separate retained notices).

- Cormorant Garamond: [Google Fonts upstream](https://github.com/google/fonts/tree/main/ofl/cormorantgaramond), source TTF Git blob `d992a83ce525c330fad3a19087746bcb2dc038ee`.
- DM Sans: [Google Fonts upstream](https://github.com/google/fonts/tree/main/ofl/dmsans), source TTF Git blob `c672f98060af9b2c85fca704ebd5ad9a8717c1df`.

Derived using FontTools 4.57.0: subset the original variable fonts to Latin (U+0020–024F, U+1E00–1EFF), general punctuation (U+2000–206F), currency symbols (U+20A0–20CF), minus and zero-width no-break space; retain all layout features, variable axes and name records; encode WOFF2. Cormorant Garamond includes U+20B1 (Philippine peso). DM Sans has the ten digits but does not include U+20B1; system fallback covers that symbol within body text. The price line uses Cormorant Garamond directly. No fetch to Google at build or in visitor browsers. These fonts are scoped to the reading page with `next/font/local`.

Current WOFF2 sizes: 106,900 bytes and 79,340 bytes before transport. The source fonts retain the original OFL notices. No separate package/dependency or global font declaration.

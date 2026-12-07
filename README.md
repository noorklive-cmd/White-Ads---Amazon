# White Ads — transparent Amazon US picks

An independent storefront project for transparent, curated recommendations of products listed on Amazon.com. Initial operating assumption: **Amazon Associates / affiliate curation**, not inventory resale. Every commercial link must be identified as an ad/paid link; the site must clearly state that qualifying purchases may earn a commission. Amazon prices and availability must come from authorized Amazon content/services or be omitted.

## Product research starter

The first category hypothesis carried from the initial research is a dog-entry/mud-mat product opportunity. This is a research candidate, not an endorsement or inventory decision. The research memo is in `docs/product-research.md`.

## Local preview

Run `npm install` and `npm run dev`. The default catalogue contains no live products, affiliate tag, prices, ratings or buyable links. Add an approved item only after its US listing, terms, disclosure and data source are verified.

## Operating rules

- Do not scrape Amazon pages or hard-code prices/availability/review counts.
- Do not create fake testimonials, stock urgency, discounts, or personal-use claims.
- Keep a disclosure next to each affiliate CTA and on the site: “As an Amazon Associate I earn from qualifying purchases.”
- Use Amazon's currently supported Creators API / approved data sources; PA-API 5.0 has been deprecated.
- Product tiles must distinguish editorial selection from paid placement and show a source link to Amazon.com.
- Do not send ads directly to Amazon in ways prohibited by the Associates rules; verify current program terms before campaign launch.

## Roadmap

1. Confirm the US Associates account, permitted channels, and eligibility.
2. Select a tight category from current Amazon first-party demand data.
3. Add approved products and generated tracking links; no secrets in frontend code.
4. Connect permitted product data to a server-side adapter and cache within policy.
5. Instrument consent-aware analytics and a weekly metrics review.
6. Test landing message, category navigation, editorial explanation, and mobile CTA; report actual sample sizes.

This project is separate from Villain Boys and has its own audience, disclosures, analytics, and content strategy.

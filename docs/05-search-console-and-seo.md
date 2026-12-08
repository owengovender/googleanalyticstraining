# 5. Search Console and technical SEO

## Google Search Console setup
1. Add the correct Domain property where possible, or a URL-prefix property where needed.
2. Verify ownership using an approved method.
3. Confirm canonical host and HTTPS behaviour.
4. Submit the sitemap index or primary sitemap.
5. Review Page indexing, Sitemaps, Core Web Vitals and relevant enhancement reports.
6. Use URL Inspection for representative important URLs.
7. Review the Performance report by query, page, country, device, search appearance and date.
8. Record changes and anomalies; do not assume every fluctuation is caused by a site change.

## Search Console vs GA4
- Search Console measures Google Search performance and indexing-related information.
- GA4 measures on-site/app behaviour and configured outcomes.
- Their metrics and processing differ. Clicks and sessions will not match exactly.

## Technical SEO audit
Check:
- HTTP status and redirect chains.
- HTTPS and canonical URLs.
- Robots directives and robots.txt.
- XML sitemap validity and canonical URL consistency.
- Indexability and accidental `noindex`.
- Internal links and orphan pages.
- Duplicate titles, descriptions and content.
- Heading structure and semantic HTML.
- Image alt text and image performance.
- Structured data validity and policy compliance.
- Mobile usability and Core Web Vitals.
- JavaScript rendering and crawlable links.
- 404s, soft 404s and broken resources.

## Sitemap rules
Include canonical, indexable URLs intended for search. Keep `lastmod` accurate. Do not submit multiple contradictory sitemap versions. A sitemap is a discovery hint, not an indexing guarantee.

## Robots.txt
Robots.txt controls crawler access; it is not a privacy or security mechanism. Do not use it to protect confidential files. Use authentication and access controls for private content.

## Structured data
Use the schema type that accurately describes visible page content. Validate syntax and eligibility with Google's Rich Results Test and Schema Markup Validator. Valid structured data does not guarantee rich results.

## Technical file inventory
The wider OGCS discoverability standard may include:
- `robots.txt`
- `sitemap.xml` and sitemap index/child sitemaps
- `llms.txt` / `llms-full.txt` as optional, emerging conventions (not a Google ranking requirement)
- `security.txt`
- `humans.txt`
- `site.webmanifest`
- RSS/Atom feeds where publishing workflows require them
- `ads.txt` / `app-ads.txt` only where applicable to advertising inventory
- `sellers.json` only for relevant advertising ecosystem participants

Do not publish irrelevant files merely to complete a checklist. Every file needs a defined purpose and owner.

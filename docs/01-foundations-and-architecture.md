# 1. Digital measurement foundations and architecture

## The measurement chain

**Business objective → user journey → measurable interaction → event → analytics report → insight → action → outcome.**

Analytics should answer business questions, not merely produce traffic counts.

### Core distinctions

- **GA4:** measures events and user interactions on a website/app.
- **GTM:** manages deployment of tags and triggers; it is not an analytics database.
- **Google Search Console:** reports Google's search visibility and search-related technical signals; it is not a full web analytics platform.
- **Google Ads:** measures paid campaign delivery and conversions when configured.
- **Looker Studio or another BI tool:** visualises data from supported sources; dashboards do not fix bad collection.
- **SEO:** improves the ability of search engines to crawl, understand and surface useful content.
- **AEO/GEO/AIO/LLMO:** emerging practice areas focused on answer engines, generative search and AI-mediated discovery. Their terminology and methods are not fully standardised.

## Measurement planning questions

For every website, document:
1. What business outcome matters?
2. Which audience and journey are in scope?
3. What action represents a qualified outcome?
4. Which interactions are useful leading indicators?
5. What source system owns each metric?
6. What consent, retention and access controls apply?
7. Who reviews the data and how often?

## KPI tree example

Business objective: increase qualified service enquiries.

- Outcome KPI: qualified enquiries.
- Conversion KPIs: enquiry form success, click-to-call, booking request.
- Journey indicators: service page views, CTA clicks, form starts.
- Acquisition diagnostics: organic sessions, paid sessions, referral sessions.
- Search diagnostics: impressions, clicks, CTR, average position, indexed pages.
- Experience diagnostics: landing page engagement, mobile usability, page performance.

Do not equate a button click with a completed lead. Measure the successful outcome separately.

## Architecture patterns

### Recommended starter pattern
Website → consent mechanism → Google tag / GTM web container → GA4 property.

Search Console is separately verified for the domain/property and used for search performance and indexing diagnostics.

### Multi-domain design
Create a domain register first. Decide whether each site needs a separate GA4 property or whether a carefully governed shared property is justified. Separate properties usually simplify ownership, access, data separation and reporting for distinct businesses. Cross-domain measurement is only appropriate when users genuinely move between domains as part of one journey and the configuration is intentionally designed.

Never place the same Measurement ID on unrelated domains simply for convenience.

## Naming conventions
- Events: lowercase snake_case, e.g. `generate_lead`.
- Parameters: lowercase snake_case, e.g. `form_name`.
- GTM tags: `GA4 | Event | generate_lead`.
- Triggers: `Click | CTA | Contact`.
- Variables: `DLV | form_name`.
- Environments: `DEV`, `STAGING`, `PROD`.

## Data minimisation
Do not send PII or sensitive information to GA4. Use non-identifying labels and internal event IDs where necessary. Avoid placing form values, email addresses, phone numbers, account identifiers or free-text fields in URLs, page titles, event names or parameters.

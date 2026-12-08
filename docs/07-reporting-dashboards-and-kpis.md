# 7. Reporting, dashboards and KPI dictionary

## Executive reporting principles
A dashboard should answer:
1. What happened?
2. Where did it happen?
3. Why might it have happened?
4. What is the business impact?
5. What action is recommended?
6. Who owns the action and when will it be reviewed?

## Core KPI dictionary

| KPI | Definition | Source | Caution |
|---|---|---|---|
| Users | Users measured by GA4 reporting identity | GA4 | Not necessarily unique people |
| Sessions | Sessions recorded by GA4 | GA4 | Not equal to Search Console clicks |
| Engaged sessions | Sessions meeting GA4 engagement criteria | GA4 | Interpret with page purpose |
| Engagement rate | Engaged sessions / sessions | GA4 | Not a universal quality score |
| Key events | Events marked as key events | GA4 | Must reflect real outcomes |
| Lead completion rate | Successful leads / form starts | GA4 or CRM | Define deduplication and denominator |
| Organic clicks | Clicks from Google Search | Search Console | Search Console-specific scope |
| Impressions | Search appearances counted by GSC | Search Console | Position and aggregation vary |
| CTR | Clicks / impressions | Search Console | Segment by query/page/device |
| Average position | Average topmost result position | Search Console | Not a fixed rank for every user |
| Qualified lead rate | Qualified leads / total leads | CRM | Requires agreed qualification rules |
| Revenue | Recognised revenue | Finance/commerce system | GA4 is not the financial ledger |

## Dashboard pages
1. Executive overview: outcomes, trends, target vs actual.
2. Acquisition: channel, campaign, landing page.
3. Search: clicks, impressions, CTR, position, queries, pages.
4. Content: landing-page engagement and key events.
5. Conversion: funnel steps and form completion.
6. Technical health: indexing, Core Web Vitals and audit issues.
7. Governance: data freshness, consent status, open defects and owners.

## Reporting cadence
- Weekly: anomalies, campaign/technical incidents and key event health.
- Monthly: performance narrative, channel trends and prioritised actions.
- Quarterly: measurement architecture, access, taxonomy and business KPI review.

## Analysis discipline
Segment before concluding. Compare equivalent date ranges and annotate releases, campaigns, seasonality, tracking changes and outages. Avoid causal claims from correlation alone.

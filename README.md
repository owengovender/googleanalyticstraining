# OGCS Google Analytics & Search Intelligence Academy

A practical, GitHub-based training and implementation project for GA4, Google Tag Manager (GTM), Google Search Console (GSC), technical SEO, AEO, GEO, AIO, LLMO, CRO, SXO, VSO, WCAG and digital performance measurement.

> **Purpose:** learn by implementing, validating, reporting and improving a real demonstration website before rolling the operating model out across OGCS business domains.

## What this repository contains

- A structured 12-week training curriculum and practical labs.
- A static demonstration website with privacy-conscious, consent-gated GA4 instrumentation.
- A reusable analytics measurement plan and event taxonomy.
- GTM and GA4 implementation guidance.
- Search Console, technical SEO and discoverability workflows.
- Dashboard/reporting specifications and KPI dictionary.
- Multi-domain rollout register and governance templates.
- Validation checklists, assessment rubrics and GitHub issue templates.

## Important implementation rules

1. **No credentials or live IDs are committed.** Replace placeholders locally or in the relevant platform UI.
2. **Do not send personal or sensitive information to GA4.** Never send names, email addresses, phone numbers, free-text form content, passwords, health data or other personally identifiable information as event parameters.
3. **Consent must be implemented for the applicable jurisdiction and business context.** The demo starts with analytics consent denied and does not load GA until consent is granted. This is a technical teaching example, not legal advice or a complete consent-management platform.
4. **Use one primary collection method per event.** Avoid firing the same event through both hard-coded `gtag.js` and GTM.
5. **Test before publishing.** Use browser developer tools, GTM Preview, GA4 DebugView and Realtime reports.
6. **Search visibility is not guaranteed.** Sitemaps, structured data and AI-readable files help discovery and interpretation but do not guarantee indexing, rankings, citations or AI answers.

## Quick start

### A. Run the demo site

Python 3 is sufficient:

```bash
cd demo-site
python -m http.server 8000
```

Open <http://localhost:8000>.

The demo uses a placeholder GA4 Measurement ID. Analytics will not load until you:
- create a GA4 property and web data stream;
- replace `G-XXXXXXXXXX` in `assets/analytics.js`;
- grant analytics consent in the demo banner.

For local testing, use a test property, never production credentials.

### B. Use this as a GitHub repository

```bash
git init
git add .
git commit -m "Initial OGCS analytics academy project"
git branch -M main
git remote add origin https://github.com/YOUR-ORG/ogcs-google-analytics-training.git
git push -u origin main
```

Enable GitHub Issues and Projects if you want to track training tasks. GitHub Pages can host the static demo, but configure the correct domain and privacy/consent experience before public deployment.

## Suggested learning sequence

1. Read `docs/00-programme-overview.md`.
2. Complete `docs/01-foundations-and-architecture.md`.
3. Work through each lab in `labs/`.
4. Implement the demo-site measurement plan.
5. Validate using `docs/08-validation-and-quality-assurance.md`.
6. Build a monthly performance report using `templates/monthly-performance-report.md`.
7. Adapt the domain register for each OGCS website.

## Repository map

| Path | Purpose |
|---|---|
| `docs/` | Training modules, implementation standards and reference guides |
| `labs/` | Hands-on exercises and acceptance criteria |
| `demo-site/` | Static practice website and consent-gated GA4 example |
| `config/` | Domain register and measurement configuration |
| `templates/` | Reusable audits, reports and implementation records |
| `.github/` | Contribution guidance and issue templates |

## Training completion standard

A learner completes the programme when they can independently:
- explain the measurement architecture;
- configure a GA4 property and GTM container;
- document a business-aligned event taxonomy;
- implement and test events without duplication;
- connect and interpret Search Console data;
- complete a technical discoverability audit;
- produce an evidence-based dashboard/report;
- recommend and prioritise measurable improvements.

## Official documentation

See `docs/11-official-reference-library.md` for maintained Google documentation links.

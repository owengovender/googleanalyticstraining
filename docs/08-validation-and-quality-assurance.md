# 8. Validation and quality assurance

## Pre-launch checklist

### Configuration
- [ ] Correct GA4 property and web stream selected.
- [ ] Correct canonical domain and stream URL.
- [ ] Correct Measurement ID in approved environment.
- [ ] GTM container installed once, if GTM is used.
- [ ] Google tag configured once.
- [ ] Enhanced measurement reviewed.
- [ ] Internal traffic approach documented.
- [ ] Consent defaults and updates tested.
- [ ] No secrets or credentials committed.

### Event QA
- [ ] Event fires at the intended moment.
- [ ] Event name follows taxonomy.
- [ ] Parameters are documented and controlled.
- [ ] Successful lead event fires only after success.
- [ ] No duplicate event delivery.
- [ ] No PII or sensitive data in payloads, URLs or titles.
- [ ] DebugView confirms expected event.
- [ ] Realtime confirms data collection.
- [ ] Key event designation is correct.

### Search QA
- [ ] Search Console ownership verified.
- [ ] Sitemap submitted and readable.
- [ ] Canonical URLs return expected status.
- [ ] Important URLs are indexable.
- [ ] Robots directives reviewed.
- [ ] Structured data validated where used.
- [ ] Mobile and accessibility checks completed.
- [ ] Core Web Vitals reviewed.

## Test matrix

| Test | Expected result | Evidence |
|---|---|---|
| First page load with analytics denied | GA tag does not initialise in this demo | Network tab / console |
| Accept analytics | Tag loads and page view can be sent | Network + DebugView |
| Navigate to service page | `view_service` once | DebugView |
| Start enquiry form | `form_start` once | DebugView |
| Submit demo form successfully | `generate_lead` once | DebugView |
| Reject analytics | Analytics remains disabled | Network + consent state |
| Refresh after rejection | Choice remains rejected for demo | Browser storage |
| Inspect event payloads | No personal form values | DebugView / network |

## Troubleshooting sequence
1. Reproduce the issue in a clean browser session.
2. Check consent state.
3. Check page source and tag installation.
4. Check GTM Preview and browser console.
5. Check network requests and blockers.
6. Check GA4 DebugView and Realtime.
7. Check filters, property/stream selection and reporting delay.
8. Record evidence, cause, fix and retest.

## Release record
Record date, domain, environment, container version, change summary, reviewer, QA results and rollback plan.

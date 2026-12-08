# 3. Google Tag Manager implementation

## GTM role
GTM is a tag deployment and governance layer. It uses tags, triggers and variables to control when measurement code runs. It does not replace GA4 or Search Console.

## Container setup
1. Create a web container for the correct domain.
2. Install the GTM container snippets according to Google's instructions.
3. Configure the Google tag using the GA4 Measurement ID.
4. Create event tags for planned events.
5. Create triggers based on data-layer events or reliable interaction conditions.
6. Preview and debug.
7. Submit a version with a descriptive change summary.
8. Publish only after approval and QA.
9. Maintain rollback and version notes.

## Prefer a data layer
Use explicit data-layer events from the website/application for business-critical interactions. CSS selectors and click text are fragile and can change when the interface is redesigned.

Example:

```javascript
window.dataLayer = window.dataLayer || [];
window.dataLayer.push({
  event: "generate_lead",
  form_name: "service_enquiry",
  service_category: "security_consulting"
});
```

Only push this event after the server or application confirms successful submission. Do not include submitted values or personal details.

## GTM event mapping
- Trigger: Custom Event equals `generate_lead`.
- Tag: GA4 Event.
- Event name: `generate_lead`.
- Parameters: `form_name`, `service_category`.
- Consent settings: ensure the tag respects the site's consent implementation.
- QA: GTM Preview, GA4 DebugView, Realtime.

## Governance
- Restrict publish permissions.
- Require review for production changes.
- Name tags, triggers and variables consistently.
- Use workspaces and versions.
- Document every production release.
- Remove unused tags only after confirming dependencies.

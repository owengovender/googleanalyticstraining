# 2. Google Analytics 4 implementation

## Setup sequence

1. Create or select the correct Google Analytics account.
2. Create a GA4 property for the relevant business/domain according to the OGCS measurement architecture.
3. Set the reporting time zone and currency deliberately. For South African businesses, confirm whether `Africa/Johannesburg` and `ZAR` are appropriate.
4. Create a Web data stream for the canonical website.
5. Record the Measurement ID in the approved configuration register; do not commit secrets or private access details.
6. Choose one deployment approach: Google tag directly, or Google Tag Manager. Avoid overlapping duplicate installations.
7. Configure enhanced measurement intentionally; review each interaction it collects.
8. Configure internal/developer traffic handling where appropriate.
9. Validate Realtime and DebugView before launch.
10. Document access owners, property purpose and review cadence.

## GA4 concepts

- **Property:** reporting and configuration boundary.
- **Data stream:** source of app/web event data.
- **Event:** recorded interaction or system occurrence.
- **Event parameter:** context attached to an event.
- **User property:** attribute describing a user; use only when appropriate, permitted and non-identifying.
- **Key event:** event identified as important to the business.
- **Dimension:** descriptive attribute used to break down reports.
- **Metric:** quantitative measurement.
- **Attribution:** rules used to assign credit to marketing touchpoints.

## Event categories
GA4 events include automatically collected events, enhanced measurement events, recommended events and custom events. Prefer Google's recommended event names when they accurately represent the interaction. Use custom events only when no suitable standard event exists.

## Suggested OGCS lead-generation events

| Event | When it fires | Key event? |
|---|---|---|
| `page_view` | Page view | No |
| `view_service` | A service detail page is viewed | No |
| `select_content` | A meaningful content/CTA selection | No |
| `form_start` | User begins a lead form | No |
| `generate_lead` | Successful lead submission is confirmed | Yes |
| `click_to_call` | Telephone link clicked | Optional |
| `click_email` | Email link clicked | Optional |
| `file_download` | Relevant resource downloaded | Optional |
| `sign_up` | Successful account/newsletter registration | Yes, if a real business outcome |

A successful `generate_lead` event must be triggered only after a confirmed success response, not merely when the submit button is clicked.

## Recommended parameters
Use only parameters that are necessary and non-identifying:
- `form_name`
- `form_type`
- `service_category`
- `content_group`
- `cta_location`
- `lead_type` (broad category only)
- `method` (for a sign-up or share method)

Register custom dimensions only when reporting needs require them. Avoid creating a custom dimension for every parameter.

## Validation
- Confirm one page view per page load (unless intentionally configured otherwise).
- Confirm event name spelling and parameter values.
- Confirm key events appear in GA4.
- Confirm no duplicate tag installation.
- Confirm internal traffic handling.
- Confirm consent defaults and updates.
- Confirm no PII is present in event payloads or page URLs.
- Compare expected test interactions with DebugView and Realtime.

## Common errors
- Treating GTM Preview success as proof that GA4 received the event.
- Marking every click as a key event.
- Duplicate Google tags.
- Firing lead events on form clicks instead of success.
- Sending personal form values in event parameters.
- Changing property time zone or currency without understanding reporting effects.

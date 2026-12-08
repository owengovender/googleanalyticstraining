# 4. Event taxonomy and measurement plan

## Measurement-plan template

For each event record:
- Business question
- User action and precise firing condition
- Event name
- Parameters
- Source implementation (GTM, Google tag, backend/offline import)
- Consent requirement
- Key event status
- QA test
- Owner
- Last reviewed date

## Starter taxonomy

| User journey stage | Event | Definition | Supporting parameters |
|---|---|---|---|
| Discover | `page_view` | Page viewed | GA4 standard context |
| Explore | `view_service` | Service page viewed | `service_category`, `content_group` |
| Evaluate | `select_content` | Meaningful CTA/content selected | `content_type`, `item_id` |
| Intent | `form_start` | Enquiry form interaction begins | `form_name` |
| Convert | `generate_lead` | Valid enquiry successfully submitted | `form_name`, `service_category` |
| Contact | `click_to_call` | Telephone link activated | `cta_location` |
| Contact | `click_email` | Email link activated | `cta_location` |
| Retain | `sign_up` | Confirmed newsletter/account registration | `method` |
| Commerce | `purchase` | Confirmed transaction | Standard ecommerce schema |

## Ecommerce
For an actual online store, use GA4's recommended ecommerce events and item schema. Do not invent revenue or send a purchase event until the transaction is confirmed. Include currency with value data. Test refunds and transaction-ID deduplication where applicable.

## Event quality rules
- One event should represent one clearly defined action.
- Use standard recommended event names where suitable.
- Do not include PII.
- Do not create event names dynamically from user input.
- Do not use event parameters as a dumping ground.
- Keep parameter values controlled and documented.
- Do not send duplicate events from both custom JavaScript and GTM.

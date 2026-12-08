# 9. OGCS multi-domain governance and rollout

## Domain register
Maintain one record per domain with:
- Business unit and accountable owner.
- Canonical domain and preferred hostname.
- Website platform and hosting owner.
- GA4 account/property/stream reference (IDs stored in controlled access register).
- GTM container reference.
- Search Console verification owner.
- Sitemap URL.
- Consent mechanism and applicable policy review.
- Primary conversion and secondary events.
- Reporting audience and cadence.
- Launch status, last audit and next review.

## Initial domain portfolio register
This is a starter register based on the domains identified in the OGCS portfolio. Confirm the final portfolio and canonical URLs before implementation.

| Business / site | Domain |
|---|---|
| OGCS | `ogcs.co.za` |
| Home and Office Security — South Africa | `homeandofficesecurity.co.za` |
| Home and Office Security — International | `homeandofficessecurity.com` |
| Secure Spaces | `securespaces.co.za` |
| Defensys | `defensys.co.za` |
| Offensive Security | `offensivesecurity.co.za` |
| RootQuest | `rootquest.co.za` |
| Owen Govender | `owengovender.co.za` |
| Solved With AI | `solvedwithai.co.za` |
| Angeliques Functions and Events | `angeliques.co.za` |
| Spiritual Souls | `spiritualsouls.co.za` |
| Angeliques Cleaning | `angeliquescleaning.co.za` |
| Beyond the Veil | `beyondtheveil.co.za` |
| Boost Beast Tuning | `boostbeast.co.za` |

The current portfolio list contains 14 domain entries; reconcile this with any earlier 12-domain scope and confirm which sites are active before provisioning accounts.

## Recommended rollout phases
1. **Inventory:** confirm live domains, owners, platforms and conversion goals.
2. **Pilot:** implement on one low-risk representative website.
3. **Validate:** complete consent, event, search and technical QA.
4. **Standardise:** freeze naming conventions, templates and release controls.
5. **Roll out:** deploy per domain with a domain-specific measurement plan.
6. **Operate:** monthly reporting, quarterly governance and annual access review.

## Property architecture decision
Do not automatically create one property per domain or one property for every domain. Decide based on business ownership, reporting boundaries, privacy, user journeys and access requirements. Document the rationale. Cross-domain tracking requires coordinated configuration and should not be used to merge unrelated user journeys.

## Access control
Use least privilege. Separate administrators, editors, analysts and read-only stakeholders. Review access quarterly and remove access when roles change.

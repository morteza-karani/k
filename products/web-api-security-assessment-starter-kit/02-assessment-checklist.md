# Web & API Security Assessment Checklist

Use this checklist only for assets and activities covered by current written authorization. Mark each item **Pass**, **Finding**, **Not applicable**, or **Not tested**. Record the evidence reference and avoid collecting unnecessary sensitive data.

## A. Engagement readiness

- [ ] Written authorization is signed or otherwise approved by an authorized representative.
- [ ] Exact in-scope hosts, paths, environments, and exclusions are recorded.
- [ ] Testing window, time zone, request limits, and source IPs are agreed.
- [ ] Client-provided test accounts and synthetic records are available where needed.
- [ ] Emergency contact and stop-work procedure are confirmed.
- [ ] Third-party services are excluded unless separately authorized.
- [ ] Evidence handling, retention, and deletion requirements are understood.

## B. Transport and browser security

- [ ] Review TLS configuration using an approved, non-disruptive method.
- [ ] Review certificate validity and hostname coverage.
- [ ] Review HTTP-to-HTTPS behavior.
- [ ] Review security headers against the application's requirements.
- [ ] Review cookie attributes: Secure, HttpOnly, and SameSite.
- [ ] Review cache behavior for pages that may contain sensitive information.
- [ ] Review cross-origin resource sharing (CORS) against the client's intended origin policy.

## C. Authentication and account lifecycle

Use only client-provided test accounts.

- [ ] Review authentication requirements for approved application areas.
- [ ] Review MFA enrollment and enforcement for designated test users.
- [ ] Review session creation and rotation after authentication.
- [ ] Review session invalidation after logout and credential changes.
- [ ] Review account recovery behavior without targeting real users.
- [ ] Review lockout and rate-limit controls without brute force or password spraying.
- [ ] Review whether error messages reveal unnecessary account information.

## D. Authorization and tenant boundaries

Use only synthetic records and test accounts explicitly provided for this purpose.

- [ ] Compare permissions between approved roles.
- [ ] Review object-level authorization on designated test records.
- [ ] Review function-level authorization for approved routes.
- [ ] Review tenant isolation using client-created test tenants.
- [ ] Verify denied requests do not disclose records or metadata.
- [ ] Review privilege changes and administrative actions with designated test accounts.
- [ ] Confirm authorization is enforced server-side, not only in the user interface.

## E. API security

- [ ] Inventory only documented or explicitly scoped API routes.
- [ ] Review authentication requirements for each approved route.
- [ ] Review object-level and function-level authorization using synthetic data.
- [ ] Review schema validation with benign, non-destructive values.
- [ ] Review pagination, filtering, and sorting for excessive data exposure.
- [ ] Review error responses for stack traces, secrets, or internal details.
- [ ] Review CORS behavior against the approved policy.
- [ ] Review API versioning and deprecated routes where documented and in scope.
- [ ] Review rate limits through low-volume, approved checks only.
- [ ] Confirm sensitive operations require appropriate authorization and confirmation.

## F. Input handling and business logic

- [ ] Review server-side validation in approved fields and workflows.
- [ ] Review output encoding in approved rendering contexts.
- [ ] Review file upload restrictions only with harmless test files and explicit permission.
- [ ] Review workflow transitions using non-production or designated test records.
- [ ] Review price, quantity, and state validation without placing real orders or causing charges.
- [ ] Do not send messages, trigger payments, alter customer records, or perform irreversible actions unless separately authorized.

## G. Data protection and configuration

- [ ] Review responses for unnecessary sensitive data using synthetic records.
- [ ] Review approved client-side assets for accidentally exposed secrets.
- [ ] Review debug and administrative exposure only within the listed scope.
- [ ] Review dependency and configuration risks based on authorized evidence.
- [ ] Review logging and error handling with test data.
- [ ] Confirm evidence is redacted before storage or delivery.

## H. Finding validation

- [ ] The affected asset is explicitly in scope.
- [ ] The observed behavior is repeatable using a safe, minimal procedure.
- [ ] The finding is supported by evidence.
- [ ] No unnecessary customer or confidential data was accessed.
- [ ] Impact and prerequisites are described accurately.
- [ ] Severity is justified and not overstated.
- [ ] Remediation is specific and actionable.
- [ ] Any uncertainty or limitation is disclosed.

## I. Closeout

- [ ] All testing has stopped within the authorized window.
- [ ] The client has received the agreed report.
- [ ] Findings are mapped to remediation owners.
- [ ] Retest criteria and timing are agreed, if applicable.
- [ ] Evidence and client data are retained or deleted as agreed.
- [ ] Any scope deviations or incidents are documented.

## Assessment notes

| Checklist section | Status | Evidence reference | Notes / follow-up |
|---|---|---|---|
| Engagement readiness | [ ] | [ ] | [ ] |
| Transport and browser | [ ] | [ ] | [ ] |
| Authentication | [ ] | [ ] | [ ] |
| Authorization | [ ] | [ ] | [ ] |
| API security | [ ] | [ ] | [ ] |
| Input and business logic | [ ] | [ ] | [ ] |
| Data protection | [ ] | [ ] | [ ] |
| Finding validation | [ ] | [ ] | [ ] |
| Closeout | [ ] | [ ] | [ ] |

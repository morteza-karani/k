# Authorization and Scope Template

> **Do not begin active testing until this document, or an equivalent written authorization, is approved by an authorized representative.**

## 1. Parties

| Field | Details |
|---|---|
| Client legal name | [Client legal entity] |
| Client website | [Official website] |
| Authorized approver | [Full name and role] |
| Approver business email | [Email] |
| Tester / consulting entity | [Name] |
| Engagement reference | [Reference ID] |
| Document version and date | [Version / date] |

## 2. Authorization statement

The client confirms that the person approving this engagement is authorized to grant permission for the assets listed below. The client expressly authorizes the named tester to perform only the security assessment activities selected in this document, subject to all stated restrictions and the agreed testing window.

**Authorization start:** [Date, time, time zone]  
**Authorization end:** [Date, time, time zone]  
**Approved testing window(s):** [Days and hours]  
**Tester source IP(s), if applicable:** [List]

## 3. In-scope assets

| Exact hostname / URL / API base path | Environment | Asset owner confirmed | Permitted test categories | Notes |
|---|---|---|---|---|
| [example.com] | [Staging/Production] | [Yes/No] | [List] | [Notes] |
| [api.example.com/v1] | [Staging/Production] | [Yes/No] | [List] | [Notes] |

Only assets explicitly listed in this table are in scope. Wildcard domains, sibling domains, IP ranges, mobile apps, cloud accounts, and third-party services are excluded unless separately listed and authorized.

## 4. Permitted activities

Mark each activity only after the client has expressly approved it.

- [ ] Passive review of publicly accessible information
- [ ] Review of TLS and security headers
- [ ] Authenticated testing using client-provided test accounts
- [ ] Role and object authorization checks using synthetic test records
- [ ] API input validation checks using benign test values
- [ ] Business-logic review using non-production or designated test records
- [ ] Dependency and configuration review
- [ ] Other specifically approved activity: [Describe]

## 5. Prohibited activities unless separately authorized in writing

- Denial-of-service, load, stress, or resource-exhaustion testing
- Destructive tests or changes to production data
- Persistence, malware, ransomware, or backdoors
- Phishing, social engineering, or physical access attempts
- Credential stuffing, password spraying, or brute force
- Accessing, copying, or exporting real customer data beyond the minimum needed to validate an issue
- Testing third-party systems, payment providers, identity providers, CDNs, or SaaS platforms not listed in scope
- Any action that could disrupt service or trigger irreversible business operations

## 6. Rules of engagement

| Control | Agreed value |
|---|---|
| Maximum request rate | [Requests per second/minute] |
| Concurrent requests | [Limit] |
| Test accounts and roles | [Client-provided accounts] |
| Test data | [Synthetic / designated records] |
| User-agent / source identification | [Value] |
| Emergency contact | [Name, phone, email] |
| Stop-work instruction | [Exact phrase or procedure] |
| Incident escalation channel | [Channel] |
| Evidence storage location | [Approved secure location] |
| Data retention and deletion date | [Terms] |

## 7. Stop conditions

The tester must immediately stop the relevant activity and notify the emergency contact if any of the following occurs:

- Service instability, unexpected errors, or user impact
- Access to data that appears to belong to a real customer
- Discovery that an asset is owned or operated by a third party
- A test behaves differently from the agreed safe procedure
- The client requests a pause or termination
- The tester cannot confidently determine whether an action remains in scope

## 8. Reporting and deliverables

**Deliverables:** [Executive summary, technical findings, evidence, remediation recommendations]  
**Delivery date:** [Date]  
**Severity method:** [Client standard / agreed qualitative scale]  
**Retest included:** [Yes/No; conditions]  
**Report recipients:** [Authorized recipients]

## 9. Approval

By signing below, the parties confirm that the scope, permitted activities, exclusions, testing window, and rules of engagement are understood.

| Party | Name and role | Signature / written approval reference | Date |
|---|---|---|---|
| Client | [Name / role] | [Signature or approval reference] | [Date] |
| Tester | [Name / role] | [Signature] | [Date] |

**Keep the signed authorization and any scope amendments with the engagement records. A change to scope requires written approval before the new activity begins.**

# Security Finding Report Template

Create one record per distinct, validated issue. Remove all placeholders and redact credentials, tokens, personal information, and customer data before sharing.

## Finding metadata

| Field | Value |
|---|---|
| Finding ID | [SEC-001] |
| Title | [Clear, concise title] |
| Affected asset | [Exact in-scope host / route] |
| Environment | [Production / Staging / Test] |
| Date observed | [Date and time zone] |
| Severity | [Critical / High / Medium / Low / Informational] |
| Confidence | [High / Medium / Low] |
| Status | [Open / Accepted / Fixed / Retest required] |
| CWE / category | [If applicable] |

## 1. Executive summary

[Summarize the issue in plain language. State what is affected and why it matters. Avoid unsupported claims.]

## 2. Technical description

[Explain the underlying weakness, affected component, and relevant security control.]

## 3. Preconditions

- Required account or role: [Role]
- Required user interaction: [If any]
- Required configuration or state: [Details]
- Scope confirmation: [Authorization reference]

## 4. Safe reproduction procedure

1. [Use the designated test account and synthetic record.]
2. [Describe the minimal, non-destructive request or UI action.]
3. [Describe the expected secure behavior.]
4. [Describe the observed behavior.]

Do not include instructions that exceed the approved scope. Do not reproduce real customer data or secrets.

## 5. Evidence

**Evidence reference:** [Filename / ticket / redacted request-response pair]

[Insert a short redacted excerpt or describe the evidence. Remove session cookies, authorization headers, API keys, personal data, and unrelated records.]

## 6. Security impact

[Describe realistic confidentiality, integrity, or availability impact. State prerequisites and limitations. Distinguish demonstrated impact from theoretical risk.]

## 7. Severity rationale

[Explain the selected severity using the client's agreed rating method. Include attack prerequisites, affected users or records, and business impact.]

## 8. Root cause

[Explain the control or implementation issue that caused the weakness.]

## 9. Recommended remediation

- [Immediate containment or configuration change]
- [Code or architecture change]
- [Validation or regression test]
- [Monitoring or process improvement, if relevant]

## 10. References

[List relevant official standards, vendor documentation, or secure development guidance.]

## 11. Retest record

| Field | Value |
|---|---|
| Retest date | [Date] |
| Retested by | [Name] |
| Build / version | [Version] |
| Result | [Fixed / Partially fixed / Not fixed / Unable to verify] |
| Evidence reference | [Reference] |
| Notes | [Details] |

## Quality review before delivery

- [ ] Asset and endpoint are in the signed scope.
- [ ] Reproduction is minimal, safe, and repeatable.
- [ ] Evidence is sufficient and redacted.
- [ ] Impact is realistic and accurately stated.
- [ ] Severity rationale is documented.
- [ ] Remediation is actionable.
- [ ] No secrets or unnecessary personal data remain.

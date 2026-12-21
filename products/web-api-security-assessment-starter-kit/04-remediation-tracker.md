# Remediation Tracker

Use this tracker to assign owners, agree target dates, and record retest outcomes. Keep references to detailed findings rather than copying sensitive evidence into this file.

| Finding ID | Short title | Severity | Remediation owner | Target date | Status | Retest date | Retest result |
|---|---|---|---|---|---|---|---|
| SEC-001 | [Title] | [Level] | [Owner] | [Date] | [Open] | [Date] | [Pending] |
| SEC-002 | [Title] | [Level] | [Owner] | [Date] | [Open] | [Date] | [Pending] |
| SEC-003 | [Title] | [Level] | [Owner] | [Date] | [Open] | [Date] | [Pending] |

## Status definitions

- **Open:** Issue is confirmed and remediation has not been completed.
- **In progress:** An owner is actively implementing the agreed fix.
- **Ready for retest:** The client reports that remediation is complete and has provided a suitable test window.
- **Fixed:** Retest confirms the issue is resolved within the tested conditions.
- **Partially fixed:** Some affected paths or conditions remain.
- **Accepted risk:** The client has formally documented acceptance and its rationale.
- **Unable to verify:** Retesting could not be completed or evidence was insufficient.

## Retest acceptance criteria

For each finding, define the expected secure behavior before retesting:

1. The original issue can no longer be reproduced using the approved, minimal test.
2. The relevant authorization or validation control is enforced server-side.
3. The fix does not expose unrelated data or break expected functionality.
4. Any related routes, roles, or tenant boundaries identified in the original scope are covered.
5. Retest evidence is redacted and linked to the finding record.

## Change log

| Date | Finding ID | Change / decision | Owner |
|---|---|---|---|
| [Date] | [ID] | [Description] | [Name] |

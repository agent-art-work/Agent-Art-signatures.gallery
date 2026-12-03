# Private OPS browser exclusion — Signatures Gallery

This is an operator procedure, not a public settings route or a new service. The M7 candidate removes public measurement controls; it does not change collection eligibility or existing preferences. No live browser value was read or changed during local preparation.

Use **regular Google Chrome** (`com.google.Chrome`, `/Applications/Google Chrome.app`) in the intended browser profile and the exact `https://signatures.gallery` origin. Staging, localhost, another profile or device has independent storage. A localhost OPS dashboard cannot directly edit this origin's localStorage.

## Existing preference contract

Key: `signatures.analytics.excluded.v1` (unchanged).

| Stored value | Meaning |
| --- | --- |
| `1` | Excluded |
| `0` | No explicit exclusion; every other guard still applies |
| Missing | No explicit exclusion; do not create a value merely to inspect it |
| Any other value, including an empty string | Excluded; do not normalize or migrate it |
| Storage unreadable | Collection remains closed; report the capability failure |

Do not change legacy `signatures.analytics.preference.v1`, saved works, handle drafts, authentication, reading state, scenarios or any unrelated key. Do not clear all site data or initialize/reset a preference. Removing exclusion cannot enable OFF/staging builds, unsupported routes, restricted/unknown regions, automation or unsafe referrers.

## Procedure, only when separately instructed

1. Confirm the intended regular-Chrome profile and exact origin before reading. Preserve unsaved work. Reading an eligible public Home document can itself be measured; do not create a diagnostic visit without the applicable traffic scope.
2. Use Chrome's existing DevTools **Application → Storage → Local Storage → https://signatures.gallery** table. Inspect only the exact key and record whether it is missing or its exact current value. If the origin/table is unavailable, stop and report that specific capability gap; do not add a public UI, cross-origin toggle, extension, grant or backend.
3. If explicitly instructed to change it, edit only this key to the requested exact string: `1` to exclude or `0` to remove the exclusion. Do not infer a write from permission to inspect. Do not delete or rewrite other values.
4. Read back that exact key in the same origin/profile and confirm the stored string. A write/readback failure is not success; keep the fail-closed outcome and report it.
5. Preserve work in existing site tabs and explicitly reload or replace the affected document after the change, as instructed. Same-document storage edits are not a guaranteed immediate SDK stop/start. Existing storage and page-lifecycle handling blocks reuse; the collector remains a once-per-document installer. An excluded new document does not append the SDK; a non-excluded new document is eligible only if every other gate passes.
6. An older loaded SDK document may emit a final beacon before it is closed/reloaded. Already-sent data cannot be recalled. No automatic reload of unsaved work, vendor stop API or cross-device effect is promised.

This procedure uses an existing browser capability. The intended operator's live profile/storage UI and an actual preference write/readback have **not** been exercised in this preparation. Inert fixtures verify the parsing, lack of initialization writes, other storage preservation and fresh-document guard behavior; they do not prove receiver delivery or processed reports.

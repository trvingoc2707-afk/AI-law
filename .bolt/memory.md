# Project memory

## Product intent & audience

- Bilingual (Vietnamese + Traditional Chinese) AI Legal Chat for migrant workers / international students in Taiwan, answering labor & immigration legal questions.
- Users likely Vietnamese workers in Taiwan; UI copy supports both languages.

## Brand personality & voice

- Helpful, specific legal guidance; topic-matched answers rather than canned replies.
- Law citations shown as badges with Chinese act names (《…》).

## Visual design & UX direction

- App structured as a "workspace" shell with a chat view; citation badge component attached to legal answers.
- Topic-matching logic: keyword sets per topic across both languages; unmatched questions get tailored answers with no badge (no default fallback).

## Decisions, constraints & rationale

- Chat topic rules (user-specified): commuting/work injury (tai nạn lao động, ngã xe, 職災, 通勤災害) → 《勞工職業災害保險及保護法》 (reasonable commuting routes, 公傷病假 paid leave, medical expenses); passport/ARC retention → 《就業服務法》 Art. 5; overtime/hours/wage deductions (tăng ca, 加班費, 扣薪…) → 《勞動基準法》 + 20-hr/week cap for international students; other topics → tailored answer + relevant act citation.
- Original project files (components, package.json, chat logic) were missing; app was rebuilt around the fixed chat logic. Build and type-check pass; 8 automated topic-matching tests pass.
- Vite config includes a tmpDir setting; root route file added to satisfy the route tree.

## Open questions & assumptions

- Keyword lists cover common phrasings; may need expansion for unanticipated question topics.
- Legal content is guidance-level, not verified by a legal professional.
- Whether a real AI backend is intended or the rule-based matcher is the final behavior is unresolved.
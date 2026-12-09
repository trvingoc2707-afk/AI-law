# Project memory

## Product intent & audience

- Bilingual (Vietnamese + Traditional Chinese) AI Legal Chat for migrant workers / international students in Taiwan, answering labor & immigration legal questions.
- Users likely Vietnamese workers in Taiwan; UI copy supports both languages.

## Brand personality & voice

- Helpful, specific legal guidance; topic-matched answers rather than canned replies.
- Law citations shown as badges with Chinese act names (《…》), always matching the act used in the answer text.
- Dispute/violation/risky topics include 1955 hotline (Ministry of Labor) guidance plus attorney/legal aid referral; "1995" must never appear.

## Visual design & UX direction

- App structured as a "workspace" shell with a chat view; citation badge component attached to legal answers.
- Quick-question chips on chat screen expanded to showcase all topic areas; welcome message mentions student work hours and post-graduation ARC extension.
- Vietnamese keyword matching works accented and unaccented.

## Decisions, constraints & rationale

- Structured multi-topic knowledge base (8 topic blocks) with dynamic response builder, replacing single fallback: work permit & 20-hr student cap; overtime pay/hour limits (《勞動基準法》 Art. 24/32); wage deductions/minimum wage/delayed salary; leave types (sick/personal/annual/maternity) & deductions; resignation notice & unlawful liquidated damages; commuting/workplace accidents (《勞工職業災害保險及保護法》, 公傷病假, medical coverage); passport/ARC retention (《就業服務法》 Art. 5); ARC renewal + post-graduation job-seeking extension + NHI basics.
- Foreign professional matters can cite 《外國專業人才延攬及僱用法》.
- Smart fallback: unmatched legal questions get a tailored answer citing the closest relevant act; fully off-topic questions get the list of applicable acts + request for more detail — never an unrelated canned answer.
- 1955 escalation auto-appended for dispute-prone topics (wage violations, accidents, resignations, document retention). Verified no "1995" typos in UI.
- Keyword overlap conflicts (accident-vs-leave, ARC-vs-documents) resolved in matcher; 25 automated topic-matching tests pass; build and type-check pass.
- Original project files (components, package.json, chat logic) were missing; app was rebuilt around the chat logic. Vite config includes a tmpDir setting; root route file added to satisfy the route tree.

## Open questions & assumptions

- Legal content is guidance-level, sourced from the specified acts; not verified by a legal professional.
- Whether a real AI backend is intended or the rule-based matcher is the final behavior is unresolved.
- Fallback answers for uncommon topics are generated heuristically; coverage of niche phrasings may still need expansion.
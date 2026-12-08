# Content and research guide

The single editable dataset is `content/interview-data.json`. Preserve schema, stable IDs and chapter order. Each question has `qAr`, `qEn`, priority, category, chapter, day, sequence, origin, source IDs and parallel `ar`/`en` answer objects. Each language has a complete `answer`, explanation, example, pitfalls and answered follow-ups. Keep `followups` and `followupAnswers` aligned by index.

## Quality

Answer directly first. Then explain the engineering reasoning, conditions, calculation/example, UAE application and possible interviewer challenges. Every challenge must have a complete bilingual answer. Follow-ups should progress naturally: a pump-system answer may lead to decoupler, hydraulic separation, variable flow, minimum flow and commissioning. Apply equivalent depth across HR, CV, HVAC, water, drainage, fire, data centers, estimating and procurement. Avoid repeated filler and unsupported claims of seniority.

Use HR intent, expected signals, red flags and interpretation where relevant. Give truthful sample wording with explicit placeholders for unconfirmed personal facts.

## Provenance

- `online`: the question itself is identifiable on the cited source; record `onlineQuestionSourceId`.
- `reference`: authored question based on technical references. Do not mislabel it as a published interview question.
- `cv`: tailored to verified owner experience.

Prefer primary sources: official standards/code authorities, manufacturers, engineering bodies and direct employer/recruiter pages. Research current UAE approvals, local availability and brands when making current claims. Manufacturer presence alone does not establish market share or universal approval. Verify the exact code edition and project jurisdiction. Do not reproduce copyrighted paid standards or entire third-party articles.

Facts require units, assumptions and conditions. Distinguish physical constants, code requirements, manufacturer limits, training examples and rules of thumb. A design value without context is not a universal constant. Explain installed cost, approvals, performance, maintainability and lifecycle effects for value engineering; never invent market prices.

## Validation and review

Run validation/tests/build. Automated checks cover structural integrity and references, not translation accuracy, technical truth or current regulatory compliance. Manually review meaning, calculations, source support and UI after material changes. Add sources with stable unique IDs; do not silently replace evidence behind an existing claim.

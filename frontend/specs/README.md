# Financial dashboard frontend data contracts

Scope: specifications only. See api-types.ts, param-types.ts, components.md and verification.md. All endpoints are GET; omit unset query parameters rather than sending empty strings or null. Use the existing API base URL convention. HTTP 422 means invalid input; show validation error; other non-2xx/network failures show retryable error. Never treat errors as empty data.

## 1. Home date filter
- /api/metrics/facets: no parameters; FacetsResponse. Load once on entry, show min_date/max_date and use global categories.
- /api/metrics: MetricsParams → MetricsResponse (bare array). start_date/end_date optional inclusive YYYY-MM-DD; category optional enum Category; operation_type optional income/outcome. Home sends only dates, preserving all operations and categories. Recompute existing KPIs and charts from returned movements.
- Cases: neither date → omit both, all history; only start/end → open-ended inclusive range; same date → one day; reversed/out-of-bounds → inline error, no request; no movements → explicit empty state. Facets failure → disable date inputs and retry.

## 2. Anomaly alerts
- /api/metrics/alerts: AlertsParams → AlertsResponse (bare array). threshold number >=0 per API, default 0.3; UI enforces 0.01–1.0. group_by day/week/month, default month; explicitly send month. Optional business_type B2B/B2C, omitted on home. Dates same as feature 1.
- Fields: period, outcome_total, baseline_average, increase_ratio. Display ratio ×100 as percent. Backend uses all preceding observed periods, skips zero baseline, and compares strictly greater than threshold before rounding. PM requests previous three periods; existing API cannot guarantee that. Decision: accurately label historical baseline in the spec and flag PM acceptance as outstanding; no backend changes or fabricated three-period calculation.
- Cases: [] → explicit no-anomalies row/message; invalid threshold → no request; first period/zero baseline → no fabricated alert; changed dates → refresh alerts and home data together.

## 3. B2B/B2C comparison
- /api/metrics/facets: FacetsResponse; categories and business_types are global lists, not per-segment category maps. Use these as vocabulary; actual segment availability comes from returned top categories.
- /api/metrics/categories/top: TopCategoriesParams → TopCategoriesResponse. Send operation_type=income, limit=5, business_type=B2B or B2C, same optional dates. API default operation_type=outcome, limit=5 (integer 1–20); business_type optional enum but required by this view.
- /api/metrics/summary: SummaryParams → SummaryResponse. Send group_by=month, operation_type=income, business_type separately for each segment, same dates; omit category. API accepts optional category and operation_type enums, optional segment, optional dates and group_by day/week/month. Sum income across all periods for each segment total. Use full total as percentage denominator, not top-five subtotal. Do not use /api/metrics/comparison (compares net across time, not segment revenue).
- Cases: one segment empty → its explicit empty message, other remains visible; fewer than five categories → show actual count; zero denominator → share —; both totals zero → chart empty message; one request fails → retry that region, never display fabricated zero. Date changes refresh both segments and totals; discard stale results.

## Acceptance
All field names match live generated OpenAPI; all dates use inclusive bounds; no any or object types; no React or API implementation. PM discrepancy above requires review before claiming exact three-period behavior.

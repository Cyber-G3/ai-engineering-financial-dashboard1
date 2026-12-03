# Verification trail

Source: original imported project commit 1bc867c8d5e3dc239fffc29ffc2ba34feb66693f; local extracted project ZIP. FastAPI 0.128.2. Exercised the actual ASGI application using fastapi.testclient.TestClient (not a remote deployment). GET /docs returned 200; GET /openapi.json returned the generated schemas. The Swagger UI was not manually rendered in a browser.

| Claim | Status | Evidence |
|---|---|---|
| Facets fields | Verified | MetricsFacets: operation_types, business_types, categories, min_date, max_date; dates format date |
| Alert response | Verified | MetricsAlert array: period, outcome_total, baseline_average, increase_ratio |
| Top categories | Verified | TopCategoryItem array: category, operation_type, total_amount |
| Metrics | Verified | FinancialMovement array; start_date/end_date optional date |
| Summary | Verified | MetricsSummaryItem array; business_type, operation_type and group_by supported |
| Three-period baseline | Wrong | detect_outcome_alerts averages all preceding observed periods |
| API threshold max 1 | Wrong | OpenAPI minimum 0, default 0.3, no maximum; UI restricts |
| Per-segment facets | Wrong | Global category list only |
| Top-category percentage | Wrong | No percentage field; derive using full segment income |

Actual HTTP test responses (synthetic backend dataset; values depend on date):
- GET /api/metrics/facets: 200; min_date 2025-12-02, max_date 2026-11-27; both business types.
- GET /api/metrics/alerts?threshold=0.3: 200; first row period 2026-03, outcome_total 88076.9, baseline_average 59977.58, increase_ratio 0.4685.
- GET /api/metrics/categories/top?operation_type=income&limit=5&business_type=B2B: 200; sales 557903.97, others 57636.75.
- GET /api/metrics/summary?operation_type=income&business_type=B2C: 200; first row period 2025-12, income 21195.04, outcome 0, net 21195.04.

OpenAPI parameter constraints: top limit integer 1–20 default 5; operation_type income/outcome; group_by day/week/month default month; business_type B2B/B2C; optional dates. Existing frontend financial-types.ts uses the same movement enums and fields.

Compiler verification: local npx --no-install tsc --noEmit returned exit 0. Root tsconfig is a solution config with no files and app config includes only src, so this alone does not check specs. Explicit npx --no-install tsc --noEmit --strict specs/api-types.ts specs/param-types.ts returned exit 0 on locally reproduced declarations (same types, comments omitted). Full frontend dependency installation/build was not verified. Student review and PM approval of baseline discrepancy remain outstanding. No implementation changes on this branch.

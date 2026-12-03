/** API operation discriminator. */
export type OperationType = 'income' | 'outcome';
/** API category vocabulary. */
export type Category = 'suppliers' | 'sales' | 'operational' | 'administrative' | 'others';
/** Business segment. */
export type BusinessType = 'B2B' | 'B2C';
/** Aggregation granularity. */
export type GroupBy = 'day' | 'week' | 'month';
export interface FacetsResponse {
  /** Available operation types. */ operation_types: OperationType[];
  /** Available business segments. */ business_types: BusinessType[];
  /** Global available categories, not grouped by segment. */ categories: Category[];
  /** Earliest available date, YYYY-MM-DD. */ min_date: string;
  /** Latest available date, YYYY-MM-DD. */ max_date: string;
}
export interface AlertEntry {
  /** Aggregation period; YYYY-MM for monthly grouping. */ period: string;
  /** Recorded spending in monetary units. */ outcome_total: number;
  /** Mean of all preceding observed periods, not a three-period window. */ baseline_average: number;
  /** Relative increase; 0.3 means 30%. */ increase_ratio: number;
}
/** Bare array, including an empty array when no alerts exist. */
export type AlertsResponse = AlertEntry[];
export interface CategoryEntry {
  /** Category identifier from the API vocabulary. */ category: Category;
  /** Operation represented by the total. */ operation_type: OperationType;
  /** Aggregated monetary amount. */ total_amount: number;
}
/** Bare array ordered by descending total. */
export type TopCategoriesResponse = CategoryEntry[];
export interface FinancialMovement {
  /** Movement date, YYYY-MM-DD. */ create_date: string;
  /** Monetary amount. */ amount: number;
  /** Income or outcome. */ operation_type: OperationType;
  /** Movement category. */ category: Category;
  /** Business segment. */ business_type: BusinessType;
}
export type MetricsResponse = FinancialMovement[];
export interface SummaryEntry {
  /** Aggregation period. */ period: string;
  /** Total income. */ income: number;
  /** Total outcome. */ outcome: number;
  /** Income minus outcome. */ net: number;
}
export type SummaryResponse = SummaryEntry[];

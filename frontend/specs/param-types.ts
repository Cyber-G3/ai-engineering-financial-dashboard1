import type { BusinessType, Category, GroupBy, OperationType } from './api-types';
export interface DateRangeFilter {
  /** Inclusive lower bound, YYYY-MM-DD; omit if empty. */ start_date?: string;
  /** Inclusive upper bound, YYYY-MM-DD; omit if empty. */ end_date?: string;
}
export interface AlertsParams extends DateRangeFilter {
  /** Ratio, API minimum 0; UI 0.01–1.0, default 0.3. */ threshold?: number;
  /** day, week or month (default month). */ group_by?: GroupBy;
  /** Optional business segment. */ business_type?: BusinessType;
}
export interface TopCategoriesParams extends DateRangeFilter {
  /** API defaults to outcome; comparison explicitly requests income. */ operation_type?: OperationType;
  /** Integer 1–20, default 5. */ limit?: number;
  /** Segment; explicitly set for each comparison panel. */ business_type?: BusinessType;
}
export interface MetricsParams extends DateRangeFilter {
  /** Optional category. */ category?: Category;
  /** Optional operation type. */ operation_type?: OperationType;
}
export interface SummaryParams extends MetricsParams {
  /** Aggregation, default month. */ group_by?: GroupBy;
  /** Optional segment. */ business_type?: BusinessType;
}

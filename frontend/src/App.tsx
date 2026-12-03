import { lazy, Suspense, useEffect, useState } from "react";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { KPIRow } from "@/components/dashboard/kpi-row";
import { Skeleton } from "@/components/ui/skeleton";
import {
  type FinancialMovement,
  type KPIMetrics,
  type MonthlyDataPoint,
} from "@/lib/financial-types";
import { computeKPIs, computeMonthlyData } from "@/lib/financial-utils";

const IncomeOutcomeChart = lazy(() =>
  import("@/components/dashboard/income-outcome-chart").then((module) => ({
    default: module.IncomeOutcomeChart,
  })),
);
const ProfitPercentChart = lazy(() =>
  import("@/components/dashboard/profit-percent-chart").then((module) => ({
    default: module.ProfitPercentChart,
  })),
);

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "";

// GitHub Pages is static; no FastAPI backend runs on its origin.
const PAGES_DEMO = import.meta.env.BASE_URL !== "/";

function buildDemoMovements(): FinancialMovement[] {
  const movements: FinancialMovement[] = [];
  const categories: FinancialMovement["category"][] = [
    "sales", "suppliers", "operational", "administrative", "others",
  ];
  for (let month = 1; month <= 12; month += 1) {
    for (let index = 0; index < 24; index += 1) {
      const isIncome = (month * 7 + index * 3) % 5 < 3;
      movements.push({
        create_date: `2026-${String(month).padStart(2, "0")}-${String(index + 1).padStart(2, "0")}`,
        amount: Math.round(
          (isIncome ? 1400 : 780) + ((month * 139 + index * 173) % (isIncome ? 6500 : 3900)),
        ),
        operation_type: isIncome ? "income" : "outcome",
        category: isIncome ? "sales" : categories[1 + (index % 4)],
        business_type: index % 2 === 0 ? "B2B" : "B2C",
      });
    }
  }
  return movements;
}

async function fetchFinancialData(): Promise<FinancialMovement[]> {
  if (PAGES_DEMO) return buildDemoMovements();
  const response = await fetch(`${API_BASE_URL}/api/metrics`);
  if (!response.ok) {
    throw new Error(`Failed to fetch financial data: ${response.status}`);
  }
  return response.json();
}

function App() {
  const [metrics, setMetrics] = useState<KPIMetrics | null>(null);
  const [monthlyData, setMonthlyData] = useState<MonthlyDataPoint[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchFinancialData()
      .then((movements) => {
        setMetrics(computeKPIs(movements));
        setMonthlyData(computeMonthlyData(movements));
      })
      .catch(() => {
        setError(
          "No se pudo cargar la informacion financiera. Revisa la API de backend.",
        );
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <main
      className="dark min-h-screen bg-background text-foreground"
      aria-busy={loading}
    >
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8">
          <DashboardHeader period={PAGES_DEMO ? "2026 · Demo data" : "Financial data"} />
          {PAGES_DEMO ? (
            <p role="note" className="rounded-lg border border-border bg-card px-4 py-3 text-xs text-muted-foreground">
              Demo pública: datos financieros sintéticos generados en el navegador.
              Esta versión de GitHub Pages no conecta con el backend FastAPI.
            </p>
          ) : null}

          {error ? (
            <div
              role="alert"
              className="rounded-lg border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive-foreground"
            >
              {error}
            </div>
          ) : null}

          {loading ? (
            <p role="status" className="sr-only">
              Loading financial data
            </p>
          ) : null}

          <section aria-label="Key performance indicators">
            <KPIRow metrics={metrics} loading={loading} />
          </section>

          <section
            aria-label="Financial charts"
            className="grid grid-cols-1 gap-4 xl:grid-cols-2"
          >
            <Suspense
              fallback={
                <>
                  <div className="rounded-xl border border-border/60 bg-card p-6">
                    <Skeleton className="mb-3 h-5 w-52" />
                    <Skeleton className="mb-5 h-3 w-64" />
                    <Skeleton className="h-[280px] w-full rounded-lg" />
                  </div>
                  <div className="rounded-xl border border-border/60 bg-card p-6">
                    <Skeleton className="mb-3 h-5 w-52" />
                    <Skeleton className="mb-5 h-3 w-64" />
                    <Skeleton className="h-[280px] w-full rounded-lg" />
                  </div>
                </>
              }
            >
              <IncomeOutcomeChart data={monthlyData} loading={loading} />
              <ProfitPercentChart data={monthlyData} loading={loading} />
            </Suspense>
          </section>
        </div>
      </div>
    </main>
  );
}

export default App;

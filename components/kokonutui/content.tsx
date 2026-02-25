import StatsCards from "./stats-cards"
import SalesChart from "./sales-chart"
import DailySalesChart from "./daily-sales-chart"
import PaymentMethodsChart from "./payment-methods-chart"
import RecentMovements from "./recent-movements"

export default function Content() {
  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <StatsCards />

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <SalesChart />
        </div>
        <div>
          <PaymentMethodsChart />
        </div>
      </div>

      {/* Daily chart + movements */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div>
          <DailySalesChart />
        </div>
        <div className="lg:col-span-2">
          <RecentMovements />
        </div>
      </div>
    </div>
  )
}


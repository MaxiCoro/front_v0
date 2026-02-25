import { TrendingUp, TrendingDown, ShoppingCart, DollarSign, Calendar, BarChart2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface StatCardProps {
  title: string
  value: string
  change: number
  sub?: string
  icon: React.ElementType
  iconColor: string
  iconBg: string
}

function StatCard({ title, value, change, sub, icon: Icon, iconColor, iconBg }: StatCardProps) {
  const positive = change >= 0
  return (
    <div className="bg-white dark:bg-[#0F0F12] rounded-xl p-5 border border-gray-200 dark:border-[#1F1F23] flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-500 dark:text-gray-400">{title}</span>
        <div className={cn("p-2 rounded-lg", iconBg)}>
          <Icon className={cn("w-4 h-4", iconColor)} />
        </div>
      </div>
      <div>
        <p className="text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
        {sub && <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{sub}</p>}
      </div>
      <div className="flex items-center gap-1">
        {positive ? (
          <TrendingUp className="w-3.5 h-3.5 text-emerald-500" />
        ) : (
          <TrendingDown className="w-3.5 h-3.5 text-red-500" />
        )}
        <span className={cn("text-xs font-medium", positive ? "text-emerald-500" : "text-red-500")}>
          {positive ? "+" : ""}
          {change}% vs mes anterior
        </span>
      </div>
    </div>
  )
}

export default function StatsCards() {
  const stats: StatCardProps[] = [
    {
      title: "Ventas del Mes",
      value: "$148,320",
      change: 12.4,
      sub: "Febrero 2026",
      icon: DollarSign,
      iconColor: "text-emerald-600 dark:text-emerald-400",
      iconBg: "bg-emerald-100 dark:bg-emerald-900/30",
    },
    {
      title: "Ventas de Hoy",
      value: "$6,840",
      change: 8.1,
      sub: "24 de Febrero",
      icon: Calendar,
      iconColor: "text-blue-600 dark:text-blue-400",
      iconBg: "bg-blue-100 dark:bg-blue-900/30",
    },
    {
      title: "Cantidad de Ventas",
      value: "1,284",
      change: 5.3,
      sub: "Este mes",
      icon: ShoppingCart,
      iconColor: "text-violet-600 dark:text-violet-400",
      iconBg: "bg-violet-100 dark:bg-violet-900/30",
    },
    {
      title: "Ticket Promedio",
      value: "$115.50",
      change: -2.7,
      sub: "Por venta",
      icon: BarChart2,
      iconColor: "text-orange-600 dark:text-orange-400",
      iconBg: "bg-orange-100 dark:bg-orange-900/30",
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {stats.map((s) => (
        <StatCard key={s.title} {...s} />
      ))}
    </div>
  )
}

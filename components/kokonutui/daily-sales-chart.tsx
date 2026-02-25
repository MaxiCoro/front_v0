"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { Calendar } from "lucide-react"

const data = [
  { dia: "Lun", ventas: 5200 },
  { dia: "Mar", ventas: 6800 },
  { dia: "Mie", ventas: 4900 },
  { dia: "Jue", ventas: 7300 },
  { dia: "Vie", ventas: 8100 },
  { dia: "Sab", ventas: 9400 },
  { dia: "Hoy", ventas: 6840 },
]

function formatCurrency(value: number) {
  return `$${(value / 1000).toFixed(1)}k`
}

export default function DailySalesChart() {
  return (
    <div className="bg-white dark:bg-[#0F0F12] rounded-xl p-6 border border-gray-200 dark:border-[#1F1F23]">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-base font-semibold text-gray-900 dark:text-white flex items-center gap-2">
            <Calendar className="w-4 h-4 text-blue-500" />
            Ventas Diarias
          </h2>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Ultimos 7 dias</p>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={180}>
        <BarChart data={data} margin={{ top: 4, right: 4, left: 0, bottom: 0 }} barSize={28}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(128,128,128,0.1)" vertical={false} />
          <XAxis
            dataKey="dia"
            tick={{ fontSize: 12, fill: "currentColor" }}
            tickLine={false}
            axisLine={false}
            className="text-gray-500 dark:text-gray-400"
          />
          <YAxis
            tickFormatter={formatCurrency}
            tick={{ fontSize: 11, fill: "currentColor" }}
            tickLine={false}
            axisLine={false}
            width={44}
            className="text-gray-500 dark:text-gray-400"
          />
          <Tooltip
            formatter={(value: number) => [`$${value.toLocaleString()}`, "Ventas"]}
            contentStyle={{
              backgroundColor: "var(--background)",
              border: "1px solid var(--border)",
              borderRadius: "8px",
              fontSize: "12px",
            }}
            cursor={{ fill: "rgba(59,130,246,0.06)" }}
          />
          <Bar dataKey="ventas" fill="#3b82f6" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

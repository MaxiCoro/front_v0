"use client"

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts"
import { CreditCard } from "lucide-react"

const data = [
  { name: "Efectivo", value: 412, color: "#10b981" },
  { name: "Tarjeta Débito", value: 387, color: "#3b82f6" },
  { name: "Tarjeta Crédito", value: 298, color: "#8b5cf6" },
  { name: "Transferencia", value: 187, color: "#f59e0b" },
]

const total = data.reduce((acc, d) => acc + d.value, 0)

export default function PaymentMethodsChart() {
  return (
    <div className="bg-white dark:bg-[#0F0F12] rounded-xl p-6 border border-gray-200 dark:border-[#1F1F23]">
      <h2 className="text-base font-semibold text-gray-900 dark:text-white flex items-center gap-2 mb-1">
        <CreditCard className="w-4 h-4 text-blue-500" />
        Metodos de Pago
      </h2>
      <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">Cantidad de ventas por metodo · Este mes</p>

      <ResponsiveContainer width="100%" height={180}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={50}
            outerRadius={75}
            paddingAngle={3}
            dataKey="value"
            strokeWidth={0}
          >
            {data.map((entry) => (
              <Cell key={entry.name} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            formatter={(value: number) => [
              `${value} ventas (${((value / total) * 100).toFixed(1)}%)`,
              "",
            ]}
            contentStyle={{
              backgroundColor: "var(--background)",
              border: "1px solid var(--border)",
              borderRadius: "8px",
              fontSize: "12px",
            }}
          />
        </PieChart>
      </ResponsiveContainer>

      <div className="space-y-2 mt-2">
        {data.map((item) => (
          <div key={item.name} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span
                className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-xs text-gray-600 dark:text-gray-300">{item.name}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs font-medium text-gray-900 dark:text-white">{item.value}</span>
              <span className="text-xs text-gray-400 w-10 text-right">
                {((item.value / total) * 100).toFixed(0)}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

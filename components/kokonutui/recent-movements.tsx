import { cn } from "@/lib/utils"
import { ShoppingCart, CreditCard, Banknote, Smartphone, ArrowRight, RefreshCw } from "lucide-react"
import { type LucideIcon } from "lucide-react"

interface Movement {
  id: string
  description: string
  amount: string
  type: "venta" | "devolucion"
  method: "efectivo" | "debito" | "credito" | "transferencia"
  methodIcon: LucideIcon
  time: string
  client: string
}

const METHOD_LABELS: Record<Movement["method"], string> = {
  efectivo: "Efectivo",
  debito: "T. Débito",
  credito: "T. Crédito",
  transferencia: "Transferencia",
}

const METHOD_STYLES: Record<Movement["method"], string> = {
  efectivo: "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400",
  debito: "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400",
  credito: "bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-400",
  transferencia: "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400",
}

const MOVEMENTS: Movement[] = [
  {
    id: "1",
    description: "Venta #4821",
    amount: "+$3,200.00",
    type: "venta",
    method: "credito",
    methodIcon: CreditCard,
    time: "Hace 5 min",
    client: "Carlos Mendez",
  },
  {
    id: "2",
    description: "Venta #4820",
    amount: "+$850.00",
    type: "venta",
    method: "efectivo",
    methodIcon: Banknote,
    time: "Hace 18 min",
    client: "Ana Torres",
  },
  {
    id: "3",
    description: "Devolucion #4815",
    amount: "-$420.00",
    type: "devolucion",
    method: "debito",
    methodIcon: CreditCard,
    time: "Hace 34 min",
    client: "Luis Gomez",
  },
  {
    id: "4",
    description: "Venta #4819",
    amount: "+$1,560.00",
    type: "venta",
    method: "transferencia",
    methodIcon: Smartphone,
    time: "Hace 52 min",
    client: "Maria Lopez",
  },
  {
    id: "5",
    description: "Venta #4818",
    amount: "+$2,100.00",
    type: "venta",
    method: "debito",
    methodIcon: CreditCard,
    time: "Hace 1 h",
    client: "Roberto Diaz",
  },
  {
    id: "6",
    description: "Venta #4817",
    amount: "+$680.00",
    type: "venta",
    method: "efectivo",
    methodIcon: Banknote,
    time: "Hace 1 h 20 min",
    client: "Claudia Ruiz",
  },
]

export default function RecentMovements() {
  return (
    <div className="bg-white dark:bg-[#0F0F12] rounded-xl border border-gray-200 dark:border-[#1F1F23]">
      <div className="flex items-center justify-between px-6 pt-6 pb-4">
        <div>
          <h2 className="text-base font-semibold text-gray-900 dark:text-white flex items-center gap-2">
            <ShoppingCart className="w-4 h-4 text-gray-500 dark:text-gray-400" />
            Movimientos Recientes
          </h2>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Ultimas ventas y devoluciones del dia</p>
        </div>
        <span className="text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-[#1F1F23] px-2.5 py-1 rounded-full">
          Hoy, 24 Feb
        </span>
      </div>

      <div className="divide-y divide-gray-100 dark:divide-[#1F1F23]">
        {MOVEMENTS.map((m) => {
          const isVenta = m.type === "venta"
          return (
            <div
              key={m.id}
              className="flex items-center gap-4 px-6 py-3.5 hover:bg-gray-50 dark:hover:bg-[#1F1F23] transition-colors"
            >
              <div
                className={cn(
                  "p-2 rounded-lg flex-shrink-0",
                  isVenta
                    ? "bg-emerald-100 dark:bg-emerald-900/30"
                    : "bg-red-100 dark:bg-red-900/30",
                )}
              >
                {isVenta ? (
                  <ShoppingCart className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <RefreshCw className="w-4 h-4 text-red-600 dark:text-red-400" />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{m.description}</p>
                  <span className={cn("text-[10px] font-medium px-1.5 py-0.5 rounded-full", METHOD_STYLES[m.method])}>
                    {METHOD_LABELS[m.method]}
                  </span>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{m.client} · {m.time}</p>
              </div>

              <span
                className={cn(
                  "text-sm font-semibold flex-shrink-0",
                  isVenta ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400",
                )}
              >
                {m.amount}
              </span>
            </div>
          )
        })}
      </div>

      <div className="px-6 py-4 border-t border-gray-100 dark:border-[#1F1F23]">
        <button
          type="button"
          className="w-full flex items-center justify-center gap-2 py-2 px-4 rounded-lg text-xs font-medium bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors"
        >
          <span>Ver todos los movimientos</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  )
}

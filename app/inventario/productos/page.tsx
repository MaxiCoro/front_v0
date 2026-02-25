"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Layout from "@/components/kokonutui/layout"
import DataTable, { Column, FilterOption } from "@/components/kokonutui/data-table"
import ConfirmDialog from "@/components/kokonutui/confirm-dialog"
import { useToast } from "@/hooks/use-toast"
import { Toaster } from "@/components/ui/toaster"
import { PRODUCTOS, Producto } from "@/lib/mock-data"

const columns: Column<Producto>[] = [
  { key: "nombre", label: "Nombre" },
  { key: "categoria", label: "Categoria" },
  { key: "proveedor", label: "Proveedor" },
  {
    key: "precio",
    label: "Precio",
    render: (row) => (
      <span className="font-medium">${row.precio.toLocaleString("es-AR")}</span>
    ),
  },
  {
    key: "stock",
    label: "Stock",
    render: (row) => (
      <span
        className={
          row.stock === 0
            ? "text-red-500 font-medium"
            : row.stock < 20
            ? "text-yellow-600 dark:text-yellow-400 font-medium"
            : "text-gray-700 dark:text-gray-300"
        }
      >
        {row.stock}
      </span>
    ),
  },
  {
    key: "estado",
    label: "Estado",
    render: (row) => (
      <span
        className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
          row.estado === "activo"
            ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400"
            : "bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400"
        }`}
      >
        {row.estado === "activo" ? "Activo" : "Inactivo"}
      </span>
    ),
  },
]

const filters: FilterOption[] = [
  {
    key: "categoria",
    label: "Categoria",
    options: [...new Set(PRODUCTOS.map((p) => p.categoria))].map((c) => ({ label: c, value: c })),
  },
  {
    key: "estado",
    label: "Estado",
    options: [
      { label: "Activo", value: "activo" },
      { label: "Inactivo", value: "inactivo" },
    ],
  },
]

export default function ProductosPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [confirmAdd, setConfirmAdd] = useState(false)

  function handleAdd() {
    setConfirmAdd(true)
  }

  function handleConfirmAdd() {
    router.push("/inventario/productos/nuevo")
  }

  return (
    <Layout>
      <DataTable
        title="Productos"
        data={PRODUCTOS}
        columns={columns}
        filters={filters}
        detailBasePath="/inventario/productos"
        addLabel="Nuevo producto"
        onAdd={handleAdd}
        pageSize={10}
      />
      <ConfirmDialog
        open={confirmAdd}
        onOpenChange={setConfirmAdd}
        title="Agregar producto"
        description="Seras redirigido al formulario para crear un nuevo producto. Continuar?"
        confirmLabel="Continuar"
        onConfirm={handleConfirmAdd}
      />
      <Toaster />
    </Layout>
  )
}

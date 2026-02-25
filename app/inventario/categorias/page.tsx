"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Layout from "@/components/kokonutui/layout"
import DataTable, { Column, FilterOption } from "@/components/kokonutui/data-table"
import ConfirmDialog from "@/components/kokonutui/confirm-dialog"
import { Toaster } from "@/components/ui/toaster"
import { CATEGORIAS, Categoria } from "@/lib/mock-data"

const columns: Column<Categoria>[] = [
  { key: "nombre", label: "Nombre" },
  { key: "descripcion", label: "Descripcion" },
  {
    key: "cantidad_productos",
    label: "Productos",
    render: (row) => (
      <span className="inline-flex items-center justify-center min-w-[24px] px-2 py-0.5 rounded-full text-xs font-semibold bg-gray-100 dark:bg-[#1F1F23] text-gray-700 dark:text-gray-300">
        {row.cantidad_productos}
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
    key: "estado",
    label: "Estado",
    options: [
      { label: "Activo", value: "activo" },
      { label: "Inactivo", value: "inactivo" },
    ],
  },
]

export default function CategoriasPage() {
  const router = useRouter()
  const [confirmAdd, setConfirmAdd] = useState(false)

  return (
    <Layout>
      <DataTable
        title="Categorias"
        data={CATEGORIAS}
        columns={columns}
        filters={filters}
        detailBasePath="/inventario/categorias"
        addLabel="Nueva categoria"
        onAdd={() => setConfirmAdd(true)}
        pageSize={10}
      />
      <ConfirmDialog
        open={confirmAdd}
        onOpenChange={setConfirmAdd}
        title="Agregar categoria"
        description="Seras redirigido al formulario para crear una nueva categoria. Continuar?"
        confirmLabel="Continuar"
        onConfirm={() => router.push("/inventario/categorias/nuevo")}
      />
      <Toaster />
    </Layout>
  )
}

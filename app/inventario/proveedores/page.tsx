"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Layout from "@/components/kokonutui/layout"
import DataTable, { Column, FilterOption } from "@/components/kokonutui/data-table"
import ConfirmDialog from "@/components/kokonutui/confirm-dialog"
import { Toaster } from "@/components/ui/toaster"
import { PROVEEDORES, Proveedor } from "@/lib/mock-data"

const columns: Column<Proveedor>[] = [
  { key: "nombre", label: "Nombre" },
  { key: "contacto", label: "Contacto" },
  { key: "email", label: "Email" },
  { key: "telefono", label: "Telefono" },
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

export default function ProveedoresPage() {
  const router = useRouter()
  const [confirmAdd, setConfirmAdd] = useState(false)

  return (
    <Layout>
      <DataTable
        title="Proveedores"
        data={PROVEEDORES}
        columns={columns}
        filters={filters}
        detailBasePath="/inventario/proveedores"
        addLabel="Nuevo proveedor"
        onAdd={() => setConfirmAdd(true)}
        pageSize={10}
      />
      <ConfirmDialog
        open={confirmAdd}
        onOpenChange={setConfirmAdd}
        title="Agregar proveedor"
        description="Seras redirigido al formulario para crear un nuevo proveedor. Continuar?"
        confirmLabel="Continuar"
        onConfirm={() => router.push("/inventario/proveedores/nuevo")}
      />
      <Toaster />
    </Layout>
  )
}

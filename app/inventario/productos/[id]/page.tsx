"use client"

import { use } from "react"
import { notFound } from "next/navigation"
import Layout from "@/components/kokonutui/layout"
import DetailForm, { FieldDef } from "@/components/kokonutui/detail-form"
import { Toaster } from "@/components/ui/toaster"
import { PRODUCTOS, CATEGORIAS, PROVEEDORES } from "@/lib/mock-data"

const fields: FieldDef[] = [
  { key: "nombre", label: "Nombre", required: true, placeholder: "Ej: Agua mineral 500ml" },
  {
    key: "categoria",
    label: "Categoria",
    type: "select",
    required: true,
    options: CATEGORIAS.filter((c) => c.estado === "activo").map((c) => ({
      label: c.nombre,
      value: c.nombre,
    })),
  },
  {
    key: "proveedor",
    label: "Proveedor",
    type: "select",
    required: true,
    options: PROVEEDORES.filter((p) => p.estado === "activo").map((p) => ({
      label: p.nombre,
      value: p.nombre,
    })),
  },
  { key: "precio", label: "Precio ($)", type: "number", required: true, placeholder: "0" },
  { key: "stock", label: "Stock", type: "number", required: true, placeholder: "0" },
  {
    key: "estado",
    label: "Estado",
    type: "select",
    required: true,
    options: [
      { label: "Activo", value: "activo" },
      { label: "Inactivo", value: "inactivo" },
    ],
  },
]

export default function ProductoDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const isNew = id === "nuevo"
  const producto = isNew ? null : PRODUCTOS.find((p) => p.id === id)

  if (!isNew && !producto) notFound()

  const initialData = isNew
    ? { nombre: "", categoria: "", proveedor: "", precio: "", stock: "", estado: "activo" }
    : { ...producto }

  async function handleSave(data: Record<string, any>) {
    // Simulate API call
    await new Promise((r) => setTimeout(r, 600))
  }

  async function handleDelete() {
    // Simulate API call
    await new Promise((r) => setTimeout(r, 600))
  }

  return (
    <Layout>
      <DetailForm
        title={isNew ? "Nuevo producto" : `Editar: ${producto?.nombre}`}
        subtitle={isNew ? "Complete los datos para crear el producto" : `ID: ${producto?.id}`}
        fields={fields}
        initialData={initialData}
        backPath="/inventario/productos"
        isNew={isNew}
        onSave={handleSave}
        onDelete={isNew ? undefined : handleDelete}
      />
      <Toaster />
    </Layout>
  )
}

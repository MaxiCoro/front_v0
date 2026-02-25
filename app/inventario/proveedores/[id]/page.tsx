"use client"

import { use } from "react"
import { notFound } from "next/navigation"
import Layout from "@/components/kokonutui/layout"
import DetailForm, { FieldDef } from "@/components/kokonutui/detail-form"
import { Toaster } from "@/components/ui/toaster"
import { PROVEEDORES } from "@/lib/mock-data"

const fields: FieldDef[] = [
  { key: "nombre", label: "Nombre", required: true, placeholder: "Razon social del proveedor" },
  { key: "contacto", label: "Nombre de contacto", required: true, placeholder: "Ej: Juan Perez" },
  { key: "email", label: "Email", type: "email", required: true, placeholder: "contacto@empresa.com" },
  { key: "telefono", label: "Telefono", placeholder: "Ej: 011-4521-3300" },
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

export default function ProveedorDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const isNew = id === "nuevo"
  const proveedor = isNew ? null : PROVEEDORES.find((p) => p.id === id)

  if (!isNew && !proveedor) notFound()

  const initialData = isNew
    ? { nombre: "", contacto: "", email: "", telefono: "", estado: "activo" }
    : { ...proveedor }

  async function handleSave(data: Record<string, any>) {
    await new Promise((r) => setTimeout(r, 600))
  }

  async function handleDelete() {
    await new Promise((r) => setTimeout(r, 600))
  }

  return (
    <Layout>
      <DetailForm
        title={isNew ? "Nuevo proveedor" : `Editar: ${proveedor?.nombre}`}
        subtitle={isNew ? "Complete los datos para crear el proveedor" : `ID: ${proveedor?.id}`}
        fields={fields}
        initialData={initialData}
        backPath="/inventario/proveedores"
        isNew={isNew}
        onSave={handleSave}
        onDelete={isNew ? undefined : handleDelete}
      />
      <Toaster />
    </Layout>
  )
}

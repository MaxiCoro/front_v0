"use client"

import { use } from "react"
import { notFound } from "next/navigation"
import Layout from "@/components/kokonutui/layout"
import DetailForm, { FieldDef } from "@/components/kokonutui/detail-form"
import { Toaster } from "@/components/ui/toaster"
import { CATEGORIAS } from "@/lib/mock-data"

const fields: FieldDef[] = [
  { key: "nombre", label: "Nombre", required: true, placeholder: "Ej: Bebidas" },
  {
    key: "descripcion",
    label: "Descripcion",
    type: "textarea",
    placeholder: "Descripcion breve de la categoria",
  },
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

export default function CategoriaDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const isNew = id === "nuevo"
  const categoria = isNew ? null : CATEGORIAS.find((c) => c.id === id)

  if (!isNew && !categoria) notFound()

  const initialData = isNew
    ? { nombre: "", descripcion: "", estado: "activo" }
    : { nombre: categoria!.nombre, descripcion: categoria!.descripcion, estado: categoria!.estado }

  async function handleSave(data: Record<string, any>) {
    await new Promise((r) => setTimeout(r, 600))
  }

  async function handleDelete() {
    await new Promise((r) => setTimeout(r, 600))
  }

  return (
    <Layout>
      <DetailForm
        title={isNew ? "Nueva categoria" : `Editar: ${categoria?.nombre}`}
        subtitle={isNew ? "Complete los datos para crear la categoria" : `ID: ${categoria?.id}`}
        fields={fields}
        initialData={initialData}
        backPath="/inventario/categorias"
        isNew={isNew}
        onSave={handleSave}
        onDelete={isNew ? undefined : handleDelete}
      />
      <Toaster />
    </Layout>
  )
}

"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft, Save, Trash2 } from "lucide-react"
import ConfirmDialog from "./confirm-dialog"
import { useToast } from "@/hooks/use-toast"

export interface FieldDef {
  key: string
  label: string
  type?: "text" | "number" | "email" | "textarea" | "select"
  options?: { label: string; value: string }[]
  required?: boolean
  placeholder?: string
  disabled?: boolean
}

interface DetailFormProps {
  title: string
  subtitle?: string
  fields: FieldDef[]
  initialData: Record<string, any>
  backPath: string
  isNew?: boolean
  onSave: (data: Record<string, any>) => Promise<void>
  onDelete?: () => Promise<void>
}

export default function DetailForm({
  title,
  subtitle,
  fields,
  initialData,
  backPath,
  isNew = false,
  onSave,
  onDelete,
}: DetailFormProps) {
  const router = useRouter()
  const { toast } = useToast()
  const [formData, setFormData] = useState<Record<string, any>>(initialData)
  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [confirmSave, setConfirmSave] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(false)

  function handleChange(key: string, value: any) {
    setFormData((prev) => ({ ...prev, [key]: value }))
  }

  async function handleSaveConfirmed() {
    setSaving(true)
    try {
      await onSave(formData)
      toast({
        title: isNew ? "Registro creado" : "Cambios guardados",
        description: isNew
          ? "El registro fue creado correctamente."
          : "Los cambios fueron guardados correctamente.",
      })
      router.push(backPath)
    } catch {
      toast({
        title: "Error",
        description: "Ocurrio un error al guardar. Intentalo nuevamente.",
        variant: "destructive",
      })
    } finally {
      setSaving(false)
    }
  }

  async function handleDeleteConfirmed() {
    if (!onDelete) return
    setDeleting(true)
    try {
      await onDelete()
      toast({
        title: "Registro eliminado",
        description: "El registro fue dado de baja correctamente.",
      })
      router.push(backPath)
    } catch {
      toast({
        title: "Error",
        description: "Ocurrio un error al eliminar. Intentalo nuevamente.",
        variant: "destructive",
      })
    } finally {
      setDeleting(false)
    }
  }

  return (
    <>
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Back + title */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => router.push(backPath)}
            className="p-2 rounded-lg border border-gray-200 dark:border-[#1F1F23] text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-[#1F1F23] transition-colors"
            aria-label="Volver"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div>
            <h1 className="text-xl font-semibold text-gray-900 dark:text-white">{title}</h1>
            {subtitle && <p className="text-sm text-gray-500 dark:text-gray-400">{subtitle}</p>}
          </div>
        </div>

        {/* Form card */}
        <div className="bg-white dark:bg-[#0F0F12] rounded-xl border border-gray-200 dark:border-[#1F1F23] p-6 space-y-5">
          {fields.map((field) => (
            <div key={field.key} className="flex flex-col gap-1.5">
              <label
                htmlFor={field.key}
                className="text-sm font-medium text-gray-700 dark:text-gray-300"
              >
                {field.label}
                {field.required && <span className="text-red-500 ml-1">*</span>}
              </label>

              {field.type === "textarea" ? (
                <textarea
                  id={field.key}
                  rows={3}
                  value={formData[field.key] ?? ""}
                  onChange={(e) => handleChange(field.key, e.target.value)}
                  placeholder={field.placeholder}
                  disabled={field.disabled}
                  className="px-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-[#1F1F23] bg-gray-50 dark:bg-[#1a1a1f] text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-white/20 resize-none disabled:opacity-50"
                />
              ) : field.type === "select" ? (
                <select
                  id={field.key}
                  value={formData[field.key] ?? ""}
                  onChange={(e) => handleChange(field.key, e.target.value)}
                  disabled={field.disabled}
                  className="px-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-[#1F1F23] bg-gray-50 dark:bg-[#1a1a1f] text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-white/20 disabled:opacity-50"
                >
                  <option value="">Seleccionar...</option>
                  {field.options?.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  id={field.key}
                  type={field.type ?? "text"}
                  value={formData[field.key] ?? ""}
                  onChange={(e) => handleChange(field.key, e.target.value)}
                  placeholder={field.placeholder}
                  disabled={field.disabled}
                  className="px-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-[#1F1F23] bg-gray-50 dark:bg-[#1a1a1f] text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-white/20 disabled:opacity-50"
                />
              )}
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between">
          {onDelete && !isNew ? (
            <button
              type="button"
              onClick={() => setConfirmDelete(true)}
              disabled={deleting}
              className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg border border-red-200 dark:border-red-900/40 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors disabled:opacity-50"
            >
              <Trash2 className="h-4 w-4" />
              Dar de baja
            </button>
          ) : (
            <div />
          )}
          <button
            type="button"
            onClick={() => setConfirmSave(true)}
            disabled={saving}
            className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 hover:bg-zinc-700 dark:hover:bg-gray-200 transition-colors font-medium disabled:opacity-50"
          >
            <Save className="h-4 w-4" />
            {saving ? "Guardando..." : isNew ? "Crear" : "Guardar cambios"}
          </button>
        </div>
      </div>

      {/* Confirm Save */}
      <ConfirmDialog
        open={confirmSave}
        onOpenChange={setConfirmSave}
        title={isNew ? "Confirmar creacion" : "Confirmar cambios"}
        description={
          isNew
            ? "Se creara un nuevo registro con los datos ingresados. Confirmas?"
            : "Se guardaran los cambios realizados. Confirmas?"
        }
        confirmLabel={isNew ? "Crear" : "Guardar"}
        onConfirm={handleSaveConfirmed}
      />

      {/* Confirm Delete */}
      <ConfirmDialog
        open={confirmDelete}
        onOpenChange={setConfirmDelete}
        title="Confirmar baja"
        description="Esta accion dara de baja el registro. No se eliminara permanentemente pero dejara de estar disponible. Confirmas?"
        confirmLabel="Dar de baja"
        cancelLabel="Cancelar"
        variant="destructive"
        onConfirm={handleDeleteConfirmed}
      />
    </>
  )
}

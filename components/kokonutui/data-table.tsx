"use client"

import { useState, useMemo, useRef, useEffect } from "react"
import { Search, Plus, ChevronLeft, ChevronRight, SlidersHorizontal, ExternalLink, X } from "lucide-react"
import { useRouter } from "next/navigation"

export interface Column<T> {
  key: keyof T | string
  label: string
  render?: (row: T) => React.ReactNode
}

export interface FilterOption {
  key: string
  label: string
  options: { label: string; value: string }[]
}

interface DataTableProps<T extends { id: string | number }> {
  title: string
  data: T[]
  columns: Column<T>[]
  filters?: FilterOption[]
  detailBasePath: string
  addLabel?: string
  onAdd?: () => void
  pageSize?: number
}

export default function DataTable<T extends { id: string | number }>({
  title,
  data,
  columns,
  filters = [],
  detailBasePath,
  addLabel = "Agregar",
  onAdd,
  pageSize = 10,
}: DataTableProps<T>) {
  const router = useRouter()
  const [search, setSearch] = useState("")
  const [page, setPage] = useState(1)
  const [activeFilters, setActiveFilters] = useState<Record<string, string>>({})
  const [filtersOpen, setFiltersOpen] = useState(false)
  const filtersRef = useRef<HTMLDivElement>(null)
  const filtersBtnRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        filtersRef.current &&
        !filtersRef.current.contains(e.target as Node) &&
        filtersBtnRef.current &&
        !filtersBtnRef.current.contains(e.target as Node)
      ) {
        setFiltersOpen(false)
      }
    }
    if (filtersOpen) document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [filtersOpen])

  const filtered = useMemo(() => {
    let rows = data

    // Search across all string-value fields
    if (search.trim()) {
      const q = search.toLowerCase()
      rows = rows.filter((row) =>
        columns.some((col) => {
          const val = (row as any)[col.key]
          return typeof val === "string" && val.toLowerCase().includes(q)
        })
      )
    }

    // Apply dropdown filters
    Object.entries(activeFilters).forEach(([key, val]) => {
      if (val) {
        rows = rows.filter((row) => String((row as any)[key]) === val)
      }
    })

    return rows
  }, [data, search, activeFilters, columns])

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const currentPage = Math.min(page, totalPages)
  const paginated = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize)

  function handleFilterChange(key: string, value: string) {
    setActiveFilters((prev) => ({ ...prev, [key]: value }))
    setPage(1)
  }

  function handleSearch(val: string) {
    setSearch(val)
    setPage(1)
  }

  const activeFilterCount = Object.values(activeFilters).filter(Boolean).length

  return (
    <div className="bg-white dark:bg-[#0F0F12] rounded-xl border border-gray-200 dark:border-[#1F1F23] flex flex-col">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-200 dark:border-[#1F1F23] flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">{title}</h2>
        <div className="flex items-center gap-2 flex-wrap">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar por nombre..."
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
              className="pl-9 pr-4 py-2 text-sm rounded-lg border border-gray-200 dark:border-[#1F1F23] bg-gray-50 dark:bg-[#1F1F23] text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-white/20 w-56"
            />
          </div>

          {/* Filters toggle */}
          {filters.length > 0 && (
            <button
              type="button"
              onClick={() => setFiltersOpen(!filtersOpen)}
              className={`flex items-center gap-1.5 px-3 py-2 text-sm rounded-lg border transition-colors ${
                activeFilterCount > 0
                  ? "border-zinc-900 dark:border-white bg-zinc-900 dark:bg-white text-white dark:text-zinc-900"
                  : "border-gray-200 dark:border-[#1F1F23] bg-gray-50 dark:bg-[#1F1F23] text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-[#2a2a30]"
              }`}
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filtros
              {activeFilterCount > 0 && (
                <span className="ml-1 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white rounded-full text-xs w-4 h-4 flex items-center justify-center font-semibold">
                  {activeFilterCount}
                </span>
              )}
            </button>
          )}

          {/* Add button */}
          <button
            type="button"
            onClick={onAdd}
            className="flex items-center gap-1.5 px-3 py-2 text-sm rounded-lg bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 hover:bg-zinc-700 dark:hover:bg-gray-200 transition-colors font-medium"
          >
            <Plus className="h-4 w-4" />
            {addLabel}
          </button>
        </div>
      </div>

      {/* Filters panel */}
      {filtersOpen && filters.length > 0 && (
        <div className="px-6 py-3 border-b border-gray-200 dark:border-[#1F1F23] flex flex-wrap gap-3 bg-gray-50 dark:bg-[#1a1a1f]">
          {filters.map((f) => (
            <div key={f.key} className="flex flex-col gap-1">
              <label className="text-xs font-medium text-gray-500 dark:text-gray-400">{f.label}</label>
              <select
                value={activeFilters[f.key] || ""}
                onChange={(e) => handleFilterChange(f.key, e.target.value)}
                className="text-sm rounded-lg border border-gray-200 dark:border-[#1F1F23] bg-white dark:bg-[#0F0F12] text-gray-900 dark:text-white px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-white/20"
              >
                <option value="">Todos</option>
                {f.options.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
          ))}
          {activeFilterCount > 0 && (
            <div className="flex items-end">
              <button
                type="button"
                onClick={() => { setActiveFilters({}); setPage(1) }}
                className="text-xs text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 underline"
              >
                Limpiar filtros
              </button>
            </div>
          )}
        </div>
      )}

      {/* Table */}
      <div className="overflow-x-auto flex-1">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200 dark:border-[#1F1F23] bg-gray-50 dark:bg-[#1a1a1f]">
              {columns.map((col) => (
                <th
                  key={String(col.key)}
                  className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400"
                >
                  {col.label}
                </th>
              ))}
              <th className="px-6 py-3 text-right text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                Detalle
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-[#1F1F23]">
            {paginated.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length + 1}
                  className="px-6 py-12 text-center text-gray-400 dark:text-gray-500"
                >
                  No se encontraron resultados.
                </td>
              </tr>
            ) : (
              paginated.map((row) => (
                <tr
                  key={row.id}
                  className="hover:bg-gray-50 dark:hover:bg-[#1a1a1f] transition-colors"
                >
                  {columns.map((col) => (
                    <td key={String(col.key)} className="px-6 py-4 text-gray-700 dark:text-gray-300">
                      {col.render
                        ? col.render(row)
                        : String((row as any)[col.key] ?? "")}
                    </td>
                  ))}
                  <td className="px-6 py-4 text-right">
                    <button
                      type="button"
                      onClick={() => router.push(`${detailBasePath}/${row.id}`)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-lg border border-gray-200 dark:border-[#1F1F23] text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-[#1F1F23] hover:text-gray-900 dark:hover:text-white transition-colors"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Ver detalle
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="px-6 py-4 border-t border-gray-200 dark:border-[#1F1F23] flex items-center justify-between">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          {filtered.length === 0
            ? "0 resultados"
            : `${(currentPage - 1) * pageSize + 1}–${Math.min(currentPage * pageSize, filtered.length)} de ${filtered.length} resultados`}
        </p>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="p-1.5 rounded-lg border border-gray-200 dark:border-[#1F1F23] text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-[#1F1F23] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1)
            .filter((p) => p === 1 || p === totalPages || Math.abs(p - currentPage) <= 1)
            .reduce<(number | "...")[]>((acc, p, idx, arr) => {
              if (idx > 0 && p - (arr[idx - 1] as number) > 1) acc.push("...")
              acc.push(p)
              return acc
            }, [])
            .map((p, idx) =>
              p === "..." ? (
                <span key={`ellipsis-${idx}`} className="px-2 text-gray-400 text-sm">…</span>
              ) : (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPage(p as number)}
                  className={`min-w-[32px] h-8 px-2 rounded-lg text-sm transition-colors ${
                    currentPage === p
                      ? "bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-semibold"
                      : "border border-gray-200 dark:border-[#1F1F23] text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-[#1F1F23]"
                  }`}
                >
                  {p}
                </button>
              )
            )}
          <button
            type="button"
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="p-1.5 rounded-lg border border-gray-200 dark:border-[#1F1F23] text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-[#1F1F23] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  )
}

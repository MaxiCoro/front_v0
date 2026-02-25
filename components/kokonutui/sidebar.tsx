"use client"

import {
  Home,
  ShoppingCart,
  History,
  CreditCard,
  Package,
  Tag,
  Truck,
  Users2,
  UserX,
  BarChart2,
  Archive,
  Users,
  Settings,
  Menu,
  ChevronDown,
} from "lucide-react"

import Link from "next/link"
import { useState } from "react"
import Image from "next/image"

interface NavGroupProps {
  label: string
  icon: any
  children: React.ReactNode
  defaultOpen?: boolean
}

export default function Sidebar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  function handleNavigation() {
    setIsMobileMenuOpen(false)
  }

  function NavItem({
    href,
    icon: Icon,
    children,
    sub,
  }: {
    href: string
    icon: any
    children: React.ReactNode
    sub?: boolean
  }) {
    return (
      <Link
        href={href}
        onClick={handleNavigation}
        className={`flex items-center py-2 text-sm rounded-md transition-colors text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-[#1F1F23] ${sub ? "pl-9 pr-3" : "px-3"}`}
      >
        <Icon className="h-4 w-4 mr-3 flex-shrink-0" />
        {children}
      </Link>
    )
  }

  function NavGroup({ label, icon: Icon, children, defaultOpen = false }: NavGroupProps) {
    const [open, setOpen] = useState(defaultOpen)
    return (
      <div>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="w-full flex items-center justify-between px-3 py-2 text-sm rounded-md transition-colors text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-[#1F1F23]"
        >
          <span className="flex items-center">
            <Icon className="h-4 w-4 mr-3 flex-shrink-0" />
            {label}
          </span>
          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          />
        </button>
        {open && <div className="mt-0.5 space-y-0.5">{children}</div>}
      </div>
    )
  }

  return (
    <>
      <button
        type="button"
        className="lg:hidden fixed top-4 left-4 z-[70] p-2 rounded-lg bg-white dark:bg-[#0F0F12] shadow-md"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      >
        <Menu className="h-5 w-5 text-gray-600 dark:text-gray-300" />
      </button>
      <nav
        className={`
                fixed inset-y-0 left-0 z-[70] w-64 bg-white dark:bg-[#0F0F12] transform transition-transform duration-200 ease-in-out
                lg:translate-x-0 lg:static lg:w-64 border-r border-gray-200 dark:border-[#1F1F23]
                ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"}
            `}
      >
        <div className="h-full flex flex-col">
          <Link
            href="/"
            className="h-16 px-6 flex items-center border-b border-gray-200 dark:border-[#1F1F23]"
          >
            <div className="flex items-center gap-3">
              <Image
                src="https://kokonutui.com/logo.svg"
                alt="Logo"
                width={32}
                height={32}
                className="flex-shrink-0 hidden dark:block"
              />
              <Image
                src="https://kokonutui.com/logo-black.svg"
                alt="Logo"
                width={32}
                height={32}
                className="flex-shrink-0 block dark:hidden"
              />
              <span className="text-lg font-semibold text-gray-900 dark:text-white">
                Mi Negocio
              </span>
            </div>
          </Link>

          <div className="flex-1 overflow-y-auto py-4 px-4">
            <div className="space-y-6">
              {/* Principal */}
              <div>
                <div className="px-3 mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Principal
                </div>
                <div className="space-y-1">
                  <NavItem href="/dashboard" icon={Home}>
                    Dashboard
                  </NavItem>

                  <NavGroup label="Ventas" icon={ShoppingCart} defaultOpen>
                    <NavItem href="#" icon={ShoppingCart} sub>
                      Nueva venta
                    </NavItem>
                    <NavItem href="#" icon={History} sub>
                      Historial
                    </NavItem>
                    <NavItem href="#" icon={CreditCard} sub>
                      Metodos de pago
                    </NavItem>
                  </NavGroup>

                  <NavGroup label="Inventario" icon={Package}>
                    <NavItem href="/inventario/productos" icon={Package} sub>
                      Productos
                    </NavItem>
                    <NavItem href="/inventario/categorias" icon={Tag} sub>
                      Categorias
                    </NavItem>
                    <NavItem href="/inventario/proveedores" icon={Truck} sub>
                      Proveedores
                    </NavItem>
                  </NavGroup>

                  <NavGroup label="Clientes" icon={Users2}>
                    <NavItem href="#" icon={Users2} sub>
                      Cuentas
                    </NavItem>
                    <NavItem href="#" icon={UserX} sub>
                      Deudores
                    </NavItem>
                  </NavGroup>
                </div>
              </div>

              {/* Administracion */}
              <div>
                <div className="px-3 mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Administracion
                </div>
                <div className="space-y-1">
                  <NavItem href="#" icon={BarChart2}>
                    Reportes
                  </NavItem>
                  <NavItem href="#" icon={Archive}>
                    Cajas
                  </NavItem>
                  <NavItem href="#" icon={Users}>
                    Usuarios
                  </NavItem>
                  <NavItem href="#" icon={Settings}>
                    Configuracion
                  </NavItem>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-[65] lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </>
  )
}


// Types mapped from real entities

export interface Producto {
  id: number
  barcode?: string
  name: string
  description?: string
  priceBuy: number
  priceSell: number
  stock: number
  stockMin?: number
  isAlertableStock: boolean
  category?: string
  provider?: string
  isActive: boolean
  createdAt: string
  createdBy: string
}

export interface Categoria {
  id: number
  name: string
  description?: string
  isActive: boolean
  createdAt: string
  createdBy: string
}

export interface Proveedor {
  id: number
  name: string
  description?: string
  cellphone?: string
  address?: string
  isActive: boolean
  createdAt: string
  createdBy: string
}

export const CATEGORIAS: Categoria[] = [
  { id: 1, name: "Bebidas", description: "Aguas, gaseosas, jugos y bebidas en general", isActive: true, createdAt: "2024-01-10", createdBy: "admin" },
  { id: 2, name: "Lacteos", description: "Leches, quesos, yogures y derivados", isActive: true, createdAt: "2024-01-10", createdBy: "admin" },
  { id: 3, name: "Panaderia", description: "Pan, facturas, medialunas y bolleria", isActive: true, createdAt: "2024-01-10", createdBy: "admin" },
  { id: 4, name: "Limpieza", description: "Productos de limpieza y hogar", isActive: true, createdAt: "2024-01-15", createdBy: "admin" },
  { id: 5, name: "Golosinas", description: "Caramelos, chocolates y snacks", isActive: true, createdAt: "2024-01-15", createdBy: "admin" },
  { id: 6, name: "Congelados", description: "Alimentos congelados y refrigerados", isActive: false, createdAt: "2024-01-20", createdBy: "admin" },
  { id: 7, name: "Fiambres", description: "Fiambres y embutidos", isActive: true, createdAt: "2024-01-20", createdBy: "admin" },
  { id: 8, name: "Frutas y Verduras", description: "Productos frescos de temporada", isActive: true, createdAt: "2024-02-01", createdBy: "admin" },
  { id: 9, name: "Enlatados", description: "Conservas y enlatados varios", isActive: true, createdAt: "2024-02-01", createdBy: "admin" },
  { id: 10, name: "Cereales", description: "Cereales, granolas y barras de cereal", isActive: true, createdAt: "2024-02-10", createdBy: "admin" },
  { id: 11, name: "Mascotas", description: "Alimentos y accesorios para mascotas", isActive: true, createdAt: "2024-02-10", createdBy: "admin" },
  { id: 12, name: "Ferreteria", description: "Articulos de ferreteria y bricolaje", isActive: false, createdAt: "2024-02-15", createdBy: "admin" },
]

export const PROVEEDORES: Proveedor[] = [
  { id: 1, name: "Distribuidora Norte S.A.", description: "Distribuidor mayorista zona norte", cellphone: "011-4521-3300", address: "Av. San Martin 1234, CABA", isActive: true, createdAt: "2024-01-05", createdBy: "admin" },
  { id: 2, name: "Alimentos del Sur SRL", description: "Proveedor de panaderia y alimentos", cellphone: "011-4872-1100", address: "Calle Belgrano 456, La Matanza", isActive: true, createdAt: "2024-01-05", createdBy: "admin" },
  { id: 3, name: "Lacteos Pampa", description: "Especialistas en productos lacteos", cellphone: "011-3312-5500", address: "Ruta 3 Km 45, Lujan", isActive: true, createdAt: "2024-01-10", createdBy: "admin" },
  { id: 4, name: "Bebidas SA", description: "Distribuidora de bebidas y gaseosas", cellphone: "011-4100-9900", address: "Av. Rivadavia 789, CABA", isActive: true, createdAt: "2024-01-10", createdBy: "admin" },
  { id: 5, name: "Limpieza Total", description: "Productos de limpieza e higiene", cellphone: "011-4200-7700", address: "Av. Corrientes 321, CABA", isActive: true, createdAt: "2024-01-15", createdBy: "admin" },
  { id: 6, name: "Golosinas Express", description: "Confiteria y snacks al por mayor", cellphone: "011-4300-8800", address: "Calle Mitre 654, Quilmes", isActive: false, createdAt: "2024-01-15", createdBy: "admin" },
  { id: 7, name: "Frio Center", description: "Alimentos congelados y refrigerados", cellphone: "011-4400-6600", address: "Parque Industrial Tigre, Lote 12", isActive: true, createdAt: "2024-01-20", createdBy: "admin" },
  { id: 8, name: "Campo Verde", description: "Frutas y verduras frescas", cellphone: "011-4500-5500", address: "Mercado Central, Puesto 88", isActive: true, createdAt: "2024-01-20", createdBy: "admin" },
  { id: 9, name: "Conservas Rio", description: "Enlatados y conservas importadas", cellphone: "011-4600-4400", address: "Dock Sud, Galpón 7", isActive: true, createdAt: "2024-02-01", createdBy: "admin" },
  { id: 10, name: "Cereales Premium", description: "Cereales y productos naturales", cellphone: "011-4700-3300", address: "Av. del Libertador 999, Vicente Lopez", isActive: true, createdAt: "2024-02-01", createdBy: "admin" },
  { id: 11, name: "PetFood Co.", description: "Alimentos y accesorios para mascotas", cellphone: "011-4800-2200", address: "Calle Laprida 111, Moron", isActive: true, createdAt: "2024-02-10", createdBy: "admin" },
  { id: 12, name: "Ferremax SRL", description: "Ferreteria y materiales de construccion", cellphone: "011-4900-1100", address: "Ruta 8 Km 20, Ituzaingo", isActive: false, createdAt: "2024-02-10", createdBy: "admin" },
]

export const PRODUCTOS: Producto[] = [
  { id: 1, barcode: "7790001000001", name: "Agua mineral 500ml", description: "Agua mineral sin gas 500ml", priceBuy: 200, priceSell: 350, stock: 120, stockMin: 20, isAlertableStock: true, category: "Bebidas", provider: "Bebidas SA", isActive: true, createdAt: "2024-01-15", createdBy: "admin" },
  { id: 2, barcode: "7790001000002", name: "Coca Cola 1.5L", description: "Gaseosa cola 1.5 litros", priceBuy: 750, priceSell: 1200, stock: 85, stockMin: 15, isAlertableStock: true, category: "Bebidas", provider: "Bebidas SA", isActive: true, createdAt: "2024-01-15", createdBy: "admin" },
  { id: 3, barcode: "7790001000003", name: "Leche entera 1L", description: "Leche entera larga vida 1 litro", priceBuy: 500, priceSell: 820, stock: 60, stockMin: 20, isAlertableStock: true, category: "Lacteos", provider: "Lacteos Pampa", isActive: true, createdAt: "2024-01-15", createdBy: "admin" },
  { id: 4, barcode: "7790001000004", name: "Yogur frutado 200g", description: "Yogur con frutas 200g", priceBuy: 280, priceSell: 450, stock: 40, stockMin: 10, isAlertableStock: true, category: "Lacteos", provider: "Lacteos Pampa", isActive: true, createdAt: "2024-01-20", createdBy: "admin" },
  { id: 5, barcode: "7790001000005", name: "Pan de molde", description: "Pan lactal de molde 600g", priceBuy: 400, priceSell: 650, stock: 30, stockMin: 10, isAlertableStock: true, category: "Panaderia", provider: "Alimentos del Sur SRL", isActive: true, createdAt: "2024-01-20", createdBy: "admin" },
  { id: 6, barcode: "7790001000006", name: "Detergente 750ml", description: "Detergente limon 750ml", priceBuy: 600, priceSell: 980, stock: 55, stockMin: 12, isAlertableStock: true, category: "Limpieza", provider: "Limpieza Total", isActive: true, createdAt: "2024-01-20", createdBy: "admin" },
  { id: 7, barcode: "7790001000007", name: "Lavandina 1L", description: "Lavandina concentrada 1 litro", priceBuy: 260, priceSell: 430, stock: 70, stockMin: 15, isAlertableStock: true, category: "Limpieza", provider: "Limpieza Total", isActive: true, createdAt: "2024-01-25", createdBy: "admin" },
  { id: 8, barcode: "7790001000008", name: "Alfajor triple", description: "Alfajor de chocolate triple capa", priceBuy: 230, priceSell: 380, stock: 200, stockMin: 30, isAlertableStock: true, category: "Golosinas", provider: "Golosinas Express", isActive: true, createdAt: "2024-01-25", createdBy: "admin" },
  { id: 9, barcode: "7790001000009", name: "Papas fritas 200g", description: "Papas fritas sabor natural 200g", priceBuy: 440, priceSell: 720, stock: 150, stockMin: 20, isAlertableStock: true, category: "Golosinas", provider: "Golosinas Express", isActive: true, createdAt: "2024-01-25", createdBy: "admin" },
  { id: 10, barcode: "7790001000010", name: "Medialunas x6", description: "Medialunas de manteca x6 unidades", priceBuy: 560, priceSell: 900, stock: 25, stockMin: 8, isAlertableStock: true, category: "Panaderia", provider: "Alimentos del Sur SRL", isActive: true, createdAt: "2024-02-01", createdBy: "admin" },
  { id: 11, barcode: "7790001000011", name: "Queso cremoso 400g", description: "Queso cremoso untable 400g", priceBuy: 1100, priceSell: 1800, stock: 20, stockMin: 8, isAlertableStock: true, category: "Lacteos", provider: "Lacteos Pampa", isActive: true, createdAt: "2024-02-01", createdBy: "admin" },
  { id: 12, barcode: "7790001000012", name: "Naranja x kg", description: "Naranjas frescas por kilogramo", priceBuy: 380, priceSell: 600, stock: 80, stockMin: 20, isAlertableStock: false, category: "Frutas y Verduras", provider: "Campo Verde", isActive: true, createdAt: "2024-02-05", createdBy: "admin" },
  { id: 13, barcode: "7790001000013", name: "Tomate x kg", description: "Tomates frescos por kilogramo", priceBuy: 460, priceSell: 750, stock: 60, stockMin: 20, isAlertableStock: false, category: "Frutas y Verduras", provider: "Campo Verde", isActive: true, createdAt: "2024-02-05", createdBy: "admin" },
  { id: 14, barcode: "7790001000014", name: "Atun en lata 170g", description: "Atun al natural en lata 170g", priceBuy: 540, priceSell: 890, stock: 95, stockMin: 15, isAlertableStock: true, category: "Enlatados", provider: "Conservas Rio", isActive: true, createdAt: "2024-02-10", createdBy: "admin" },
  { id: 15, barcode: "7790001000015", name: "Arvejas en lata 400g", description: "Arvejas en conserva 400g", priceBuy: 320, priceSell: 520, stock: 45, stockMin: 10, isAlertableStock: true, category: "Enlatados", provider: "Conservas Rio", isActive: true, createdAt: "2024-02-10", createdBy: "admin" },
  { id: 16, barcode: "7790001000016", name: "Granola 500g", description: "Granola artesanal 500g", priceBuy: 680, priceSell: 1100, stock: 35, stockMin: 10, isAlertableStock: true, category: "Cereales", provider: "Cereales Premium", isActive: true, createdAt: "2024-02-15", createdBy: "admin" },
  { id: 17, barcode: "7790001000017", name: "Alimento perro 3kg", description: "Alimento balanceado para perros adultos 3kg", priceBuy: 2000, priceSell: 3200, stock: 15, stockMin: 5, isAlertableStock: true, category: "Mascotas", provider: "PetFood Co.", isActive: true, createdAt: "2024-02-15", createdBy: "admin" },
  { id: 18, barcode: "7790001000018", name: "Jamon cocido 200g", description: "Jamon cocido premium 200g", priceBuy: 870, priceSell: 1400, stock: 22, stockMin: 8, isAlertableStock: true, category: "Fiambres", provider: "Distribuidora Norte S.A.", isActive: true, createdAt: "2024-02-20", createdBy: "admin" },
  { id: 19, barcode: "7790001000019", name: "Salame 150g", description: "Salame de campo 150g", priceBuy: 1020, priceSell: 1650, stock: 18, stockMin: 6, isAlertableStock: true, category: "Fiambres", provider: "Distribuidora Norte S.A.", isActive: true, createdAt: "2024-02-20", createdBy: "admin" },
  { id: 20, barcode: "7790001000020", name: "Jugo citrus 1L", description: "Jugo de citricos 1 litro", priceBuy: 420, priceSell: 680, stock: 55, stockMin: 12, isAlertableStock: true, category: "Bebidas", provider: "Bebidas SA", isActive: true, createdAt: "2024-02-20", createdBy: "admin" },
  { id: 21, barcode: "7790001000021", name: "Helado palito frutilla", description: "Palito de helado sabor frutilla", priceBuy: 210, priceSell: 350, stock: 0, stockMin: 10, isAlertableStock: true, category: "Congelados", provider: "Frio Center", isActive: false, createdAt: "2024-03-01", createdBy: "admin" },
  { id: 22, barcode: "7790001000022", name: "Escoba", description: "Escoba plastica con palo", priceBuy: 740, priceSell: 1200, stock: 8, stockMin: 4, isAlertableStock: true, category: "Limpieza", provider: "Limpieza Total", isActive: true, createdAt: "2024-03-01", createdBy: "admin" },
  { id: 23, barcode: "7790001000023", name: "Chocolate con leche 100g", description: "Tableta de chocolate con leche 100g", priceBuy: 280, priceSell: 450, stock: 180, stockMin: 25, isAlertableStock: true, category: "Golosinas", provider: "Golosinas Express", isActive: true, createdAt: "2024-03-05", createdBy: "admin" },
  { id: 24, barcode: "7790001000024", name: "Cereal de maiz 300g", description: "Cereal de maiz tostado 300g", priceBuy: 540, priceSell: 870, stock: 42, stockMin: 10, isAlertableStock: true, category: "Cereales", provider: "Cereales Premium", isActive: true, createdAt: "2024-03-05", createdBy: "admin" },
  { id: 25, barcode: "7790001000025", name: "Yerba 500g", description: "Yerba mate seleccionada 500g", priceBuy: 840, priceSell: 1350, stock: 70, stockMin: 15, isAlertableStock: true, category: "Bebidas", provider: "Distribuidora Norte S.A.", isActive: true, createdAt: "2024-03-10", createdBy: "admin" },
]

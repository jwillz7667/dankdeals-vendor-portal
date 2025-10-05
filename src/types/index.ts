import { Database } from './database'

export type Product = Database['public']['Tables']['products']['Row']
export type ProductInsert = Database['public']['Tables']['products']['Insert']
export type ProductUpdate = Database['public']['Tables']['products']['Update']

export type Order = Database['public']['Tables']['orders']['Row']
export type OrderInsert = Database['public']['Tables']['orders']['Insert']
export type OrderUpdate = Database['public']['Tables']['orders']['Update']

export type OrderItem = Database['public']['Tables']['order_items']['Row']

export type Vendor = Database['public']['Tables']['vendors']['Row']
export type VendorInsert = Database['public']['Tables']['vendors']['Insert']
export type VendorUpdate = Database['public']['Tables']['vendors']['Update']

export type Courier = Database['public']['Tables']['couriers']['Row']

export type OrderStatus = 'pending' | 'confirmed' | 'preparing' | 'ready' | 'in_transit' | 'delivered' | 'cancelled'
export type ProductCategory = 'flower' | 'edibles' | 'vapes' | 'concentrates' | 'topicals' | 'accessories'
export type StrainType = 'sativa' | 'indica' | 'hybrid'

export interface DashboardStats {
  totalRevenue: number
  revenueChange: number
  totalOrders: number
  ordersChange: number
  averageOrderValue: number
  aovChange: number
  totalCustomers: number
  customersChange: number
}

export interface OrderWithDetails extends Order {
  customer: {
    id: string
    name: string
    email: string
    phone: string
  }
  courier: {
    id: string
    name: string
    phone: string
    vehicle_type: string
  } | null
  items: Array<OrderItem & {
    product: Product
  }>
}

export interface ProductFormData {
  name: string
  description: string
  category: ProductCategory
  strain_type?: StrainType
  thc_content: number
  cbd_content: number
  price: number
  variants: Array<{
    size: string
    price: number
    stock: number
  }>
  effects: string[]
  terpenes: string[]
  images: string[]
}

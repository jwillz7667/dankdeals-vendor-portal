export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          first_name: string | null
          last_name: string | null
          phone: string | null
          role: 'customer' | 'vendor' | 'courier' | 'admin'
          avatar_url: string | null
          date_of_birth: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          first_name?: string | null
          last_name?: string | null
          phone?: string | null
          role?: 'customer' | 'vendor' | 'courier' | 'admin'
          avatar_url?: string | null
          date_of_birth?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          first_name?: string | null
          last_name?: string | null
          phone?: string | null
          role?: 'customer' | 'vendor' | 'courier' | 'admin'
          avatar_url?: string | null
          date_of_birth?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      vendors: {
        Row: {
          id: string
          user_id: string
          business_name: string
          license_number: string
          address: string
          city: string
          state: string
          zip_code: string
          phone: string
          email: string
          rating: number
          total_orders: number
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          business_name: string
          license_number: string
          address: string
          city: string
          state: string
          zip_code: string
          phone: string
          email: string
          rating?: number
          total_orders?: number
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          business_name?: string
          license_number?: string
          address?: string
          city?: string
          state?: string
          zip_code?: string
          phone?: string
          email?: string
          rating?: number
          total_orders?: number
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      products: {
        Row: {
          id: string
          vendor_id: string
          name: string
          description: string
          category: 'flower' | 'edibles' | 'vapes' | 'concentrates' | 'topicals' | 'accessories'
          strain_type: 'sativa' | 'indica' | 'hybrid' | null
          thc_content: number
          cbd_content: number
          price: number
          images: string[]
          effects: string[]
          terpenes: string[]
          is_active: boolean
          stock_quantity: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          vendor_id: string
          name: string
          description: string
          category: 'flower' | 'edibles' | 'vapes' | 'concentrates' | 'topicals' | 'accessories'
          strain_type?: 'sativa' | 'indica' | 'hybrid' | null
          thc_content: number
          cbd_content: number
          price: number
          images?: string[]
          effects?: string[]
          terpenes?: string[]
          is_active?: boolean
          stock_quantity?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          vendor_id?: string
          name?: string
          description?: string
          category?: 'flower' | 'edibles' | 'vapes' | 'concentrates' | 'topicals' | 'accessories'
          strain_type?: 'sativa' | 'indica' | 'hybrid' | null
          thc_content?: number
          cbd_content?: number
          price?: number
          images?: string[]
          effects?: string[]
          terpenes?: string[]
          is_active?: boolean
          stock_quantity?: number
          created_at?: string
          updated_at?: string
        }
      }
      product_variants: {
        Row: {
          id: string
          product_id: string
          size: string
          price: number
          stock: number
          created_at: string
        }
        Insert: {
          id?: string
          product_id: string
          size: string
          price: number
          stock?: number
          created_at?: string
        }
        Update: {
          id?: string
          product_id?: string
          size?: string
          price?: number
          stock?: number
          created_at?: string
        }
      }
      orders: {
        Row: {
          id: string
          order_number: string
          customer_id: string
          vendor_id: string
          courier_id: string | null
          status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'in_transit' | 'delivered' | 'cancelled'
          subtotal: number
          tax: number
          delivery_fee: number
          tip: number
          total: number
          delivery_address: Json
          delivery_instructions: string | null
          scheduled_delivery: string | null
          payment_method: string
          payment_status: 'pending' | 'completed' | 'failed' | 'refunded'
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          order_number: string
          customer_id: string
          vendor_id: string
          courier_id?: string | null
          status?: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'in_transit' | 'delivered' | 'cancelled'
          subtotal: number
          tax: number
          delivery_fee: number
          tip?: number
          total: number
          delivery_address: Json
          delivery_instructions?: string | null
          scheduled_delivery?: string | null
          payment_method: string
          payment_status?: 'pending' | 'completed' | 'failed' | 'refunded'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          order_number?: string
          customer_id?: string
          vendor_id?: string
          courier_id?: string | null
          status?: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'in_transit' | 'delivered' | 'cancelled'
          subtotal?: number
          tax?: number
          delivery_fee?: number
          tip?: number
          total?: number
          delivery_address?: Json
          delivery_instructions?: string | null
          scheduled_delivery?: string | null
          payment_method?: string
          payment_status?: 'pending' | 'completed' | 'failed' | 'refunded'
          created_at?: string
          updated_at?: string
        }
      }
      order_items: {
        Row: {
          id: string
          order_id: string
          product_id: string
          variant_id: string | null
          quantity: number
          unit_price: number
          total_price: number
          created_at: string
        }
        Insert: {
          id?: string
          order_id: string
          product_id: string
          variant_id?: string | null
          quantity: number
          unit_price: number
          total_price: number
          created_at?: string
        }
        Update: {
          id?: string
          order_id?: string
          product_id?: string
          variant_id?: string | null
          quantity?: number
          unit_price?: number
          total_price?: number
          created_at?: string
        }
      }
      couriers: {
        Row: {
          id: string
          user_id: string
          first_name: string
          last_name: string
          phone: string
          vehicle_type: string | null
          license_plate: string | null
          rating: number
          total_deliveries: number
          is_active: boolean
          current_location: Json | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          first_name: string
          last_name: string
          phone: string
          vehicle_type?: string | null
          license_plate?: string | null
          rating?: number
          total_deliveries?: number
          is_active?: boolean
          current_location?: Json | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          first_name?: string
          last_name?: string
          phone?: string
          vehicle_type?: string | null
          license_plate?: string | null
          rating?: number
          total_deliveries?: number
          is_active?: boolean
          current_location?: Json | null
          created_at?: string
          updated_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}

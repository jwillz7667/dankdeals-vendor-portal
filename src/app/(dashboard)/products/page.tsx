'use client'

import { useQuery } from '@tanstack/react-query'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Plus, Edit, Trash2, Search } from 'lucide-react'
import { Input } from '@/components/ui/input'
import Link from 'next/link'
import { formatCurrency } from '@/lib/utils'
import type { Product } from '@/types'
import { useState } from 'react'

export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState('')

  const { data: products, isLoading } = useQuery({
    queryKey: ['products', searchQuery],
    queryFn: async () => {
      // Mock data - replace with actual Supabase query
      const mockProducts: Product[] = [
        {
          id: '1',
          vendor_id: 'vendor-1',
          name: 'Blue Dream',
          description: 'A balanced hybrid strain with sweet berry aroma',
          category: 'flower',
          strain_type: 'hybrid',
          thc_content: 18.5,
          cbd_content: 0.2,
          price: 45.00,
          images: [],
          effects: ['Relaxed', 'Happy', 'Euphoric'],
          terpenes: ['Myrcene', 'Pinene'],
          is_active: true,
          stock_quantity: 50,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
        {
          id: '2',
          vendor_id: 'vendor-1',
          name: 'Sour Diesel Vape',
          description: 'Energizing sativa vape cartridge',
          category: 'vapes',
          strain_type: 'sativa',
          thc_content: 85.0,
          cbd_content: 0.5,
          price: 55.00,
          images: [],
          effects: ['Energetic', 'Creative', 'Focused'],
          terpenes: ['Limonene', 'Caryophyllene'],
          is_active: true,
          stock_quantity: 30,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
        {
          id: '3',
          vendor_id: 'vendor-1',
          name: 'THC Gummies',
          description: 'Mixed fruit gummies, 10mg THC each',
          category: 'edibles',
          strain_type: null,
          thc_content: 100,
          cbd_content: 0,
          price: 40.00,
          images: [],
          effects: ['Relaxed', 'Happy'],
          terpenes: [],
          is_active: true,
          stock_quantity: 100,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
      ]

      if (searchQuery) {
        return mockProducts.filter(p =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase())
        )
      }
      return mockProducts
    },
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Products</h1>
          <p className="text-muted-foreground">
            Manage your product catalog
          </p>
        </div>
        <Link href="/products/new">
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Add Product
          </Button>
        </Link>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {isLoading ? (
        <div className="text-center py-12">Loading products...</div>
      ) : !products?.length ? (
        <Card className="p-12 text-center">
          <p className="text-muted-foreground">No products found</p>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <Card key={product.id} className="overflow-hidden">
              <div className="aspect-square bg-muted flex items-center justify-center">
                <span className="text-6xl">🌿</span>
              </div>
              <div className="p-4 space-y-3">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-semibold text-lg">{product.name}</h3>
                    <Badge variant={product.is_active ? 'success' : 'destructive'}>
                      {product.is_active ? 'Active' : 'Inactive'}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground capitalize">
                    {product.category} {product.strain_type && `• ${product.strain_type}`}
                  </p>
                </div>

                <p className="text-sm line-clamp-2">{product.description}</p>

                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <p className="text-muted-foreground">THC</p>
                    <p className="font-medium">{product.thc_content}%</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Stock</p>
                    <p className="font-medium">{product.stock_quantity}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t">
                  <p className="text-xl font-bold">{formatCurrency(product.price)}</p>
                  <div className="flex gap-2">
                    <Link href={`/products/${product.id}/edit`}>
                      <Button variant="outline" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </Link>
                    <Button variant="outline" size="sm">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

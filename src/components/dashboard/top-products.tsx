'use client'

import { useQuery } from '@tanstack/react-query'
import { formatCurrency } from '@/lib/utils'
import { TrendingUp } from 'lucide-react'

export function TopProducts() {
  const { data: products } = useQuery({
    queryKey: ['top-products'],
    queryFn: async () => {
      // Mock data - replace with actual API call
      return [
        {
          id: '1',
          name: 'Blue Dream',
          category: 'Flower',
          sales: 45,
          revenue: 2250,
          change: 12,
        },
        {
          id: '2',
          name: 'Sour Diesel Vape',
          category: 'Vapes',
          sales: 38,
          revenue: 1900,
          change: 8,
        },
        {
          id: '3',
          name: 'THC Gummies',
          category: 'Edibles',
          sales: 52,
          revenue: 1560,
          change: 15,
        },
        {
          id: '4',
          name: 'OG Kush',
          category: 'Flower',
          sales: 31,
          revenue: 1550,
          change: -3,
        },
      ]
    },
  })

  if (!products) {
    return <div>Loading...</div>
  }

  return (
    <div className="space-y-4">
      {products.map((product, index) => (
        <div
          key={product.id}
          className="flex items-center justify-between p-3 rounded-lg border hover:bg-muted/50 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary font-semibold text-sm">
              {index + 1}
            </div>
            <div>
              <p className="font-medium">{product.name}</p>
              <p className="text-sm text-muted-foreground">{product.category}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="font-semibold">{formatCurrency(product.revenue)}</p>
            <div className="flex items-center text-xs">
              <TrendingUp
                className={`h-3 w-3 mr-1 ${
                  product.change >= 0 ? 'text-green-600' : 'text-red-600'
                }`}
              />
              <span className={product.change >= 0 ? 'text-green-600' : 'text-red-600'}>
                {product.change >= 0 ? '+' : ''}{product.change}%
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

'use client'

import { useQuery } from '@tanstack/react-query'
import { Badge } from '@/components/ui/badge'
import { formatCurrency, formatDateTime } from '@/lib/utils'
import { Eye } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export function RecentOrders() {
  const { data: orders } = useQuery({
    queryKey: ['recent-orders'],
    queryFn: async () => {
      // Mock data - replace with actual API call
      return [
        {
          id: '1',
          order_number: 'ORD-001',
          customer: { name: 'John Doe' },
          total: 145.50,
          status: 'delivered' as const,
          created_at: new Date().toISOString(),
        },
        {
          id: '2',
          order_number: 'ORD-002',
          customer: { name: 'Jane Smith' },
          total: 289.00,
          status: 'in_transit' as const,
          created_at: new Date().toISOString(),
        },
        {
          id: '3',
          order_number: 'ORD-003',
          customer: { name: 'Bob Johnson' },
          total: 78.25,
          status: 'confirmed' as const,
          created_at: new Date().toISOString(),
        },
        {
          id: '4',
          order_number: 'ORD-004',
          customer: { name: 'Alice Williams' },
          total: 320.00,
          status: 'pending' as const,
          created_at: new Date().toISOString(),
        },
      ]
    },
  })

  const getStatusVariant = (status: string) => {
    const variants: Record<string, 'success' | 'warning' | 'info' | 'default'> = {
      delivered: 'success',
      in_transit: 'info',
      confirmed: 'info',
      pending: 'warning',
    }
    return variants[status] || 'default'
  }

  if (!orders) {
    return <div>Loading...</div>
  }

  return (
    <div className="space-y-4">
      {orders.map((order) => (
        <div
          key={order.id}
          className="flex items-center justify-between p-3 rounded-lg border hover:bg-muted/50 transition-colors"
        >
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <p className="font-medium">{order.order_number}</p>
              <Badge variant={getStatusVariant(order.status)}>
                {order.status}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground">{order.customer.name}</p>
            <p className="text-xs text-muted-foreground">
              {formatDateTime(order.created_at)}
            </p>
          </div>
          <div className="text-right space-y-2">
            <p className="font-semibold">{formatCurrency(order.total)}</p>
            <Link href={`/orders/${order.id}`}>
              <Button variant="ghost" size="sm">
                <Eye className="h-4 w-4 mr-1" />
                View
              </Button>
            </Link>
          </div>
        </div>
      ))}
    </div>
  )
}

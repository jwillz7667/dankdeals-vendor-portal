'use client'

import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { formatCurrency, formatDateTime } from '@/lib/utils'
import { Eye, Filter } from 'lucide-react'
import Link from 'next/link'
import type { OrderStatus } from '@/types'

export default function OrdersPage() {
  const [status, setStatus] = useState<OrderStatus | 'all'>('all')

  const { data: orders, isLoading } = useQuery({
    queryKey: ['orders', status],
    queryFn: async () => {
      // Mock data - replace with actual Supabase query
      const mockOrders = [
        {
          id: '1',
          order_number: 'ORD-001',
          customer: { name: 'John Doe', email: 'john@example.com' },
          total: 145.50,
          status: 'delivered' as OrderStatus,
          created_at: new Date().toISOString(),
          items: [{ product: { name: 'Blue Dream' } }],
        },
        {
          id: '2',
          order_number: 'ORD-002',
          customer: { name: 'Jane Smith', email: 'jane@example.com' },
          total: 289.00,
          status: 'in_transit' as OrderStatus,
          created_at: new Date().toISOString(),
          items: [{ product: { name: 'Sour Diesel' } }],
        },
        {
          id: '3',
          order_number: 'ORD-003',
          customer: { name: 'Bob Johnson', email: 'bob@example.com' },
          total: 78.25,
          status: 'confirmed' as OrderStatus,
          created_at: new Date().toISOString(),
          items: [{ product: { name: 'THC Gummies' } }],
        },
        {
          id: '4',
          order_number: 'ORD-004',
          customer: { name: 'Alice Williams', email: 'alice@example.com' },
          total: 320.00,
          status: 'pending' as OrderStatus,
          created_at: new Date().toISOString(),
          items: [{ product: { name: 'OG Kush' } }],
        },
      ]

      if (status === 'all') return mockOrders
      return mockOrders.filter(order => order.status === status)
    },
  })

  const getStatusVariant = (status: string) => {
    const variants: Record<string, 'success' | 'warning' | 'info' | 'default' | 'destructive'> = {
      delivered: 'success',
      in_transit: 'info',
      confirmed: 'info',
      pending: 'warning',
      cancelled: 'destructive',
    }
    return variants[status] || 'default'
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Orders</h1>
          <p className="text-muted-foreground">
            Manage and track your delivery orders
          </p>
        </div>
        <Button variant="outline">
          <Filter className="h-4 w-4 mr-2" />
          Filters
        </Button>
      </div>

      <Tabs defaultValue="all" onValueChange={(val) => setStatus(val as OrderStatus | 'all')}>
        <TabsList>
          <TabsTrigger value="all">All Orders</TabsTrigger>
          <TabsTrigger value="pending">Pending</TabsTrigger>
          <TabsTrigger value="confirmed">Confirmed</TabsTrigger>
          <TabsTrigger value="in_transit">In Transit</TabsTrigger>
          <TabsTrigger value="delivered">Delivered</TabsTrigger>
          <TabsTrigger value="cancelled">Cancelled</TabsTrigger>
        </TabsList>

        <TabsContent value={status} className="mt-6">
          {isLoading ? (
            <div className="text-center py-12">Loading orders...</div>
          ) : !orders?.length ? (
            <Card className="p-12 text-center">
              <p className="text-muted-foreground">No orders found</p>
            </Card>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <Card key={order.id} className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2 flex-1">
                      <div className="flex items-center gap-3">
                        <h3 className="text-lg font-semibold">
                          {order.order_number}
                        </h3>
                        <Badge variant={getStatusVariant(order.status)}>
                          {order.status}
                        </Badge>
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Customer</p>
                          <p className="font-medium">{order.customer.name}</p>
                          <p className="text-xs text-muted-foreground">{order.customer.email}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Order Date</p>
                          <p className="font-medium">{formatDateTime(order.created_at)}</p>
                        </div>
                      </div>

                      <div>
                        <p className="text-sm text-muted-foreground">Items</p>
                        <p className="text-sm">{order.items.length} item(s)</p>
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-3">
                      <p className="text-2xl font-bold">{formatCurrency(order.total)}</p>
                      <Link href={`/orders/${order.id}`}>
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4 mr-2" />
                          View Details
                        </Button>
                      </Link>
                      {order.status === 'pending' && (
                        <Button size="sm">
                          Confirm Order
                        </Button>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}

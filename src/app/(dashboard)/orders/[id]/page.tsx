'use client'

import { useQuery } from '@tanstack/react-query'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { formatCurrency, formatDateTime } from '@/lib/utils'
import { ArrowLeft, MapPin, Phone, Mail } from 'lucide-react'
import Link from 'next/link'
import { useParams } from 'next/navigation'

export default function OrderDetailPage() {
  const params = useParams()
  const orderId = params.id as string

  const { data: order, isLoading } = useQuery({
    queryKey: ['order', orderId],
    queryFn: async () => {
      // Mock data - replace with actual Supabase query
      return {
        id: orderId,
        order_number: 'ORD-001',
        customer: {
          name: 'John Doe',
          email: 'john@example.com',
          phone: '+1 (555) 123-4567',
        },
        delivery_address: {
          street: '123 Main Street',
          city: 'San Francisco',
          state: 'CA',
          zip_code: '94102',
        },
        status: 'in_transit' as const,
        created_at: new Date().toISOString(),
        subtotal: 130.00,
        tax: 11.70,
        delivery_fee: 5.00,
        tip: 10.00,
        total: 156.70,
        items: [
          {
            id: '1',
            product: { name: 'Blue Dream', category: 'Flower' },
            quantity: 2,
            unit_price: 45.00,
            total_price: 90.00,
          },
          {
            id: '2',
            product: { name: 'THC Gummies', category: 'Edibles' },
            quantity: 1,
            unit_price: 40.00,
            total_price: 40.00,
          },
        ],
        courier: {
          name: 'Mike Driver',
          phone: '+1 (555) 987-6543',
          vehicle_type: 'Toyota Prius',
        },
      }
    },
  })

  if (isLoading) {
    return <div className="flex items-center justify-center py-12">Loading...</div>
  }

  if (!order) {
    return <div className="text-center py-12">Order not found</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/orders">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold tracking-tight">{order.order_number}</h1>
            <Badge>{order.status}</Badge>
          </div>
          <p className="text-muted-foreground">
            Placed on {formatDateTime(order.created_at)}
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Order Items */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Order Items</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {order.items.map((item) => (
                <div key={item.id} className="flex justify-between items-start border-b pb-4 last:border-0">
                  <div className="space-y-1">
                    <p className="font-medium">{item.product.name}</p>
                    <p className="text-sm text-muted-foreground">{item.product.category}</p>
                    <p className="text-sm">Quantity: {item.quantity}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{formatCurrency(item.total_price)}</p>
                    <p className="text-sm text-muted-foreground">
                      {formatCurrency(item.unit_price)} each
                    </p>
                  </div>
                </div>
              ))}

              <div className="space-y-2 pt-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>{formatCurrency(order.subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Tax</span>
                  <span>{formatCurrency(order.tax)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Delivery Fee</span>
                  <span>{formatCurrency(order.delivery_fee)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Tip</span>
                  <span>{formatCurrency(order.tip)}</span>
                </div>
                <div className="flex justify-between text-lg font-bold pt-2 border-t">
                  <span>Total</span>
                  <span>{formatCurrency(order.total)}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Customer & Delivery Info */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Customer Info</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="font-medium">{order.customer.name}</p>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span>{order.customer.email}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span>{order.customer.phone}</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Delivery Address</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2">
                <MapPin className="h-4 w-4 text-muted-foreground mt-1" />
                <div className="text-sm">
                  <p>{order.delivery_address.street}</p>
                  <p>
                    {order.delivery_address.city}, {order.delivery_address.state} {order.delivery_address.zip_code}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {order.courier && (
            <Card>
              <CardHeader>
                <CardTitle>Courier Info</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="font-medium">{order.courier.name}</p>
                  <p className="text-sm text-muted-foreground">{order.courier.vehicle_type}</p>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span>{order.courier.phone}</span>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

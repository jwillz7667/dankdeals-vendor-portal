'use client'

import { useQuery } from '@tanstack/react-query'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

export function RevenueChart() {
  const { data: chartData } = useQuery({
    queryKey: ['revenue-chart'],
    queryFn: async () => {
      // Mock data - replace with actual API call
      return [
        { date: 'Mon', revenue: 4200 },
        { date: 'Tue', revenue: 3800 },
        { date: 'Wed', revenue: 5100 },
        { date: 'Thu', revenue: 4600 },
        { date: 'Fri', revenue: 6200 },
        { date: 'Sat', revenue: 7800 },
        { date: 'Sun', revenue: 8400 },
      ]
    },
  })

  if (!chartData) {
    return <div className="h-[300px] flex items-center justify-center">Loading...</div>
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
        <XAxis
          dataKey="date"
          className="text-xs"
          tick={{ fill: 'hsl(var(--muted-foreground))' }}
        />
        <YAxis
          className="text-xs"
          tick={{ fill: 'hsl(var(--muted-foreground))' }}
          tickFormatter={(value) => `$${value}`}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: 'hsl(var(--card))',
            border: '1px solid hsl(var(--border))',
            borderRadius: '6px',
          }}
          formatter={(value: number) => [`$${value}`, 'Revenue']}
        />
        <Line
          type="monotone"
          dataKey="revenue"
          stroke="hsl(var(--primary))"
          strokeWidth={2}
          dot={{ fill: 'hsl(var(--primary))', r: 4 }}
        />
      </LineChart>
    </ResponsiveContainer>
  )
}

'use client'

import { useRouter } from 'next/navigation'
import { useMutation } from '@tanstack/react-query'
import { useToast } from '@/components/ui/use-toast'
import { ProductForm } from '@/components/products/product-form'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import type { ProductFormData } from '@/types'

export default function NewProductPage() {
  const router = useRouter()
  const { toast } = useToast()

  const createProduct = useMutation({
    mutationFn: async (data: ProductFormData) => {
      // TODO: Implement Supabase insert
      console.log('Creating product:', data)
      return { success: true }
    },
    onSuccess: () => {
      toast({
        title: 'Success',
        description: 'Product created successfully',
      })
      router.push('/products')
    },
    onError: (error: Error) => {
      toast({
        title: 'Error',
        description: error.message,
        variant: 'destructive',
      })
    },
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/products">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Add New Product</h1>
          <p className="text-muted-foreground">
            Create a new product listing for your dispensary
          </p>
        </div>
      </div>

      <ProductForm
        onSubmit={(data) => createProduct.mutate(data)}
        isLoading={createProduct.isPending}
      />
    </div>
  )
}

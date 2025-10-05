# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

DankDeals Vendor Portal is part of a **3-way application ecosystem**:
1. **Customer App** (iOS) - Cannabis marketplace for customers
2. **Courier App** (iOS) - Delivery driver application
3. **Vendor Portal** (This repo) - Web-based dispensary management

All three applications share the **same Supabase database**. Changes to the database schema must consider all three applications.

## Essential Commands

```bash
# Development
npm run dev              # Start dev server on localhost:3000
npm run build            # Production build
npm run start            # Start production server

# Code Quality
npm run lint             # ESLint
npm run type-check       # TypeScript validation

# Database Setup
# Run migrations in Supabase SQL Editor (supabase/migrations/*.sql)
# Or copy SQL directly from migration files
```

## Architecture

### Next.js 14 App Router Structure

- `(auth)/` - Public authentication routes (no layout)
- `(dashboard)/` - Protected routes with sidebar/header layout
- Route protection via `middleware.ts` using Supabase SSR

### Data Flow

1. **Client Components** (`'use client'`) use TanStack React Query for data fetching
2. **Supabase Client** (`src/lib/supabase/client.ts`) for browser operations
3. **Supabase Server** (`src/lib/supabase/server.ts`) for server components
4. **Middleware** (`src/lib/supabase/middleware.ts`) handles auth session refresh

### State Management

- **Server State**: TanStack React Query (queries, mutations, caching)
- **Client State**: React hooks (useState, useReducer)
- **Form State**: React Hook Form + Zod validation

### Type Safety

- `src/types/database.ts` - Supabase auto-generated types (matches DB schema)
- `src/types/index.ts` - Application-specific types extending database types
- All database operations are fully typed via `Database` interface

## Key Patterns

### Creating New Pages

1. Add route in `src/app/(dashboard)/your-page/page.tsx`
2. Update sidebar navigation in `src/components/layout/sidebar.tsx`
3. Create query hooks in appropriate location (or inline with `useQuery`)

### Database Queries

```typescript
// Always use typed Supabase client
const { data, error } = await supabase
  .from('products')
  .select('*, vendors(*)')
  .eq('vendor_id', vendorId)
```

### React Query Pattern

```typescript
const { data, isLoading } = useQuery({
  queryKey: ['orders', status],
  queryFn: async () => {
    // Supabase query here
  }
})
```

### Mutations with Optimistic Updates

```typescript
const mutation = useMutation({
  mutationFn: async (data) => { /* Supabase insert/update */ },
  onSuccess: () => {
    toast({ title: 'Success' })
    router.push('/target')
  },
  onError: (error) => {
    toast({ title: 'Error', variant: 'destructive' })
  }
})
```

## Database Integration

### Shared Schema Across Apps

**Critical Tables** (used by all 3 apps):
- `profiles` - User accounts (customers, vendors, couriers)
- `vendors` - Dispensary information
- `products` - Product catalog
- `orders` - All orders (linking customers, vendors, couriers)
- `order_items` - Order line items
- `couriers` - Courier/driver profiles
- `delivery_tracking` - Real-time location tracking

**Row Level Security (RLS)** is enabled on all tables. Policies determine who can read/write.

### Vendor-Specific Queries

Get vendor for current user:
```typescript
const { data: vendor } = await supabase
  .from('vendors')
  .select('*')
  .eq('user_id', user.id)
  .single()
```

Get vendor's products:
```typescript
const { data: products } = await supabase
  .from('products')
  .select('*, product_variants(*)')
  .eq('vendor_id', vendorId)
```

### Real-Time Subscriptions

Orders update in real-time via Supabase Realtime:
```typescript
const channel = supabase
  .channel('orders')
  .on('postgres_changes', {
    event: 'UPDATE',
    schema: 'public',
    table: 'orders',
    filter: `vendor_id=eq.${vendorId}`
  }, (payload) => {
    // Handle update
  })
  .subscribe()
```

## UI Components

Built on **Radix UI** + **Tailwind CSS**. All components in `src/components/ui/`:

- Accessible by default (ARIA compliant)
- Customizable via `className` prop
- Use `cn()` utility from `src/lib/utils.ts` to merge classes

### Component Variants

Use `class-variance-authority` for variant-based styling:
```typescript
const buttonVariants = cva('base-classes', {
  variants: {
    variant: { default: '...', destructive: '...' }
  }
})
```

## Authentication Flow

1. User signs in via `/login` (email/password)
2. Supabase creates session → stored in cookies
3. Middleware checks session on each request
4. Protected routes redirect to `/login` if no session
5. `src/app/(dashboard)/layout.tsx` verifies user before rendering

## Environment Variables

Required in `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=        # Supabase project URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=   # Public anon key
SUPABASE_SERVICE_ROLE_KEY=       # Service role (server-only)
NEXT_PUBLIC_APP_URL=             # App URL (for redirects)
```

## Database Migration Workflow

1. Create SQL file in `supabase/migrations/`
2. Run in Supabase SQL Editor (web UI)
3. **Coordinate with mobile app team** - schema changes affect iOS apps
4. Update TypeScript types in `src/types/database.ts` to match schema

## Common Pitfalls

- **Never use service role key in client components** - only in server components/API routes
- **Always check RLS policies** - queries may return empty if policy blocks access
- **Vendor ID context** - Most queries need vendor_id from current user's vendor record
- **Mock data in components** - Replace with actual Supabase queries
- **Image uploads** - Use Supabase Storage (not yet implemented, uses placeholder emojis)

## Testing Strategy

Currently manual testing. When adding tests:
- Use Vitest for unit tests
- Mock Supabase client for component tests
- Test RLS policies directly in Supabase

## Deployment

Optimized for **Vercel**:
1. Connect GitHub repo
2. Add environment variables
3. Deploy (auto-builds on push)

Works on any Next.js-compatible platform (Netlify, Railway, etc.).

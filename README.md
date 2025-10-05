# DankDeals Vendor Portal

A production-ready vendor portal for the DankDeals Cannabis Delivery Platform, built with Next.js 14, React 18, TypeScript, Supabase, and Tailwind CSS.

## 🚀 Features

- **Dashboard** - Real-time analytics, revenue charts, and recent orders overview
- **Order Management** - View, filter, and manage delivery orders with real-time updates
- **Product Management** - Complete CRUD operations for product catalog
- **Analytics** - Comprehensive sales and performance insights with interactive charts
- **Authentication** - Secure authentication with Supabase
- **Responsive Design** - Mobile-first, fully responsive UI
- **Type-Safe** - Full TypeScript support with comprehensive type definitions
- **Modern UI** - Clean, minimalist design inspired by DoorDash

## 📋 Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- A Supabase account and project
- Git

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd dankdeals-vendor-portal
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Set up environment variables**

   Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```

   Update the values in `.env.local`:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

4. **Set up Supabase Database**

   Run the following SQL in your Supabase SQL Editor:

   ```sql
   -- Create vendors table
   CREATE TABLE vendors (
     id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
     user_id UUID REFERENCES auth.users(id),
     business_name TEXT NOT NULL,
     license_number TEXT NOT NULL,
     address TEXT NOT NULL,
     city TEXT NOT NULL,
     state TEXT NOT NULL,
     zip_code TEXT NOT NULL,
     phone TEXT NOT NULL,
     email TEXT NOT NULL,
     rating DECIMAL(3,2) DEFAULT 5.0,
     total_orders INTEGER DEFAULT 0,
     is_active BOOLEAN DEFAULT true,
     created_at TIMESTAMPTZ DEFAULT NOW(),
     updated_at TIMESTAMPTZ DEFAULT NOW()
   );

   -- Create products table
   CREATE TABLE products (
     id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
     vendor_id UUID REFERENCES vendors(id),
     name TEXT NOT NULL,
     description TEXT,
     category TEXT NOT NULL,
     strain_type TEXT,
     thc_content DECIMAL(5,2),
     cbd_content DECIMAL(5,2),
     price DECIMAL(10,2) NOT NULL,
     images TEXT[],
     effects TEXT[],
     terpenes TEXT[],
     is_active BOOLEAN DEFAULT true,
     stock_quantity INTEGER DEFAULT 0,
     created_at TIMESTAMPTZ DEFAULT NOW(),
     updated_at TIMESTAMPTZ DEFAULT NOW()
   );

   -- Create orders table
   CREATE TABLE orders (
     id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
     order_number TEXT NOT NULL UNIQUE,
     customer_id UUID REFERENCES auth.users(id),
     vendor_id UUID REFERENCES vendors(id),
     courier_id UUID,
     status TEXT NOT NULL,
     subtotal DECIMAL(10,2),
     tax DECIMAL(10,2),
     delivery_fee DECIMAL(10,2),
     tip DECIMAL(10,2),
     total DECIMAL(10,2) NOT NULL,
     delivery_address JSONB,
     delivery_instructions TEXT,
     payment_method TEXT,
     payment_status TEXT,
     created_at TIMESTAMPTZ DEFAULT NOW(),
     updated_at TIMESTAMPTZ DEFAULT NOW()
   );

   -- Create order_items table
   CREATE TABLE order_items (
     id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
     order_id UUID REFERENCES orders(id),
     product_id UUID REFERENCES products(id),
     variant_id UUID,
     quantity INTEGER NOT NULL,
     unit_price DECIMAL(10,2) NOT NULL,
     total_price DECIMAL(10,2) NOT NULL,
     created_at TIMESTAMPTZ DEFAULT NOW()
   );

   -- Enable Row Level Security
   ALTER TABLE vendors ENABLE ROW LEVEL SECURITY;
   ALTER TABLE products ENABLE ROW LEVEL SECURITY;
   ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
   ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

   -- Create policies (adjust based on your requirements)
   CREATE POLICY "Vendors can view their own data"
     ON vendors FOR SELECT
     USING (auth.uid() = user_id);

   CREATE POLICY "Vendors can update their own data"
     ON vendors FOR UPDATE
     USING (auth.uid() = user_id);
   ```

5. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

6. **Open your browser**

   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
dankdeals-vendor-portal/
├── src/
│   ├── app/                      # Next.js 14 App Router
│   │   ├── (auth)/              # Authentication routes
│   │   │   └── login/
│   │   ├── (dashboard)/         # Protected dashboard routes
│   │   │   ├── dashboard/       # Main dashboard
│   │   │   ├── orders/          # Order management
│   │   │   ├── products/        # Product management
│   │   │   ├── analytics/       # Analytics & reports
│   │   │   └── settings/        # Settings
│   │   ├── layout.tsx           # Root layout
│   │   └── globals.css          # Global styles
│   ├── components/
│   │   ├── ui/                  # Reusable UI components
│   │   ├── layout/              # Layout components (sidebar, header)
│   │   ├── dashboard/           # Dashboard-specific components
│   │   └── products/            # Product-specific components
│   ├── lib/
│   │   ├── supabase/            # Supabase client configuration
│   │   ├── providers/           # React Query provider
│   │   └── utils.ts             # Utility functions
│   └── types/
│       ├── database.ts          # Database type definitions
│       └── index.ts             # Shared types
├── public/                      # Static assets
├── .env.example                 # Environment variables template
├── next.config.js               # Next.js configuration
├── tailwind.config.ts           # Tailwind CSS configuration
├── tsconfig.json                # TypeScript configuration
└── package.json                 # Dependencies and scripts
```

## 🔧 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **UI Library**: React 18
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Data Fetching**: TanStack React Query
- **Charts**: Recharts
- **Form Handling**: React Hook Form + Zod
- **Icons**: Lucide React

## 🎨 Design System

The project uses a custom design system based on Tailwind CSS with:
- Custom color palette (Cannabis green primary color)
- Consistent spacing and typography
- Reusable component library
- Dark mode support (configurable)
- Responsive breakpoints

## 🔐 Authentication

The portal uses Supabase Authentication with:
- Email/Password authentication
- Protected routes with middleware
- Session management
- Automatic token refresh

## 📊 Features in Detail

### Dashboard
- Revenue overview with trend charts
- Order statistics and recent orders
- Top performing products
- Quick actions and insights

### Order Management
- View all orders with filtering by status
- Detailed order view with customer and delivery information
- Real-time order status updates
- Order confirmation workflow

### Product Management
- Create, read, update, delete products
- Image upload support
- Product variants and pricing
- Inventory tracking
- Category and strain type organization

### Analytics
- Revenue trends over time
- Sales by category breakdown
- Top products performance
- Export functionality for reports

## 🚢 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository in Vercel
3. Configure environment variables
4. Deploy

### Other Platforms

The application can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Digital Ocean App Platform
- Railway

## 📝 Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript type checking
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support, please open an issue in the repository or contact the development team.

## 🔮 Future Enhancements

- [ ] Real-time notifications
- [ ] Advanced analytics and reporting
- [ ] Bulk product import/export
- [ ] Customer management
- [ ] Promotional campaigns
- [ ] Integration with payment processors
- [ ] Mobile app (iOS/Android)
- [ ] Multi-vendor support
- [ ] Advanced inventory management
- [ ] Automated reporting

---

Built with ❤️ for DankDeals

-- =====================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- =====================================================

-- =====================================================
-- Enable RLS on all tables
-- =====================================================
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vendors ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_variants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.addresses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.couriers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.courier_earnings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.delivery_tracking ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cart_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payment_methods ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.favorites ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vendor_analytics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.promo_codes ENABLE ROW LEVEL SECURITY;

-- =====================================================
-- PROFILES POLICIES
-- =====================================================
CREATE POLICY "Users can view their own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Public profiles are viewable by everyone"
  ON public.profiles FOR SELECT
  USING (true);

-- =====================================================
-- VENDORS POLICIES
-- =====================================================
CREATE POLICY "Vendors can view their own data"
  ON public.vendors FOR SELECT
  USING (user_id = auth.uid() OR true); -- All users can view vendors (for customer app)

CREATE POLICY "Vendors can update their own data"
  ON public.vendors FOR UPDATE
  USING (user_id = auth.uid());

CREATE POLICY "Admins can insert vendors"
  ON public.vendors FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role IN ('admin', 'vendor')
    )
  );

-- =====================================================
-- PRODUCTS POLICIES
-- =====================================================
CREATE POLICY "Anyone can view active products"
  ON public.products FOR SELECT
  USING (is_active = true OR vendor_id IN (
    SELECT id FROM public.vendors WHERE user_id = auth.uid()
  ));

CREATE POLICY "Vendors can manage their own products"
  ON public.products FOR ALL
  USING (
    vendor_id IN (
      SELECT id FROM public.vendors WHERE user_id = auth.uid()
    )
  );

-- =====================================================
-- PRODUCT VARIANTS POLICIES
-- =====================================================
CREATE POLICY "Anyone can view product variants"
  ON public.product_variants FOR SELECT
  USING (
    product_id IN (SELECT id FROM public.products WHERE is_active = true)
    OR product_id IN (
      SELECT p.id FROM public.products p
      JOIN public.vendors v ON v.id = p.vendor_id
      WHERE v.user_id = auth.uid()
    )
  );

CREATE POLICY "Vendors can manage their product variants"
  ON public.product_variants FOR ALL
  USING (
    product_id IN (
      SELECT p.id FROM public.products p
      JOIN public.vendors v ON v.id = p.vendor_id
      WHERE v.user_id = auth.uid()
    )
  );

-- =====================================================
-- ADDRESSES POLICIES
-- =====================================================
CREATE POLICY "Users can manage their own addresses"
  ON public.addresses FOR ALL
  USING (user_id = auth.uid());

-- =====================================================
-- ORDERS POLICIES
-- =====================================================
CREATE POLICY "Users can view their own orders"
  ON public.orders FOR SELECT
  USING (
    customer_id = auth.uid()
    OR courier_id = auth.uid()
    OR vendor_id IN (
      SELECT id FROM public.vendors WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Customers can create orders"
  ON public.orders FOR INSERT
  WITH CHECK (customer_id = auth.uid());

CREATE POLICY "Customers can update their own pending orders"
  ON public.orders FOR UPDATE
  USING (customer_id = auth.uid() AND status = 'pending');

CREATE POLICY "Vendors can update orders for their products"
  ON public.orders FOR UPDATE
  USING (
    vendor_id IN (
      SELECT id FROM public.vendors WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Couriers can update assigned orders"
  ON public.orders FOR UPDATE
  USING (courier_id = auth.uid());

-- =====================================================
-- ORDER ITEMS POLICIES
-- =====================================================
CREATE POLICY "Users can view order items for their orders"
  ON public.order_items FOR SELECT
  USING (
    order_id IN (
      SELECT id FROM public.orders
      WHERE customer_id = auth.uid()
        OR courier_id = auth.uid()
        OR vendor_id IN (
          SELECT id FROM public.vendors WHERE user_id = auth.uid()
        )
    )
  );

CREATE POLICY "Users can insert order items for their orders"
  ON public.order_items FOR INSERT
  WITH CHECK (
    order_id IN (
      SELECT id FROM public.orders WHERE customer_id = auth.uid()
    )
  );

-- =====================================================
-- COURIERS POLICIES
-- =====================================================
CREATE POLICY "Couriers can view their own data"
  ON public.couriers FOR SELECT
  USING (user_id = auth.uid());

CREATE POLICY "Couriers can update their own data"
  ON public.couriers FOR UPDATE
  USING (user_id = auth.uid());

CREATE POLICY "Admins can view all couriers"
  ON public.couriers FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- =====================================================
-- COURIER EARNINGS POLICIES
-- =====================================================
CREATE POLICY "Couriers can view their own earnings"
  ON public.courier_earnings FOR SELECT
  USING (
    courier_id IN (
      SELECT id FROM public.couriers WHERE user_id = auth.uid()
    )
  );

-- =====================================================
-- DELIVERY TRACKING POLICIES
-- =====================================================
CREATE POLICY "Users can view delivery tracking for their orders"
  ON public.delivery_tracking FOR SELECT
  USING (
    order_id IN (
      SELECT id FROM public.orders
      WHERE customer_id = auth.uid()
        OR courier_id = auth.uid()
        OR vendor_id IN (
          SELECT id FROM public.vendors WHERE user_id = auth.uid()
        )
    )
  );

CREATE POLICY "Couriers can insert/update their own tracking"
  ON public.delivery_tracking FOR ALL
  USING (
    courier_id IN (
      SELECT id FROM public.couriers WHERE user_id = auth.uid()
    )
  );

-- =====================================================
-- CART ITEMS POLICIES
-- =====================================================
CREATE POLICY "Users can manage their own cart"
  ON public.cart_items FOR ALL
  USING (user_id = auth.uid());

-- =====================================================
-- PAYMENT METHODS POLICIES
-- =====================================================
CREATE POLICY "Users can manage their own payment methods"
  ON public.payment_methods FOR ALL
  USING (user_id = auth.uid());

-- =====================================================
-- REVIEWS POLICIES
-- =====================================================
CREATE POLICY "Anyone can view reviews"
  ON public.reviews FOR SELECT
  USING (true);

CREATE POLICY "Customers can create reviews for their orders"
  ON public.reviews FOR INSERT
  WITH CHECK (
    customer_id = auth.uid()
    AND order_id IN (
      SELECT id FROM public.orders
      WHERE customer_id = auth.uid() AND status = 'delivered'
    )
  );

CREATE POLICY "Customers can update their own reviews"
  ON public.reviews FOR UPDATE
  USING (customer_id = auth.uid());

-- =====================================================
-- FAVORITES POLICIES
-- =====================================================
CREATE POLICY "Users can manage their own favorites"
  ON public.favorites FOR ALL
  USING (user_id = auth.uid());

-- =====================================================
-- VENDOR ANALYTICS POLICIES
-- =====================================================
CREATE POLICY "Vendors can view their own analytics"
  ON public.vendor_analytics FOR SELECT
  USING (
    vendor_id IN (
      SELECT id FROM public.vendors WHERE user_id = auth.uid()
    )
  );

-- =====================================================
-- NOTIFICATIONS POLICIES
-- =====================================================
CREATE POLICY "Users can view their own notifications"
  ON public.notifications FOR SELECT
  USING (user_id = auth.uid());

CREATE POLICY "Users can update their own notifications"
  ON public.notifications FOR UPDATE
  USING (user_id = auth.uid());

CREATE POLICY "System can create notifications"
  ON public.notifications FOR INSERT
  WITH CHECK (true); -- Notifications are created by triggers

-- =====================================================
-- PROMO CODES POLICIES
-- =====================================================
CREATE POLICY "Anyone can view active promo codes"
  ON public.promo_codes FOR SELECT
  USING (is_active = true AND (valid_until IS NULL OR valid_until > NOW()));

CREATE POLICY "Vendors can manage their own promo codes"
  ON public.promo_codes FOR ALL
  USING (
    vendor_id IN (
      SELECT id FROM public.vendors WHERE user_id = auth.uid()
    )
  );

-- =====================================================
-- HELPER FUNCTIONS FOR CLIENT
-- =====================================================

-- Function to get vendor by user ID
CREATE OR REPLACE FUNCTION get_vendor_by_user_id(user_uuid UUID)
RETURNS UUID AS $$
  SELECT id FROM public.vendors WHERE user_id = user_uuid LIMIT 1;
$$ LANGUAGE sql SECURITY DEFINER;

-- Function to check if user is vendor
CREATE OR REPLACE FUNCTION is_vendor()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.vendors WHERE user_id = auth.uid()
  );
$$ LANGUAGE sql SECURITY DEFINER;

-- Function to get vendor statistics
CREATE OR REPLACE FUNCTION get_vendor_stats(vendor_uuid UUID)
RETURNS JSON AS $$
  SELECT json_build_object(
    'total_revenue', COALESCE(SUM(total), 0),
    'total_orders', COUNT(*),
    'average_order_value', COALESCE(AVG(total), 0),
    'total_customers', COUNT(DISTINCT customer_id)
  )
  FROM public.orders
  WHERE vendor_id = vendor_uuid AND status = 'delivered';
$$ LANGUAGE sql SECURITY DEFINER;

-- Function to get vendor revenue by date range
CREATE OR REPLACE FUNCTION get_vendor_revenue_by_date(
  vendor_uuid UUID,
  start_date DATE,
  end_date DATE
)
RETURNS TABLE (
  date DATE,
  revenue DECIMAL,
  orders INTEGER
) AS $$
  SELECT
    DATE(created_at) as date,
    SUM(total) as revenue,
    COUNT(*) as orders
  FROM public.orders
  WHERE vendor_id = vendor_uuid
    AND status = 'delivered'
    AND DATE(created_at) BETWEEN start_date AND end_date
  GROUP BY DATE(created_at)
  ORDER BY date;
$$ LANGUAGE sql SECURITY DEFINER;

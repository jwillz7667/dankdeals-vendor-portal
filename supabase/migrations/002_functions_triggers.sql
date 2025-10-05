-- =====================================================
-- FUNCTIONS & TRIGGERS
-- =====================================================

-- =====================================================
-- Function: Update updated_at timestamp
-- =====================================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply to all tables with updated_at
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_vendors_updated_at BEFORE UPDATE ON public.vendors
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_products_updated_at BEFORE UPDATE ON public.products
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_addresses_updated_at BEFORE UPDATE ON public.addresses
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_orders_updated_at BEFORE UPDATE ON public.orders
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_cart_items_updated_at BEFORE UPDATE ON public.cart_items
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_couriers_updated_at BEFORE UPDATE ON public.couriers
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- =====================================================
-- Function: Generate order number
-- =====================================================
CREATE OR REPLACE FUNCTION generate_order_number()
RETURNS TEXT AS $$
DECLARE
  next_val INTEGER;
  order_num TEXT;
BEGIN
  next_val := nextval('order_number_seq');
  order_num := 'ORD-' || LPAD(next_val::TEXT, 6, '0');
  RETURN order_num;
END;
$$ LANGUAGE plpgsql;

-- Trigger to auto-generate order number
CREATE OR REPLACE FUNCTION set_order_number()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.order_number IS NULL THEN
    NEW.order_number := generate_order_number();
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER set_order_number_trigger BEFORE INSERT ON public.orders
  FOR EACH ROW EXECUTE FUNCTION set_order_number();

-- =====================================================
-- Function: Update vendor rating
-- =====================================================
CREATE OR REPLACE FUNCTION update_vendor_rating()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE public.vendors
  SET
    rating = (
      SELECT COALESCE(AVG(rating), 5.0)
      FROM public.reviews
      WHERE vendor_id = NEW.vendor_id
    ),
    total_reviews = (
      SELECT COUNT(*)
      FROM public.reviews
      WHERE vendor_id = NEW.vendor_id
    )
  WHERE id = NEW.vendor_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_vendor_rating_trigger AFTER INSERT OR UPDATE ON public.reviews
  FOR EACH ROW WHEN (NEW.vendor_id IS NOT NULL)
  EXECUTE FUNCTION update_vendor_rating();

-- =====================================================
-- Function: Update courier rating
-- =====================================================
CREATE OR REPLACE FUNCTION update_courier_rating()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE public.couriers
  SET rating = (
    SELECT COALESCE(AVG(rating), 5.0)
    FROM public.reviews
    WHERE courier_id = NEW.courier_id
  )
  WHERE id = NEW.courier_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_courier_rating_trigger AFTER INSERT OR UPDATE ON public.reviews
  FOR EACH ROW WHEN (NEW.courier_id IS NOT NULL)
  EXECUTE FUNCTION update_courier_rating();

-- =====================================================
-- Function: Update vendor order count
-- =====================================================
CREATE OR REPLACE FUNCTION update_vendor_order_count()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.status = 'delivered' AND (OLD.status IS NULL OR OLD.status != 'delivered') THEN
    UPDATE public.vendors
    SET total_orders = total_orders + 1
    WHERE id = NEW.vendor_id;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_vendor_order_count_trigger AFTER INSERT OR UPDATE ON public.orders
  FOR EACH ROW EXECUTE FUNCTION update_vendor_order_count();

-- =====================================================
-- Function: Update courier delivery counts
-- =====================================================
CREATE OR REPLACE FUNCTION update_courier_delivery_counts()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.status = 'delivered' AND (OLD.status IS NULL OR OLD.status != 'delivered') THEN
    UPDATE public.couriers
    SET
      completed_deliveries = completed_deliveries + 1,
      total_deliveries = total_deliveries + 1
    WHERE id = NEW.courier_id;
  ELSIF NEW.status = 'cancelled' AND (OLD.status IS NULL OR OLD.status != 'cancelled') AND NEW.courier_id IS NOT NULL THEN
    UPDATE public.couriers
    SET
      cancelled_deliveries = cancelled_deliveries + 1,
      total_deliveries = total_deliveries + 1
    WHERE id = NEW.courier_id;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_courier_delivery_counts_trigger AFTER INSERT OR UPDATE ON public.orders
  FOR EACH ROW EXECUTE FUNCTION update_courier_delivery_counts();

-- =====================================================
-- Function: Update product sales count
-- =====================================================
CREATE OR REPLACE FUNCTION update_product_sales()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE public.products
  SET total_sales = total_sales + NEW.quantity
  WHERE id = NEW.product_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_product_sales_trigger AFTER INSERT ON public.order_items
  FOR EACH ROW EXECUTE FUNCTION update_product_sales();

-- =====================================================
-- Function: Update product stock on order
-- =====================================================
CREATE OR REPLACE FUNCTION update_product_stock_on_order()
RETURNS TRIGGER AS $$
BEGIN
  -- Decrease stock when order is confirmed
  IF NEW.status = 'confirmed' AND (OLD.status IS NULL OR OLD.status = 'pending') THEN
    UPDATE public.products p
    SET stock_quantity = GREATEST(0, stock_quantity - oi.quantity)
    FROM public.order_items oi
    WHERE oi.order_id = NEW.id AND p.id = oi.product_id;

    -- Update variant stock if applicable
    UPDATE public.product_variants pv
    SET stock = GREATEST(0, stock - oi.quantity)
    FROM public.order_items oi
    WHERE oi.order_id = NEW.id AND pv.id = oi.variant_id;
  END IF;

  -- Restore stock if order is cancelled
  IF NEW.status = 'cancelled' AND OLD.status IN ('confirmed', 'preparing', 'ready', 'assigned') THEN
    UPDATE public.products p
    SET stock_quantity = stock_quantity + oi.quantity
    FROM public.order_items oi
    WHERE oi.order_id = NEW.id AND p.id = oi.product_id;

    -- Update variant stock if applicable
    UPDATE public.product_variants pv
    SET stock = stock + oi.quantity
    FROM public.order_items oi
    WHERE oi.order_id = NEW.id AND pv.id = oi.variant_id;
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_product_stock_trigger AFTER UPDATE ON public.orders
  FOR EACH ROW EXECUTE FUNCTION update_product_stock_on_order();

-- =====================================================
-- Function: Create courier earnings on delivery
-- =====================================================
CREATE OR REPLACE FUNCTION create_courier_earnings()
RETURNS TRIGGER AS $$
DECLARE
  base_payment DECIMAL(10,2);
BEGIN
  IF NEW.status = 'delivered' AND (OLD.status IS NULL OR OLD.status != 'delivered') AND NEW.courier_id IS NOT NULL THEN
    -- Calculate base pay (you can adjust this formula)
    base_payment := GREATEST(5.0, NEW.delivery_fee * 0.7);

    INSERT INTO public.courier_earnings (
      courier_id,
      order_id,
      base_pay,
      tip,
      total,
      status
    ) VALUES (
      NEW.courier_id,
      NEW.id,
      base_payment,
      NEW.tip,
      base_payment + NEW.tip,
      'pending'
    );
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER create_courier_earnings_trigger AFTER UPDATE ON public.orders
  FOR EACH ROW EXECUTE FUNCTION create_courier_earnings();

-- =====================================================
-- Function: Update vendor analytics daily
-- =====================================================
CREATE OR REPLACE FUNCTION update_vendor_analytics_daily()
RETURNS TRIGGER AS $$
DECLARE
  analytics_date DATE;
  is_new_customer BOOLEAN;
BEGIN
  analytics_date := DATE(NEW.created_at);

  -- Check if customer is new (first order from this vendor)
  is_new_customer := NOT EXISTS (
    SELECT 1 FROM public.orders
    WHERE customer_id = NEW.customer_id
    AND vendor_id = NEW.vendor_id
    AND id != NEW.id
  );

  -- Insert or update analytics
  INSERT INTO public.vendor_analytics (
    vendor_id,
    date,
    total_orders,
    total_revenue,
    total_items_sold,
    average_order_value,
    new_customers,
    returning_customers,
    cancelled_orders,
    refunded_orders
  ) VALUES (
    NEW.vendor_id,
    analytics_date,
    CASE WHEN NEW.status = 'delivered' THEN 1 ELSE 0 END,
    CASE WHEN NEW.status = 'delivered' THEN NEW.total ELSE 0 END,
    CASE WHEN NEW.status = 'delivered' THEN (SELECT COALESCE(SUM(quantity), 0) FROM public.order_items WHERE order_id = NEW.id) ELSE 0 END,
    CASE WHEN NEW.status = 'delivered' THEN NEW.total ELSE 0 END,
    CASE WHEN is_new_customer THEN 1 ELSE 0 END,
    CASE WHEN NOT is_new_customer THEN 1 ELSE 0 END,
    CASE WHEN NEW.status = 'cancelled' THEN 1 ELSE 0 END,
    CASE WHEN NEW.status = 'refunded' THEN 1 ELSE 0 END
  )
  ON CONFLICT (vendor_id, date) DO UPDATE SET
    total_orders = public.vendor_analytics.total_orders + CASE WHEN NEW.status = 'delivered' THEN 1 ELSE 0 END,
    total_revenue = public.vendor_analytics.total_revenue + CASE WHEN NEW.status = 'delivered' THEN NEW.total ELSE 0 END,
    total_items_sold = public.vendor_analytics.total_items_sold + CASE WHEN NEW.status = 'delivered' THEN (SELECT COALESCE(SUM(quantity), 0) FROM public.order_items WHERE order_id = NEW.id) ELSE 0 END,
    average_order_value = (public.vendor_analytics.total_revenue + CASE WHEN NEW.status = 'delivered' THEN NEW.total ELSE 0 END) / NULLIF((public.vendor_analytics.total_orders + CASE WHEN NEW.status = 'delivered' THEN 1 ELSE 0 END), 0),
    new_customers = public.vendor_analytics.new_customers + CASE WHEN is_new_customer THEN 1 ELSE 0 END,
    returning_customers = public.vendor_analytics.returning_customers + CASE WHEN NOT is_new_customer THEN 1 ELSE 0 END,
    cancelled_orders = public.vendor_analytics.cancelled_orders + CASE WHEN NEW.status = 'cancelled' THEN 1 ELSE 0 END,
    refunded_orders = public.vendor_analytics.refunded_orders + CASE WHEN NEW.status = 'refunded' THEN 1 ELSE 0 END;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_vendor_analytics_trigger AFTER INSERT OR UPDATE OF status ON public.orders
  FOR EACH ROW EXECUTE FUNCTION update_vendor_analytics_daily();

-- =====================================================
-- Function: Send notification on order status change
-- =====================================================
CREATE OR REPLACE FUNCTION send_order_notification()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.status != OLD.status THEN
    -- Notify customer
    INSERT INTO public.notifications (user_id, type, title, message, data)
    VALUES (
      NEW.customer_id,
      'order_update',
      'Order ' || NEW.order_number || ' ' || NEW.status,
      'Your order status has been updated to: ' || NEW.status,
      jsonb_build_object('order_id', NEW.id, 'status', NEW.status)
    );

    -- Notify vendor if order is new or cancelled
    IF NEW.status IN ('pending', 'cancelled') THEN
      INSERT INTO public.notifications (user_id, type, title, message, data)
      SELECT
        v.user_id,
        'order_update',
        'New order ' || NEW.order_number,
        'You have a new order from ' || p.first_name || ' ' || p.last_name,
        jsonb_build_object('order_id', NEW.id, 'status', NEW.status)
      FROM public.vendors v
      JOIN public.profiles p ON p.id = NEW.customer_id
      WHERE v.id = NEW.vendor_id;
    END IF;

    -- Notify courier if assigned
    IF NEW.status = 'assigned' AND NEW.courier_id IS NOT NULL AND (OLD.courier_id IS NULL OR OLD.courier_id != NEW.courier_id) THEN
      INSERT INTO public.notifications (user_id, type, title, message, data)
      VALUES (
        NEW.courier_id,
        'delivery_update',
        'New delivery assigned',
        'Order ' || NEW.order_number || ' has been assigned to you',
        jsonb_build_object('order_id', NEW.id, 'status', NEW.status)
      );
    END IF;
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER send_order_notification_trigger AFTER UPDATE ON public.orders
  FOR EACH ROW EXECUTE FUNCTION send_order_notification();

-- =====================================================
-- Function: Create profile on signup
-- =====================================================
CREATE OR REPLACE FUNCTION create_profile_for_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, role)
  VALUES (NEW.id, NEW.email, 'customer')
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION create_profile_for_user();

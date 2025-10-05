# iOS 26 Native Apps + Vendor Portal - Complete Technical Specification

**Project:** DankDeals Cannabis Delivery Platform
**Platform:** iOS 26 (Swift 6.0) + React (Vendor Portal)
**Design Inspiration:** DoorDash minimalistic style
**Timeline:** 16 weeks
**Investment:** $170k - $230k

---

## Executive Summary

This specification outlines the development of three native applications:

1. **DankDeals Customer App** (iOS 26, Swift, SwiftUI) - Cannabis delivery marketplace
2. **DankDeals Courier App** (iOS 26, Swift, SwiftUI) - Driver/courier application  
3. **Vendor Dashboard** (React, Next.js 14) - Dispensary management portal

**Design Philosophy:** DoorDash-inspired minimalism with cannabis branding
**Backend:** Existing Supabase infrastructure (no changes required)
**Key Innovation:** iOS 26 Live Activities, App Intents, Dynamic Island integration

---

## Part 1: iOS Customer App (DankDeals)

### 1.1 Technical Foundation

**Core Technologies:**
- **Language:** Swift 6.0 (strict concurrency enabled)
- **UI Framework:** SwiftUI (100% declarative)
- **Minimum iOS:** 26.0
- **Architecture:** MVVM + Clean Architecture
- **Async:** Swift Concurrency (async/await, actors)
- **Persistence:** SwiftData (local), Supabase (remote)
- **Networking:** URLSession with async/await

**Apple Frameworks:**
```swift
import SwiftUI
import SwiftData
import MapKit
import StoreKit
import WidgetKit
import ActivityKit
import AppIntents
import WeatherKit
import CoreLocation
import UserNotifications
import PassKit
import AuthenticationServices
```

**Third-Party Dependencies (SPM):**
```swift
dependencies: [
    .package(url: "https://github.com/supabase/supabase-swift", from: "2.0.0"),
    .package(url: "https://github.com/kean/Nuke", from: "12.0.0"),  // Image loading
    .package(url: "https://github.com/onevcat/Kingfisher", from: "7.0.0"),  // Alternative
    .package(url: "https://github.com/firebase/firebase-ios-sdk", from: "10.0.0")  // Analytics
]
```

---

### 1.2 Project Structure (Xcode)

```
DankDealsCustomer/
├── DankDealsCustomer.xcodeproj
├── DankDealsCustomer/
│   ├── App/
│   │   ├── DankDealsCustomerApp.swift
│   │   ├── AppDelegate.swift
│   │   └── SceneDelegate.swift
│   ├── Core/
│   │   ├── Network/
│   │   │   ├── APIClient.swift
│   │   │   ├── SupabaseClient.swift
│   │   │   ├── WebSocketClient.swift
│   │   │   ├── Endpoints.swift
│   │   │   └── NetworkError.swift
│   │   ├── Storage/
│   │   │   ├── SwiftDataModels.swift
│   │   │   ├── UserDefaultsManager.swift
│   │   │   └── KeychainManager.swift
│   │   ├── Location/
│   │   │   ├── LocationManager.swift
│   │   │   └── GeofencingManager.swift
│   │   └── Authentication/
│   │       ├── AuthManager.swift
│   │       ├── BiometricAuth.swift
│   │       └── TokenManager.swift
│   ├── Features/
│   │   ├── Home/
│   │   │   ├── Views/
│   │   │   │   ├── HomeView.swift
│   │   │   │   ├── SearchBar.swift
│   │   │   │   ├── CategoryCarousel.swift
│   │   │   │   ├── FeaturedProductsGrid.swift
│   │   │   │   └── DeliveryAddressBar.swift
│   │   │   ├── ViewModels/
│   │   │   │   └── HomeViewModel.swift
│   │   │   └── Models/
│   │   │       └── HomeSection.swift
│   │   ├── Browse/
│   │   │   ├── Views/
│   │   │   │   ├── BrowseView.swift
│   │   │   │   ├── ProductListView.swift
│   │   │   │   ├── ProductCard.swift
│   │   │   │   └── FilterSheet.swift
│   │   │   ├── ViewModels/
│   │   │   │   └── BrowseViewModel.swift
│   │   │   └── Models/
│   │   │       ├── Product.swift
│   │   │       └── FilterOptions.swift
│   │   ├── ProductDetail/
│   │   │   ├── Views/
│   │   │   │   ├── ProductDetailView.swift
│   │   │   │   ├── ImageGallery.swift
│   │   │   │   ├── ProductInfoSection.swift
│   │   │   │   ├── VariantSelector.swift
│   │   │   │   ├── EffectsSection.swift
│   │   │   │   └── AddToCartButton.swift
│   │   │   └── ViewModels/
│   │   │       └── ProductDetailViewModel.swift
│   │   ├── Cart/
│   │   │   ├── Views/
│   │   │   │   ├── CartView.swift
│   │   │   │   ├── CartItemRow.swift
│   │   │   │   ├── CartSummary.swift
│   │   │   │   └── EmptyCartView.swift
│   │   │   ├── ViewModels/
│   │   │   │   └── CartViewModel.swift
│   │   │   └── Models/
│   │   │       └── CartItem.swift
│   │   ├── Checkout/
│   │   │   ├── Views/
│   │   │   │   ├── CheckoutView.swift
│   │   │   │   ├── DeliveryAddressSection.swift
│   │   │   │   ├── DeliveryTimeSelector.swift
│   │   │   │   ├── PaymentMethodSection.swift
│   │   │   │   └── OrderSummarySection.swift
│   │   │   ├── ViewModels/
│   │   │   │   └── CheckoutViewModel.swift
│   │   │   └── Models/
│   │   │       └── CheckoutData.swift
│   │   ├── OrderTracking/
│   │   │   ├── Views/
│   │   │   │   ├── OrderTrackingView.swift
│   │   │   │   ├── LiveMapView.swift
│   │   │   │   ├── CourierInfoCard.swift
│   │   │   │   ├── ETADisplay.swift
│   │   │   │   ├── ProgressTimeline.swift
│   │   │   │   └── ContactButtons.swift
│   │   │   ├── ViewModels/
│   │   │   │   └── OrderTrackingViewModel.swift
│   │   │   └── Models/
│   │   │       ├── LiveOrderUpdate.swift
│   │   │       └── CourierLocation.swift
│   │   ├── Orders/
│   │   │   ├── Views/
│   │   │   │   ├── OrderHistoryView.swift
│   │   │   │   ├── OrderCard.swift
│   │   │   │   └── OrderDetailView.swift
│   │   │   └── ViewModels/
│   │   │       └── OrdersViewModel.swift
│   │   ├── Profile/
│   │   │   ├── Views/
│   │   │   │   ├── ProfileView.swift
│   │   │   │   ├── SettingsView.swift
│   │   │   │   ├── AddressBookView.swift
│   │   │   │   ├── PaymentMethodsView.swift
│   │   │   │   └── PreferencesView.swift
│   │   │   └── ViewModels/
│   │   │       └── ProfileViewModel.swift
│   │   └── Authentication/
│   │       ├── Views/
│   │       │   ├── WelcomeView.swift
│   │       │   ├── AgeGateView.swift
│   │       │   ├── SignInView.swift
│   │       │   └── SignUpView.swift
│   │       └── ViewModels/
│   │           └── AuthViewModel.swift
│   ├── Shared/
│   │   ├── Components/
│   │   │   ├── Buttons/
│   │   │   │   ├── PrimaryButton.swift
│   │   │   │   ├── SecondaryButton.swift
│   │   │   │   └── IconButton.swift
│   │   │   ├── Cards/
│   │   │   │   ├── ProductCard.swift
│   │   │   │   ├── OrderCard.swift
│   │   │   │   └── AddressCard.swift
│   │   │   ├── Inputs/
│   │   │   │   ├── SearchField.swift
│   │   │   │   ├── TextField.swift
│   │   │   │   └── PhoneNumberField.swift
│   │   │   └── Overlays/
│   │   │       ├── LoadingView.swift
│   │   │       ├── ErrorView.swift
│   │   │       └── BottomSheet.swift
│   │   ├── Extensions/
│   │   │   ├── Color+Theme.swift
│   │   │   ├── View+Extensions.swift
│   │   │   └── String+Validation.swift
│   │   └── Utilities/
│   │       ├── FormatHelpers.swift
│   │       ├── Validators.swift
│   │       └── Constants.swift
│   ├── Domain/
│   │   ├── Models/
│   │   │   ├── Product.swift
│   │   │   ├── Order.swift
│   │   │   ├── User.swift
│   │   │   ├── Address.swift
│   │   │   └── PaymentMethod.swift
│   │   ├── Repositories/
│   │   │   ├── ProductRepository.swift
│   │   │   ├── OrderRepository.swift
│   │   │   ├── UserRepository.swift
│   │   │   └── CartRepository.swift
│   │   └── UseCases/
│   │       ├── FetchProductsUseCase.swift
│   │       ├── PlaceOrderUseCase.swift
│   │       └── TrackOrderUseCase.swift
│   ├── Widgets/
│   │   ├── OrderStatusWidget.swift
│   │   └── FeaturedProductsWidget.swift
│   ├── LiveActivities/
│   │   └── OrderTrackingActivity.swift
│   └── Resources/
│       ├── Assets.xcassets/
│       ├── Localizable.strings
│       └── Info.plist
└── DankDealsCustomerTests/
    ├── Unit/
    │   ├── ViewModelTests/
    │   ├── RepositoryTests/
    │   └── UseCaseTests/
    └── UI/
        └── SnapshotTests/
```

---

### 1.3 Core Features & User Flows

#### 1.3.1 Authentication & Age Gate

**Age Verification Flow:**
```swift
// AgeGateView.swift
struct AgeGateView: View {
    @StateObject private var viewModel = AgeGateViewModel()
    @State private var birthDate = Date()
    @State private var agreedToTerms = false

    var body: some View {
        VStack(spacing: 24) {
            Image("dankdeals-logo")
                .resizable()
                .aspectRatio(contentMode: .fit)
                .frame(height: 80)

            Text("You must be 21+ to enter")
                .font(.title2.bold())

            DatePicker("Birth Date", selection: $birthDate, displayedComponents: .date)
                .datePickerStyle(.wheel)
                .labelsHidden()

            Toggle("I agree to Terms & Conditions", isOn: $agreedToTerms)

            PrimaryButton("Continue") {
                await viewModel.verifyAge(birthDate: birthDate)
            }
            .disabled(!agreedToTerms)
        }
        .padding()
    }
}

// AuthManager.swift
actor AuthManager {
    private let supabase: SupabaseClient

    func signInWithApple() async throws -> User {
        let provider = ASAuthorizationAppleIDProvider()
        let request = provider.createRequest()
        request.requestedScopes = [.email, .fullName]

        // Sign in with Apple ID
        let credential = try await performSignIn(request)

        // Exchange with Supabase
        let session = try await supabase.auth.signInWithIdToken(
            credentials: .init(
                provider: .apple,
                idToken: credential.identityToken
            )
        )

        return session.user
    }

    func signInWithGoogle() async throws -> User {
        // Google OAuth implementation
    }
}
```

**OAuth Providers:**
- Apple Sign In (required for App Store)
- Google Sign In
- Facebook Login
- Email/Password (fallback)

---

#### 1.3.2 Home Screen

**Layout Structure:**
```swift
struct HomeView: View {
    @StateObject private var viewModel = HomeViewModel()
    @EnvironmentObject var locationManager: LocationManager

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 20) {
                // Delivery Address Bar
                DeliveryAddressBar(
                    address: locationManager.currentAddress,
                    onTap: { viewModel.showAddressSelection() }
                )

                // Search Bar
                SearchBar(
                    text: $viewModel.searchQuery,
                    placeholder: "Search strains, edibles, vapes..."
                )
                .onSubmit { viewModel.performSearch() }

                // Category Pills
                CategoryCarousel(
                    categories: viewModel.categories,
                    selected: $viewModel.selectedCategory
                )

                // Featured Banner (horizontal scroll)
                FeaturedBannerCarousel(banners: viewModel.featuredBanners)

                // Quick Actions
                QuickActionGrid(actions: [
                    .init(icon: "leaf.fill", title: "Flower", color: .green),
                    .init(icon: "cube.fill", title: "Edibles", color: .orange),
                    .init(icon: "waveform", title: "Vapes", color: .purple),
                    .init(icon: "sparkles", title: "Deals", color: .yellow)
                ])

                // Popular Products
                SectionHeader(title: "Popular Near You", action: "See All")
                ProductGrid(products: viewModel.popularProducts)

                // Top Rated Dispensaries
                SectionHeader(title: "Top Rated Dispensaries", action: "See All")
                DispensaryCarousel(dispensaries: viewModel.topDispensaries)
            }
            .padding(.horizontal)
        }
        .navigationTitle("DankDeals")
        .task { await viewModel.loadHomeData() }
    }
}

// HomeViewModel.swift
@MainActor
class HomeViewModel: ObservableObject {
    @Published var categories: [Category] = []
    @Published var popularProducts: [Product] = []
    @Published var featuredBanners: [Banner] = []
    @Published var topDispensaries: [Dispensary] = []
    @Published var searchQuery = ""
    @Published var selectedCategory: Category?

    private let productRepository: ProductRepository
    private let locationManager: LocationManager

    func loadHomeData() async {
        async let categories = productRepository.fetchCategories()
        async let products = productRepository.fetchPopularProducts(
            near: locationManager.currentLocation
        )
        async let banners = productRepository.fetchFeaturedBanners()
        async let dispensaries = productRepository.fetchTopDispensaries()

        (self.categories, self.popularProducts, self.featuredBanners, self.topDispensaries) =
            await (try? categories, try? products, try? banners, try? dispensaries)
    }
}
```

---

#### 1.3.3 Product Browsing & Filtering

**Browse View:**
```swift
struct BrowseView: View {
    @StateObject private var viewModel = BrowseViewModel()
    @State private var showFilters = false

    var body: some View {
        VStack(spacing: 0) {
            // Filter Bar
            HStack {
                Button("Filters") { showFilters = true }
                    .buttonStyle(.bordered)

                Spacer()

                Menu("Sort: \(viewModel.sortOption.rawValue)") {
                    ForEach(SortOption.allCases, id: \.self) { option in
                        Button(option.rawValue) {
                            viewModel.sortOption = option
                        }
                    }
                }
            }
            .padding()

            // Products Grid
            ScrollView {
                LazyVGrid(columns: [
                    GridItem(.flexible()),
                    GridItem(.flexible())
                ], spacing: 16) {
                    ForEach(viewModel.filteredProducts) { product in
                        ProductCard(product: product)
                            .onTapGesture {
                                viewModel.selectProduct(product)
                            }
                    }
                }
                .padding()
            }
        }
        .sheet(isPresented: $showFilters) {
            FilterSheet(filters: $viewModel.filters)
        }
    }
}

// FilterSheet.swift
struct FilterSheet: View {
    @Binding var filters: ProductFilters
    @Environment(\.dismiss) var dismiss

    var body: some View {
        NavigationStack {
            Form {
                Section("Category") {
                    ForEach(Category.allCases, id: \.self) { category in
                        Toggle(category.rawValue, isOn: binding(for: category))
                    }
                }

                Section("THC Content") {
                    RangeSlider(
                        range: $filters.thcRange,
                        bounds: 0...100,
                        step: 5,
                        label: "THC %"
                    )
                }

                Section("CBD Content") {
                    RangeSlider(
                        range: $filters.cbdRange,
                        bounds: 0...50,
                        step: 5,
                        label: "CBD %"
                    )
                }

                Section("Price Range") {
                    RangeSlider(
                        range: $filters.priceRange,
                        bounds: 0...500,
                        step: 10,
                        label: "$"
                    )
                }

                Section("Effects") {
                    MultiSelector(
                        options: Effect.allCases,
                        selected: $filters.selectedEffects
                    )
                }

                Section("Strain Type") {
                    Picker("Type", selection: $filters.strainType) {
                        Text("All").tag(Optional<StrainType>.none)
                        ForEach(StrainType.allCases, id: \.self) { type in
                            Text(type.rawValue).tag(Optional(type))
                        }
                    }
                }
            }
            .navigationTitle("Filters")
            .toolbar {
                ToolbarItem(placement: .confirmationAction) {
                    Button("Apply") { dismiss() }
                }
                ToolbarItem(placement: .cancellationAction) {
                    Button("Reset") { filters.reset() }
                }
            }
        }
    }
}

// Models
struct ProductFilters {
    var categories: Set<Category> = []
    var thcRange: ClosedRange<Double> = 0...100
    var cbdRange: ClosedRange<Double> = 0...50
    var priceRange: ClosedRange<Double> = 0...500
    var selectedEffects: Set<Effect> = []
    var strainType: StrainType?

    mutating func reset() {
        self = ProductFilters()
    }
}

enum SortOption: String, CaseIterable {
    case popular = "Most Popular"
    case priceLow = "Price: Low to High"
    case priceHigh = "Price: High to Low"
    case rating = "Highest Rated"
    case newest = "Newest"
}
```

---

#### 1.3.4 Product Detail Page

**Comprehensive Product View:**
```swift
struct ProductDetailView: View {
    let product: Product
    @StateObject private var viewModel: ProductDetailViewModel
    @State private var selectedVariant: ProductVariant?
    @State private var quantity = 1

    init(product: Product) {
        self.product = product
        _viewModel = StateObject(wrappedValue: ProductDetailViewModel(product: product))
    }

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 24) {
                // Image Gallery
                ImageGallery(images: product.images, selectedIndex: $viewModel.selectedImageIndex)
                    .frame(height: 400)

                VStack(alignment: .leading, spacing: 16) {
                    // Title & Price
                    HStack(alignment: .top) {
                        VStack(alignment: .leading, spacing: 4) {
                            Text(product.name)
                                .font(.title2.bold())

                            Text(product.brand)
                                .font(.subheadline)
                                .foregroundColor(.secondary)
                        }

                        Spacer()

                        VStack(alignment: .trailing) {
                            Text("$\(selectedVariant?.price ?? product.basePrice, specifier: "%.2f")")
                                .font(.title3.bold())

                            if let discount = selectedVariant?.discountPercent {
                                Text("\(discount)% off")
                                    .font(.caption)
                                    .foregroundColor(.green)
                            }
                        }
                    }

                    // Rating & Reviews
                    HStack {
                        HStack(spacing: 4) {
                            Image(systemName: "star.fill")
                                .foregroundColor(.yellow)
                            Text("\(product.rating, specifier: "%.1f")")
                                .fontWeight(.semibold)
                        }

                        Text("(\(product.reviewCount) reviews)")
                            .foregroundColor(.secondary)

                        Spacer()

                        Button("See Reviews") {
                            viewModel.showReviews()
                        }
                    }
                    .font(.subheadline)

                    Divider()

                    // Variant Selector (e.g., 1g, 3.5g, 7g)
                    if !product.variants.isEmpty {
                        VStack(alignment: .leading, spacing: 12) {
                            Text("Size")
                                .font(.headline)

                            ScrollView(.horizontal, showsIndicators: false) {
                                HStack(spacing: 12) {
                                    ForEach(product.variants) { variant in
                                        VariantButton(
                                            variant: variant,
                                            isSelected: selectedVariant?.id == variant.id
                                        ) {
                                            selectedVariant = variant
                                        }
                                    }
                                }
                            }
                        }

                        Divider()
                    }

                    // Cannabis Info
                    CannabisInfoSection(product: product)

                    Divider()

                    // Effects
                    if !product.effects.isEmpty {
                        VStack(alignment: .leading, spacing: 12) {
                            Text("Effects")
                                .font(.headline)

                            FlowLayout(spacing: 8) {
                                ForEach(product.effects, id: \.self) { effect in
                                    EffectPill(effect: effect)
                                }
                            }
                        }

                        Divider()
                    }

                    // Description
                    VStack(alignment: .leading, spacing: 8) {
                        Text("Description")
                            .font(.headline)

                        Text(product.description)
                            .font(.body)
                            .foregroundColor(.secondary)
                    }

                    Divider()

                    // Dispensary Info
                    DispensaryCard(dispensary: product.dispensary)
                }
                .padding()
            }
        }
        .safeAreaInset(edge: .bottom) {
            // Add to Cart Button (sticky)
            HStack(spacing: 16) {
                // Quantity Selector
                HStack(spacing: 12) {
                    Button {
                        quantity = max(1, quantity - 1)
                    } label: {
                        Image(systemName: "minus.circle.fill")
                            .font(.title3)
                    }

                    Text("\(quantity)")
                        .font(.headline)
                        .frame(width: 30)

                    Button {
                        quantity += 1
                    } label: {
                        Image(systemName: "plus.circle.fill")
                            .font(.title3)
                    }
                }
                .foregroundColor(.accentColor)

                // Add to Cart
                Button {
                    await viewModel.addToCart(variant: selectedVariant, quantity: quantity)
                } label: {
                    HStack {
                        Image(systemName: "cart.fill")
                        Text("Add to Cart")
                    }
                    .frame(maxWidth: .infinity)
                    .padding()
                    .background(Color.accentColor)
                    .foregroundColor(.white)
                    .cornerRadius(12)
                }
            }
            .padding()
            .background(.ultraThinMaterial)
        }
    }
}

// Cannabis Info Component
struct CannabisInfoSection: View {
    let product: Product

    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            Text("Cannabis Info")
                .font(.headline)

            HStack(spacing: 24) {
                InfoPill(label: "THC", value: "\(product.thcContent)%", color: .green)
                InfoPill(label: "CBD", value: "\(product.cbdContent)%", color: .blue)

                if let type = product.strainType {
                    InfoPill(label: "Type", value: type.rawValue, color: .purple)
                }
            }

            if let terpenes = product.dominantTerpenes, !terpenes.isEmpty {
                VStack(alignment: .leading, spacing: 8) {
                    Text("Dominant Terpenes")
                        .font(.subheadline)
                        .foregroundColor(.secondary)

                    HStack(spacing: 8) {
                        ForEach(terpenes, id: \.self) { terpene in
                            Text(terpene)
                                .font(.caption)
                                .padding(.horizontal, 12)
                                .padding(.vertical, 6)
                                .background(Color.secondary.opacity(0.1))
                                .cornerRadius(8)
                        }
                    }
                }
            }
        }
    }
}
```

---

#### 1.3.5 Shopping Cart

**Cart Management:**
```swift
struct CartView: View {
    @StateObject private var viewModel = CartViewModel()
    @State private var showCheckout = false

    var body: some View {
        VStack(spacing: 0) {
            if viewModel.items.isEmpty {
                EmptyCartView()
            } else {
                // Cart Items List
                ScrollView {
                    LazyVStack(spacing: 16) {
                        ForEach(viewModel.items) { item in
                            CartItemRow(
                                item: item,
                                onQuantityChange: { newQuantity in
                                    await viewModel.updateQuantity(item: item, quantity: newQuantity)
                                },
                                onRemove: {
                                    await viewModel.removeItem(item)
                                }
                            )
                        }
                    }
                    .padding()
                }

                // Bottom Summary
                VStack(spacing: 16) {
                    Divider()

                    // Summary Rows
                    VStack(spacing: 8) {
                        SummaryRow(label: "Subtotal", value: viewModel.subtotal)
                        SummaryRow(label: "Delivery Fee", value: viewModel.deliveryFee)
                        SummaryRow(label: "Tax", value: viewModel.tax)

                        Divider()

                        HStack {
                            Text("Total")
                                .font(.headline)
                            Spacer()
                            Text("$\(viewModel.total, specifier: "%.2f")")
                                .font(.title3.bold())
                        }
                    }

                    // Checkout Button
                    PrimaryButton("Proceed to Checkout") {
                        showCheckout = true
                    }
                }
                .padding()
                .background(.ultraThinMaterial)
            }
        }
        .navigationTitle("Cart")
        .navigationDestination(isPresented: $showCheckout) {
            CheckoutView(cartItems: viewModel.items)
        }
        .task {
            await viewModel.loadCart()
        }
    }
}

// CartItemRow.swift
struct CartItemRow: View {
    let item: CartItem
    let onQuantityChange: (Int) -> Async Void
    let onRemove: () -> Async Void

    var body: some View {
        HStack(spacing: 12) {
            // Product Image
            AsyncImage(url: item.product.imageURL) { image in
                image
                    .resizable()
                    .aspectRatio(contentMode: .fill)
            } placeholder: {
                ProgressView()
            }
            .frame(width: 80, height: 80)
            .cornerRadius(8)

            // Product Info
            VStack(alignment: .leading, spacing: 4) {
                Text(item.product.name)
                    .font(.headline)
                    .lineLimit(2)

                Text(item.variant.size)
                    .font(.subheadline)
                    .foregroundColor(.secondary)

                Text("$\(item.variant.price, specifier: "%.2f")")
                    .font(.subheadline.bold())
                    .foregroundColor(.accentColor)
            }

            Spacer()

            // Quantity Controls
            VStack(spacing: 12) {
                HStack(spacing: 8) {
                    Button {
                        await onQuantityChange(max(1, item.quantity - 1))
                    } label: {
                        Image(systemName: "minus.circle")
                    }

                    Text("\(item.quantity)")
                        .frame(width: 30)

                    Button {
                        await onQuantityChange(item.quantity + 1)
                    } label: {
                        Image(systemName: "plus.circle")
                    }
                }

                Button(role: .destructive) {
                    await onRemove()
                } label: {
                    Text("Remove")
                        .font(.caption)
                }
            }
        }
        .padding()
        .background(Color(.systemBackground))
        .cornerRadius(12)
        .shadow(radius: 2)
    }
}

// CartViewModel.swift
@MainActor
class CartViewModel: ObservableObject {
    @Published var items: [CartItem] = []
    @Published var subtotal: Double = 0
    @Published var deliveryFee: Double = 5.99
    @Published var tax: Double = 0
    @Published var total: Double = 0

    private let cartRepository: CartRepository
    private let userRepository: UserRepository

    func loadCart() async {
        do {
            items = try await cartRepository.fetchCartItems()
            calculateTotals()
        } catch {
            // Handle error
        }
    }

    func updateQuantity(item: CartItem, quantity: Int) async {
        do {
            try await cartRepository.updateQuantity(itemId: item.id, quantity: quantity)
            await loadCart()
        } catch {
            // Handle error
        }
    }

    func removeItem(_ item: CartItem) async {
        do {
            try await cartRepository.removeItem(item.id)
            await loadCart()
        } catch {
            // Handle error
        }
    }

    private func calculateTotals() {
        subtotal = items.reduce(0) { $0 + ($1.variant.price * Double($1.quantity)) }
        tax = subtotal * 0.15  // 15% tax (adjust based on location)
        total = subtotal + deliveryFee + tax
    }
}
```

---

#### 1.3.6 Checkout Flow

**Multi-Step Checkout:**
```swift
struct CheckoutView: View {
    let cartItems: [CartItem]
    @StateObject private var viewModel: CheckoutViewModel
    @State private var currentStep: CheckoutStep = .address

    init(cartItems: [CartItem]) {
        self.cartItems = cartItems
        _viewModel = StateObject(wrappedValue: CheckoutViewModel(cartItems: cartItems))
    }

    var body: some View {
        VStack(spacing: 0) {
            // Progress Indicator
            CheckoutProgressBar(currentStep: currentStep)

            // Step Content
            TabView(selection: $currentStep) {
                // Step 1: Delivery Address
                DeliveryAddressStep(
                    selectedAddress: $viewModel.deliveryAddress,
                    onContinue: { currentStep = .deliveryTime }
                )
                .tag(CheckoutStep.address)

                // Step 2: Delivery Time
                DeliveryTimeStep(
                    selectedTime: $viewModel.deliveryTime,
                    onContinue: { currentStep = .payment }
                )
                .tag(CheckoutStep.deliveryTime)

                // Step 3: Payment
                PaymentStep(
                    selectedPayment: $viewModel.paymentMethod,
                    onContinue: { currentStep = .review }
                )
                .tag(CheckoutStep.payment)

                // Step 4: Review & Place Order
                ReviewOrderStep(
                    address: viewModel.deliveryAddress,
                    deliveryTime: viewModel.deliveryTime,
                    payment: viewModel.paymentMethod,
                    items: cartItems,
                    onPlaceOrder: { await viewModel.placeOrder() }
                )
                .tag(CheckoutStep.review)
            }
            .tabViewStyle(.page(indexDisplayMode: .never))
        }
        .navigationTitle("Checkout")
        .navigationBarTitleDisplayMode(.inline)
        .alert("Order Placed!", isPresented: $viewModel.orderPlaced) {
            Button("Track Order") {
                viewModel.navigateToTracking()
            }
        } message: {
            Text("Your order #\(viewModel.orderNumber) is confirmed!")
        }
    }
}

// DeliveryAddressStep.swift
struct DeliveryAddressStep: View {
    @Binding var selectedAddress: Address?
    let onContinue: () -> Void
    @StateObject private var viewModel = AddressViewModel()
    @State private var showAddAddress = false

    var body: some View {
        VStack(spacing: 24) {
            // Saved Addresses
            ScrollView {
                VStack(spacing: 12) {
                    ForEach(viewModel.savedAddresses) { address in
                        AddressCard(
                            address: address,
                            isSelected: selectedAddress?.id == address.id
                        ) {
                            selectedAddress = address
                        }
                    }
                }
                .padding()
            }

            // Add New Address Button
            Button("Add New Address") {
                showAddAddress = true
            }
            .buttonStyle(.bordered)

            Spacer()

            // Continue Button
            PrimaryButton("Continue") {
                onContinue()
            }
            .disabled(selectedAddress == nil)
            .padding()
        }
        .sheet(isPresented: $showAddAddress) {
            AddAddressSheet(onSave: { newAddress in
                viewModel.saveAddress(newAddress)
                selectedAddress = newAddress
            })
        }
    }
}

// DeliveryTimeStep.swift
struct DeliveryTimeStep: View {
    @Binding var selectedTime: DeliveryTimeSlot?
    let onContinue: () -> Void
    @StateObject private var viewModel = DeliveryTimeViewModel()

    var body: some View {
        VStack(spacing: 24) {
            // Delivery Option (ASAP vs Scheduled)
            Picker("Delivery Type", selection: $viewModel.deliveryType) {
                Text("ASAP").tag(DeliveryType.asap)
                Text("Scheduled").tag(DeliveryType.scheduled)
            }
            .pickerStyle(.segmented)
            .padding()

            if viewModel.deliveryType == .asap {
                VStack(spacing: 12) {
                    Image(systemName: "clock.fill")
                        .font(.largeTitle)
                        .foregroundColor(.accentColor)

                    Text("Estimated Delivery")
                        .font(.headline)

                    Text("\(viewModel.estimatedDeliveryTime)")
                        .font(.title2.bold())
                }
                .padding()
                .frame(maxWidth: .infinity)
                .background(Color.accentColor.opacity(0.1))
                .cornerRadius(12)
                .padding()
            } else {
                // Date & Time Slot Selection
                VStack(spacing: 16) {
                    DatePicker(
                        "Delivery Date",
                        selection: $viewModel.selectedDate,
                        in: Date()...,
                        displayedComponents: .date
                    )

                    ScrollView {
                        LazyVGrid(columns: [
                            GridItem(.flexible()),
                            GridItem(.flexible())
                        ], spacing: 12) {
                            ForEach(viewModel.availableTimeSlots) { slot in
                                TimeSlotButton(
                                    slot: slot,
                                    isSelected: selectedTime?.id == slot.id,
                                    isAvailable: slot.isAvailable
                                ) {
                                    selectedTime = slot
                                }
                            }
                        }
                    }
                }
                .padding()
            }

            Spacer()

            PrimaryButton("Continue") {
                onContinue()
            }
            .disabled(viewModel.deliveryType == .scheduled && selectedTime == nil)
            .padding()
        }
    }
}

// PaymentStep.swift
struct PaymentStep: View {
    @Binding var selectedPayment: PaymentMethod?
    let onContinue: () -> Void
    @StateObject private var viewModel = PaymentViewModel()
    @State private var showAddCard = false

    var body: some View {
        VStack(spacing: 24) {
            // Saved Payment Methods
            ScrollView {
                VStack(spacing: 12) {
                    ForEach(viewModel.savedPaymentMethods) { method in
                        PaymentMethodCard(
                            method: method,
                            isSelected: selectedPayment?.id == method.id
                        ) {
                            selectedPayment = method
                        }
                    }

                    // Cash on Delivery Option
                    PaymentMethodCard(
                        method: .cash,
                        isSelected: selectedPayment?.type == .cash
                    ) {
                        selectedPayment = .cash
                    }
                }
                .padding()
            }

            // Add Payment Method
            Button("Add Credit/Debit Card") {
                showAddCard = true
            }
            .buttonStyle(.bordered)

            Spacer()

            PrimaryButton("Continue") {
                onContinue()
            }
            .disabled(selectedPayment == nil)
            .padding()
        }
        .sheet(isPresented: $showAddCard) {
            AddPaymentMethodSheet(onSave: { newMethod in
                viewModel.savePaymentMethod(newMethod)
                selectedPayment = newMethod
            })
        }
    }
}

// CheckoutViewModel.swift
@MainActor
class CheckoutViewModel: ObservableObject {
    @Published var deliveryAddress: Address?
    @Published var deliveryTime: DeliveryTimeSlot?
    @Published var paymentMethod: PaymentMethod?
    @Published var orderPlaced = false
    @Published var orderNumber = ""

    private let orderRepository: OrderRepository
    private let cartItems: [CartItem]

    init(cartItems: [CartItem]) {
        self.cartItems = cartItems
        self.orderRepository = OrderRepository()
    }

    func placeOrder() async {
        guard let address = deliveryAddress,
              let payment = paymentMethod else {
            return
        }

        do {
            let order = try await orderRepository.createOrder(
                items: cartItems,
                deliveryAddress: address,
                deliveryTime: deliveryTime,
                paymentMethod: payment
            )

            orderNumber = order.orderNumber
            orderPlaced = true

            // Clear cart
            try await orderRepository.clearCart()

            // Start live activity
            await startLiveActivity(for: order)

        } catch {
            // Handle error
        }
    }

    private func startLiveActivity(for order: Order) async {
        let attributes = OrderTrackingAttributes(orderId: order.id, orderNumber: order.orderNumber)
        let state = OrderTrackingAttributes.ContentState(
            status: .confirmed,
            estimatedDelivery: order.estimatedDelivery,
            courierName: nil,
            courierLocation: nil
        )

        do {
            let activity = try Activity.request(
                attributes: attributes,
                content: .init(state: state, staleDate: nil)
            )
        } catch {
            print("Failed to start Live Activity: \(error)")
        }
    }
}
```

---

#### 1.3.7 Live Order Tracking (iOS 26 Live Activities)

**Dynamic Island Integration:**
```swift
// OrderTrackingActivity.swift
import ActivityKit
import WidgetKit

struct OrderTrackingAttributes: ActivityAttributes {
    public struct ContentState: Codable, Hashable {
        var status: OrderStatus
        var estimatedDelivery: Date
        var courierName: String?
        var courierLocation: CLLocationCoordinate2D?
        var progressPercentage: Double
    }

    var orderId: String
    var orderNumber: String
}

struct OrderTrackingLiveActivity: Widget {
    var body: some WidgetConfiguration {
        ActivityConfiguration(for: OrderTrackingAttributes.self) { context in
            // Lock Screen View
            LockScreenLiveActivityView(context: context)
        } dynamicIsland: { context in
            DynamicIsland {
                // Expanded View
                DynamicIslandExpandedRegion(.leading) {
                    HStack(spacing: 8) {
                        Image(systemName: context.state.status.icon)
                            .foregroundColor(.green)

                        VStack(alignment: .leading, spacing: 2) {
                            Text(context.state.status.rawValue)
                                .font(.caption.bold())
                            if let courier = context.state.courierName {
                                Text(courier)
                                    .font(.caption2)
                                    .foregroundColor(.secondary)
                            }
                        }
                    }
                }

                DynamicIslandExpandedRegion(.trailing) {
                    VStack(alignment: .trailing, spacing: 2) {
                        Text("ETA")
                            .font(.caption2)
                            .foregroundColor(.secondary)
                        Text(context.state.estimatedDelivery, style: .timer)
                            .font(.caption.bold())
                    }
                }

                DynamicIslandExpandedRegion(.center) {
                    // Progress Bar
                    ProgressView(value: context.state.progressPercentage)
                        .tint(.green)
                }

                DynamicIslandExpandedRegion(.bottom) {
                    HStack(spacing: 16) {
                        Link(destination: URL(string: "dankdeals://order/\(context.attributes.orderId)")!) {
                            Label("View", systemImage: "eye.fill")
                        }

                        if context.state.courierName != nil {
                            Link(destination: URL(string: "tel://")!) {
                                Label("Call", systemImage: "phone.fill")
                            }
                        }
                    }
                }
            } compactLeading: {
                // Compact Leading (Dynamic Island Left)
                Image(systemName: context.state.status.icon)
                    .foregroundColor(.green)
            } compactTrailing: {
                // Compact Trailing (Dynamic Island Right)
                Text(context.state.estimatedDelivery, style: .timer)
                    .font(.caption2.bold())
            } minimal: {
                // Minimal View (when multiple activities)
                Image(systemName: "leaf.fill")
                    .foregroundColor(.green)
            }
        }
    }
}

// Lock Screen View
struct LockScreenLiveActivityView: View {
    let context: ActivityViewContext<OrderTrackingAttributes>

    var body: some View {
        VStack(spacing: 12) {
            HStack {
                VStack(alignment: .leading, spacing: 4) {
                    Text("Order #\(context.attributes.orderNumber)")
                        .font(.caption.bold())
                    Text(context.state.status.rawValue)
                        .font(.caption)
                        .foregroundColor(.secondary)
                }

                Spacer()

                VStack(alignment: .trailing, spacing: 4) {
                    Text("ETA")
                        .font(.caption2)
                        .foregroundColor(.secondary)
                    Text(context.state.estimatedDelivery, style: .timer)
                        .font(.caption.bold())
                }
            }

            ProgressView(value: context.state.progressPercentage)
                .tint(.green)

            if let courier = context.state.courierName {
                Text("\(courier) is delivering your order")
                    .font(.caption2)
                    .foregroundColor(.secondary)
            }
        }
        .padding()
    }
}

// OrderTrackingView.swift
struct OrderTrackingView: View {
    let orderId: String
    @StateObject private var viewModel: OrderTrackingViewModel
    @State private var region = MKCoordinateRegion()

    init(orderId: String) {
        self.orderId = orderId
        _viewModel = StateObject(wrappedValue: OrderTrackingViewModel(orderId: orderId))
    }

    var body: some View {
        ScrollView {
            VStack(spacing: 24) {
                // Live Map
                Map(coordinateRegion: $region, annotationItems: viewModel.mapAnnotations) { annotation in
                    MapAnnotation(coordinate: annotation.coordinate) {
                        if annotation.type == .courier {
                            CourierMarker(heading: viewModel.courierHeading)
                        } else {
                            DeliveryMarker()
                        }
                    }
                }
                .frame(height: 300)
                .cornerRadius(16)
                .overlay(alignment: .topTrailing) {
                    Button {
                        viewModel.centerOnCourier()
                    } label: {
                        Image(systemName: "location.fill")
                            .padding()
                            .background(.ultraThinMaterial)
                            .clipShape(Circle())
                    }
                    .padding()
                }

                // Order Status Timeline
                OrderStatusTimeline(
                    statuses: viewModel.statusHistory,
                    currentStatus: viewModel.currentStatus
                )

                // ETA Card
                ETACard(
                    estimatedTime: viewModel.estimatedDelivery,
                    deliveryAddress: viewModel.deliveryAddress
                )

                // Courier Info
                if let courier = viewModel.courier {
                    CourierInfoCard(
                        courier: courier,
                        onMessage: { viewModel.messageCourier() },
                        onCall: { viewModel.callCourier() }
                    )
                }

                // Order Items
                VStack(alignment: .leading, spacing: 12) {
                    Text("Order Items")
                        .font(.headline)

                    ForEach(viewModel.orderItems) { item in
                        OrderItemRow(item: item)
                    }
                }

                // Support Button
                Button("Contact Support") {
                    viewModel.contactSupport()
                }
                .buttonStyle(.bordered)
            }
            .padding()
        }
        .navigationTitle("Order #\(viewModel.orderNumber)")
        .task {
            await viewModel.startTracking()
        }
        .onDisappear {
            viewModel.stopTracking()
        }
    }
}

// OrderTrackingViewModel.swift
@MainActor
class OrderTrackingViewModel: ObservableObject {
    @Published var currentStatus: OrderStatus = .confirmed
    @Published var statusHistory: [OrderStatusUpdate] = []
    @Published var estimatedDelivery: Date = Date()
    @Published var courier: Courier?
    @Published var courierLocation: CLLocationCoordinate2D?
    @Published var courierHeading: Double = 0
    @Published var deliveryAddress: Address
    @Published var orderItems: [OrderItem] = []
    @Published var orderNumber: String = ""
    @Published var mapAnnotations: [MapAnnotation] = []

    private let orderId: String
    private let orderRepository: OrderRepository
    private var webSocketClient: WebSocketClient?
    private var activity: Activity<OrderTrackingAttributes>?

    init(orderId: String) {
        self.orderId = orderId
        self.orderRepository = OrderRepository()
        self.deliveryAddress = Address()  // Will be loaded
    }

    func startTracking() async {
        // Load initial order data
        await loadOrderDetails()

        // Connect to WebSocket for real-time updates
        await connectToRealTimeUpdates()
    }

    private func loadOrderDetails() async {
        do {
            let order = try await orderRepository.fetchOrder(id: orderId)

            orderNumber = order.orderNumber
            currentStatus = order.status
            statusHistory = order.statusHistory
            estimatedDelivery = order.estimatedDelivery
            courier = order.courier
            deliveryAddress = order.deliveryAddress
            orderItems = order.items

            updateMapAnnotations()
        } catch {
            // Handle error
        }
    }

    private func connectToRealTimeUpdates() async {
        webSocketClient = WebSocketClient()

        for await update in webSocketClient!.subscribe(to: "order:\(orderId)") {
            handleRealtimeUpdate(update)
        }
    }

    private func handleRealtimeUpdate(_ update: OrderUpdate) {
        switch update.type {
        case .statusChange:
            currentStatus = update.status
            statusHistory.append(update.statusUpdate)
            updateLiveActivity()

        case .courierLocation:
            courierLocation = update.location
            courierHeading = update.heading
            updateMapAnnotations()
            updateLiveActivity()

        case .etaUpdate:
            estimatedDelivery = update.newETA
            updateLiveActivity()

        case .courierAssigned:
            courier = update.courier
            updateLiveActivity()
        }
    }

    private func updateLiveActivity() {
        guard let activity = activity else { return }

        let state = OrderTrackingAttributes.ContentState(
            status: currentStatus,
            estimatedDelivery: estimatedDelivery,
            courierName: courier?.name,
            courierLocation: courierLocation,
            progressPercentage: currentStatus.progressPercentage
        )

        Task {
            await activity.update(
                ActivityContent(state: state, staleDate: nil)
            )
        }
    }

    private func updateMapAnnotations() {
        var annotations: [MapAnnotation] = []

        // Delivery location
        annotations.append(MapAnnotation(
            coordinate: deliveryAddress.coordinate,
            type: .delivery
        ))

        // Courier location
        if let courierLoc = courierLocation {
            annotations.append(MapAnnotation(
                coordinate: courierLoc,
                type: .courier
            ))
        }

        mapAnnotations = annotations
    }

    func stopTracking() {
        webSocketClient?.disconnect()
    }
}
```

---

### 1.4 iOS 26 Advanced Features

#### 1.4.1 App Intents (Siri Shortcuts)

```swift
// OrderIntent.swift
import AppIntents

struct ReorderIntent: AppIntent {
    static var title: LocalizedStringResource = "Reorder from DankDeals"
    static var description = IntentDescription("Quickly reorder your last order")

    @Parameter(title: "Order")
    var lastOrder: OrderEntity?

    static var parameterSummary: some ParameterSummary {
        Summary("Reorder \(\.$lastOrder)")
    }

    @MainActor
    func perform() async throws -> some IntentResult {
        guard let order = lastOrder else {
            throw IntentError.noLastOrder
        }

        let cartRepository = CartRepository()
        try await cartRepository.addItems(from: order)

        return .result(dialog: "Added \(order.items.count) items to your cart")
    }
}

struct TrackOrderIntent: AppIntent {
    static var title: LocalizedStringResource = "Track my DankDeals order"

    @MainActor
    func perform() async throws -> some IntentResult & OpensIntent {
        let orderRepository = OrderRepository()

        guard let activeOrder = try await orderRepository.fetchActiveOrder() else {
            throw IntentError.noActiveOrder
        }

        return .result(
            dialog: "Your order is \(activeOrder.status.rawValue). ETA: \(activeOrder.estimatedDelivery.formatted())",
            opensIntent: OrderTrackingIntent(orderId: activeOrder.id)
        )
    }
}

struct BrowseMenuIntent: AppIntent {
    static var title: LocalizedStringResource = "Browse DankDeals menu"

    @Parameter(title: "Category")
    var category: CategoryEntity?

    @MainActor
    func perform() async throws -> some IntentResult & OpensIntent {
        return .result(
            opensIntent: BrowseIntent(category: category)
        )
    }
}

// App Shortcuts Provider
struct DankDealsShortcuts: AppShortcutsProvider {
    static var appShortcuts: [AppShortcut] {
        AppShortcut(
            intent: TrackOrderIntent(),
            phrases: [
                "Track my \(.applicationName) order",
                "Where is my \(.applicationName) delivery",
                "Check \(.applicationName) order status"
            ],
            shortTitle: "Track Order",
            systemImageName: "location.fill"
        )

        AppShortcut(
            intent: ReorderIntent(),
            phrases: [
                "Reorder from \(.applicationName)",
                "Order again from \(.applicationName)"
            ],
            shortTitle: "Reorder",
            systemImageName: "arrow.clockwise"
        )

        AppShortcut(
            intent: BrowseMenuIntent(),
            phrases: [
                "Browse \(.applicationName)",
                "Show me \(.applicationName) menu"
            ],
            shortTitle: "Browse Menu",
            systemImageName: "leaf.fill"
        )
    }
}
```

---

#### 1.4.2 Widgets (Lock Screen & Home Screen)

```swift
// OrderStatusWidget.swift
import WidgetKit
import SwiftUI

struct OrderStatusWidget: Widget {
    let kind: String = "OrderStatusWidget"

    var body: some WidgetConfiguration {
        AppIntentConfiguration(
            kind: kind,
            intent: OrderStatusIntent.self,
            provider: OrderStatusProvider()
        ) { entry in
            OrderStatusEntryView(entry: entry)
        }
        .configurationDisplayName("Order Status")
        .description("Track your active DankDeals order")
        .supportedFamilies([
            .accessoryCircular,
            .accessoryRectangular,
            .accessoryInline,
            .systemSmall,
            .systemMedium
        ])
    }
}

struct OrderStatusProvider: AppIntentTimelineProvider {
    func placeholder(in context: Context) -> OrderStatusEntry {
        OrderStatusEntry(
            date: Date(),
            orderNumber: "1234",
            status: .inTransit,
            eta: Date().addingTimeInterval(1800)
        )
    }

    func snapshot(for configuration: OrderStatusIntent, in context: Context) async -> OrderStatusEntry {
        // Return snapshot
    }

    func timeline(for configuration: OrderStatusIntent, in context: Context) async -> Timeline<OrderStatusEntry> {
        let orderRepository = OrderRepository()

        guard let activeOrder = try? await orderRepository.fetchActiveOrder() else {
            // Return empty state
            return Timeline(entries: [], policy: .never)
        }

        let entry = OrderStatusEntry(
            date: Date(),
            orderNumber: activeOrder.orderNumber,
            status: activeOrder.status,
            eta: activeOrder.estimatedDelivery
        )

        // Refresh every 2 minutes
        let nextUpdate = Date().addingTimeInterval(120)
        return Timeline(entries: [entry], policy: .after(nextUpdate))
    }
}

struct OrderStatusEntryView: View {
    @Environment(\.widgetFamily) var family
    let entry: OrderStatusEntry

    var body: some View {
        switch family {
        case .accessoryCircular:
            CircularWidgetView(entry: entry)
        case .accessoryRectangular:
            RectangularWidgetView(entry: entry)
        case .accessoryInline:
            InlineWidgetView(entry: entry)
        case .systemSmall:
            SmallWidgetView(entry: entry)
        case .systemMedium:
            MediumWidgetView(entry: entry)
        default:
            EmptyView()
        }
    }
}

// Lock Screen Circular Widget
struct CircularWidgetView: View {
    let entry: OrderStatusEntry

    var body: some View {
        ZStack {
            AccessoryWidgetBackground()

            VStack(spacing: 2) {
                Image(systemName: entry.status.icon)
                    .font(.title3)

                Text(entry.eta, style: .timer)
                    .font(.caption2.bold())
            }
        }
    }
}

// Lock Screen Rectangular Widget
struct RectangularWidgetView: View {
    let entry: OrderStatusEntry

    var body: some View {
        VStack(alignment: .leading, spacing: 4) {
            HStack {
                Image(systemName: entry.status.icon)
                Text("Order #\(entry.orderNumber)")
                    .font(.caption.bold())
            }

            Text(entry.status.rawValue)
                .font(.caption2)
                .foregroundColor(.secondary)

            HStack {
                Text("ETA:")
                    .font(.caption2)
                Text(entry.eta, style: .timer)
                    .font(.caption2.bold())
            }
        }
        .padding(8)
    }
}
```

---

#### 1.4.3 Push Notifications & Rich Notifications

```swift
// NotificationService.swift (Notification Service Extension)
import UserNotifications

class NotificationService: UNNotificationServiceExtension {
    var contentHandler: ((UNNotificationContent) -> Void)?
    var bestAttemptContent: UNMutableNotificationContent?

    override func didReceive(
        _ request: UNNotificationRequest,
        withContentHandler contentHandler: @escaping (UNNotificationContent) -> Void
    ) {
        self.contentHandler = contentHandler
        bestAttemptContent = (request.content.mutableCopy() as? UNMutableNotificationContent)

        guard let bestAttemptContent = bestAttemptContent else { return }

        // Customize notification based on type
        if let orderUpdate = request.content.userInfo["orderUpdate"] as? [String: Any] {
            handleOrderUpdate(orderUpdate, content: bestAttemptContent)
        }

        contentHandler(bestAttemptContent)
    }

    private func handleOrderUpdate(_ update: [String: Any], content: UNMutableNotificationContent) {
        guard let status = update["status"] as? String else { return }

        // Add custom content
        switch status {
        case "confirmed":
            content.title = "Order Confirmed!"
            content.body = "Your order is being prepared"
            content.sound = .default

        case "picked_up":
            content.title = "Out for Delivery"
            if let courierName = update["courierName"] as? String {
                content.body = "\(courierName) is delivering your order"
            }
            content.interruptionLevel = .timeSensitive

        case "nearby":
            content.title = "Driver Nearby!"
            content.body = "Your driver is 2 minutes away"
            content.interruptionLevel = .critical
            content.sound = .defaultCritical

        case "delivered":
            content.title = "Delivered!"
            content.body = "Enjoy your order from DankDeals"

        default:
            break
        }

        // Add action buttons
        let trackAction = UNNotificationAction(
            identifier: "TRACK_ACTION",
            title: "Track Order",
            options: [.foreground]
        )

        let contactAction = UNNotificationAction(
            identifier: "CONTACT_ACTION",
            title: "Contact Driver",
            options: [.foreground]
        )

        let category = UNNotificationCategory(
            identifier: "ORDER_UPDATE",
            actions: [trackAction, contactAction],
            intentIdentifiers: [],
            options: []
        )

        UNUserNotificationCenter.current().setNotificationCategories([category])
        content.categoryIdentifier = "ORDER_UPDATE"
    }
}

// AppDelegate.swift - Notification Handling
extension AppDelegate: UNUserNotificationCenterDelegate {
    func application(
        _ application: UIApplication,
        didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?
    ) -> Bool {
        UNUserNotificationCenter.current().delegate = self
        requestNotificationPermission()
        return true
    }

    func requestNotificationPermission() {
        UNUserNotificationCenter.current().requestAuthorization(options: [.alert, .sound, .badge]) { granted, error in
            if granted {
                DispatchQueue.main.async {
                    UIApplication.shared.registerForRemoteNotifications()
                }
            }
        }
    }

    // Handle notification tap
    func userNotificationCenter(
        _ center: UNUserNotificationCenter,
        didReceive response: UNNotificationResponse,
        withCompletionHandler completionHandler: @escaping () -> Void
    ) {
        let userInfo = response.notification.request.content.userInfo

        if let orderId = userInfo["orderId"] as? String {
            // Navigate to order tracking
            NotificationCenter.default.post(
                name: .navigateToOrder,
                object: nil,
                userInfo: ["orderId": orderId]
            )
        }

        completionHandler()
    }

    // Handle foreground notifications
    func userNotificationCenter(
        _ center: UNUserNotificationCenter,
        willPresent notification: UNNotification,
        withCompletionHandler completionHandler: @escaping (UNNotificationPresentationOptions) -> Void
    ) {
        completionHandler([.banner, .sound, .badge])
    }
}
```

---

### 1.5 Design System (DoorDash-Inspired)

**Color Palette:**
```swift
// Color+Theme.swift
extension Color {
    // Primary Brand Colors
    static let brandPrimary = Color("BrandPrimary")  // Cannabis green: #4CAF50
    static let brandSecondary = Color("BrandSecondary")  // Dark green: #2E7D32
    static let brandAccent = Color("BrandAccent")  // Gold/Yellow: #FFC107

    // Semantic Colors
    static let success = Color.green
    static let warning = Color.orange
    static let error = Color.red
    static let info = Color.blue

    // UI Colors (Light Mode)
    static let background = Color(.systemBackground)
    static let secondaryBackground = Color(.secondarySystemBackground)
    static let cardBackground = Color(.tertiarySystemBackground)

    // Text Colors
    static let primaryText = Color.primary
    static let secondaryText = Color.secondary
    static let tertiaryText = Color(.tertiaryLabel)
}
```

**Typography:**
```swift
// Font+Theme.swift
extension Font {
    static let displayLarge = Font.system(size: 34, weight: .bold)
    static let displayMedium = Font.system(size: 28, weight: .bold)
    static let displaySmall = Font.system(size: 24, weight: .bold)

    static let headlineLarge = Font.system(size: 22, weight: .semibold)
    static let headlineMedium = Font.system(size: 18, weight: .semibold)
    static let headlineSmall = Font.system(size: 16, weight: .semibold)

    static let bodyLarge = Font.system(size: 17, weight: .regular)
    static let bodyMedium = Font.system(size: 15, weight: .regular)
    static let bodySmall = Font.system(size: 13, weight: .regular)

    static let labelLarge = Font.system(size: 14, weight: .medium)
    static let labelMedium = Font.system(size: 12, weight: .medium)
    static let labelSmall = Font.system(size: 11, weight: .medium)
}
```

**Component Library:**
```swift
// PrimaryButton.swift
struct PrimaryButton: View {
    let title: String
    let action: () async -> Void
    var isLoading = false

    var body: some View {
        Button {
            Task { await action() }
        } label: {
            HStack {
                if isLoading {
                    ProgressView()
                        .progressViewStyle(.circular)
                        .tint(.white)
                }

                Text(title)
                    .font(.bodyLarge.weight(.semibold))
            }
            .frame(maxWidth: .infinity)
            .frame(height: 54)
            .background(Color.brandPrimary)
            .foregroundColor(.white)
            .cornerRadius(12)
        }
        .disabled(isLoading)
    }
}

// ProductCard.swift (DoorDash-style minimal card)
struct ProductCard: View {
    let product: Product

    var body: some View {
        VStack(alignment: .leading, spacing: 8) {
            // Image
            AsyncImage(url: product.imageURL) { image in
                image
                    .resizable()
                    .aspectRatio(contentMode: .fill)
            } placeholder: {
                Rectangle()
                    .fill(Color.secondaryBackground)
                    .overlay {
                        ProgressView()
                    }
            }
            .frame(height: 140)
            .clipped()
            .cornerRadius(12)

            // Info
            VStack(alignment: .leading, spacing: 4) {
                Text(product.name)
                    .font(.bodyMedium.weight(.semibold))
                    .lineLimit(2)

                HStack(spacing: 4) {
                    Image(systemName: "star.fill")
                        .font(.caption)
                        .foregroundColor(.yellow)

                    Text("\(product.rating, specifier: "%.1f")")
                        .font(.labelSmall)

                    Text("•")
                        .font(.labelSmall)
                        .foregroundColor(.secondary)

                    Text(product.category.rawValue)
                        .font(.labelSmall)
                        .foregroundColor(.secondary)
                }

                Text("$\(product.price, specifier: "%.2f")")
                    .font(.bodyMedium.weight(.bold))
                    .foregroundColor(.brandPrimary)
            }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
    }
}
```

---

## Part 2: iOS Courier App (DankDeals Driver)

### 2.1 Technical Foundation

Same tech stack as Customer App with additional features:
- Background location tracking
- Route optimization
- Camera integration (proof of delivery)
- Signature capture

### 2.2 Core Features

#### 2.2.1 Driver Dashboard

```swift
struct DriverDashboardView: View {
    @StateObject private var viewModel = DriverDashboardViewModel()
    @State private var isOnline = false

    var body: some View {
        VStack(spacing: 24) {
            // Online/Offline Toggle
            HStack {
                VStack(alignment: .leading) {
                    Text(isOnline ? "You're Online" : "You're Offline")
                        .font(.title2.bold())

                    Text(isOnline ? "Ready to accept deliveries" : "Toggle to start receiving orders")
                        .font(.subheadline)
                        .foregroundColor(.secondary)
                }

                Spacer()

                Toggle("", isOn: $isOnline)
                    .labelsHidden()
                    .tint(.brandPrimary)
                    .scaleEffect(1.2)
            }
            .padding()
            .background(Color.cardBackground)
            .cornerRadius(16)

            // Today's Stats
            HStack(spacing: 16) {
                StatCard(
                    title: "Deliveries",
                    value: "\(viewModel.todayStats.deliveries)",
                    icon: "shippingbox.fill",
                    color: .blue
                )

                StatCard(
                    title: "Earnings",
                    value: "$\(viewModel.todayStats.earnings, specifier: "%.2f")",
                    icon: "dollarsign.circle.fill",
                    color: .green
                )

                StatCard(
                    title: "Hours",
                    value: "\(viewModel.todayStats.hours, specifier: "%.1f")",
                    icon: "clock.fill",
                    color: .orange
                )
            }

            // Active/Pending Orders
            if !viewModel.activeOrders.isEmpty {
                VStack(alignment: .leading, spacing: 12) {
                    Text("Active Deliveries")
                        .font(.headline)

                    ForEach(viewModel.activeOrders) { order in
                        ActiveOrderCard(order: order)
                    }
                }
            }

            if !viewModel.pendingOrders.isEmpty && isOnline {
                VStack(alignment: .leading, spacing: 12) {
                    Text("Available Orders")
                        .font(.headline)

                    ForEach(viewModel.pendingOrders) { order in
                        PendingOrderCard(
                            order: order,
                            onAccept: { await viewModel.acceptOrder(order) },
                            onDecline: { await viewModel.declineOrder(order) }
                        )
                    }
                }
            }

            Spacer()
        }
        .padding()
        .onChange(of: isOnline) { _, newValue in
            await viewModel.setOnlineStatus(newValue)
        }
    }
}
```

#### 2.2.2 Delivery Flow

```swift
struct DeliveryFlowView: View {
    let order: Order
    @StateObject private var viewModel: DeliveryViewModel
    @State private var showNavigation = false

    init(order: Order) {
        self.order = order
        _viewModel = StateObject(wrappedValue: DeliveryViewModel(order: order))
    }

    var body: some View {
        VStack(spacing: 0) {
            // Map with route
            Map(coordinateRegion: $viewModel.region, annotationItems: viewModel.annotations) { annotation in
                // Map markers
            }
            .frame(height: 400)
            .overlay(alignment: .topTrailing) {
                Button("Navigate") {
                    viewModel.openNavigation()
                }
                .buttonStyle(.bordered)
                .padding()
            }

            // Delivery Steps
            ScrollView {
                VStack(spacing: 20) {
                    // Current Step
                    DeliveryStepCard(step: viewModel.currentStep, order: order)

                    // Order Details
                    OrderSummarySection(order: order)

                    // Customer Info
                    CustomerInfoSection(
                        customer: order.customer,
                        onCall: { viewModel.callCustomer() },
                        onMessage: { viewModel.messageCustomer() }
                    )

                    // Delivery Instructions
                    if let instructions = order.deliveryInstructions {
                        InstructionsCard(instructions: instructions)
                    }

                    // Action Button (changes based on step)
                    DeliveryActionButton(
                        step: viewModel.currentStep,
                        onAction: { await viewModel.completeCurrentStep() }
                    )
                }
                .padding()
            }
        }
    }
}

// DeliveryViewModel.swift
@MainActor
class DeliveryViewModel: ObservableObject {
    @Published var currentStep: DeliveryStep = .pickUp
    @Published var region = MKCoordinateRegion()
    @Published var annotations: [MapAnnotation] = []

    private let order: Order
    private let locationManager: LocationManager
    private var backgroundTask: BGTask?

    enum DeliveryStep {
        case pickUp       // At dispensary
        case inTransit    // On the way
        case arrived      // At customer location
        case verifyID     // Check ID
        case complete     // Mark delivered
    }

    func completeCurrentStep() async {
        switch currentStep {
        case .pickUp:
            // Mark order picked up
            try? await updateOrderStatus(.pickedUp)
            currentStep = .inTransit
            startBackgroundLocationTracking()

        case .inTransit:
            // Automatically advances when arrived at geofence
            break

        case .arrived:
            currentStep = .verifyID

        case .verifyID:
            // Show ID verification screen
            showIDVerification()

        case .complete:
            // Show proof of delivery screen
            showProofOfDelivery()
        }
    }

    func startBackgroundLocationTracking() {
        // Start continuous location updates
        locationManager.startMonitoringSignificantLocationChanges()

        // Create geofence for delivery address
        locationManager.startMonitoring(for: order.deliveryAddress.coordinate, radius: 100)
    }

    func openNavigation() {
        let destination = order.deliveryAddress.coordinate
        let url = URL(string: "http://maps.apple.com/?daddr=\(destination.latitude),\(destination.longitude)&dirflg=d")!
        UIApplication.shared.open(url)
    }
}
```

#### 2.2.3 Proof of Delivery

```swift
struct ProofOfDeliveryView: View {
    let order: Order
    @StateObject private var viewModel = ProofOfDeliveryViewModel()
    @State private var capturedImage: UIImage?
    @State private var signature: UIImage?
    @State private var showCamera = false
    @State private var showSignature = false

    var body: some View {
        VStack(spacing: 24) {
            Text("Proof of Delivery")
                .font(.title2.bold())

            // Photo Capture
            VStack(alignment: .leading, spacing: 12) {
                Text("Photo of Delivery")
                    .font(.headline)

                if let image = capturedImage {
                    Image(uiImage: image)
                        .resizable()
                        .aspectRatio(contentMode: .fill)
                        .frame(height: 200)
                        .cornerRadius(12)
                } else {
                    Button {
                        showCamera = true
                    } label: {
                        VStack {
                            Image(systemName: "camera.fill")
                                .font(.largeTitle)
                            Text("Take Photo")
                        }
                        .frame(maxWidth: .infinity)
                        .frame(height: 200)
                        .background(Color.secondaryBackground)
                        .cornerRadius(12)
                    }
                }
            }

            // Signature Capture
            VStack(alignment: .leading, spacing: 12) {
                Text("Customer Signature")
                    .font(.headline)

                if let sig = signature {
                    Image(uiImage: sig)
                        .resizable()
                        .aspectRatio(contentMode: .fit)
                        .frame(height: 150)
                        .background(Color.white)
                        .cornerRadius(12)
                } else {
                    Button {
                        showSignature = true
                    } label: {
                        VStack {
                            Image(systemName: "signature")
                                .font(.largeTitle)
                            Text("Capture Signature")
                        }
                        .frame(maxWidth: .infinity)
                        .frame(height: 150)
                        .background(Color.secondaryBackground)
                        .cornerRadius(12)
                    }
                }
            }

            // Notes
            TextField("Delivery notes (optional)", text: $viewModel.notes, axis: .vertical)
                .textFieldStyle(.roundedBorder)
                .lineLimit(3...6)

            Spacer()

            // Complete Delivery Button
            PrimaryButton("Complete Delivery") {
                await viewModel.completeDelivery(
                    order: order,
                    photo: capturedImage,
                    signature: signature
                )
            }
            .disabled(capturedImage == nil || signature == nil)
        }
        .padding()
        .sheet(isPresented: $showCamera) {
            CameraView(capturedImage: $capturedImage)
        }
        .sheet(isPresented: $showSignature) {
            SignatureCaptureView(signature: $signature)
        }
    }
}

// SignatureCaptureView.swift
struct SignatureCaptureView: View {
    @Binding var signature: UIImage?
    @Environment(\.dismiss) var dismiss
    @State private var canvas = PKCanvasView()

    var body: some View {
        NavigationStack {
            VStack {
                SignatureCanvas(canvas: $canvas)
                    .frame(maxWidth: .infinity, maxHeight: .infinity)
                    .background(Color.white)
                    .cornerRadius(12)
                    .padding()

                HStack(spacing: 16) {
                    Button("Clear") {
                        canvas.drawing = PKDrawing()
                    }
                    .buttonStyle(.bordered)

                    PrimaryButton("Save") {
                        signature = canvas.drawing.image(from: canvas.bounds, scale: 1.0)
                        dismiss()
                    }
                }
                .padding()
            }
            .navigationTitle("Sign Here")
            .navigationBarTitleDisplayMode(.inline)
        }
    }
}
```

---

## Part 3: Vendor Portal (React/Next.js)

### 3.1 Technical Stack

```json
{
  "dependencies": {
    "next": "14.2.0",
    "react": "18.3.0",
    "react-dom": "18.3.0",
    "@supabase/supabase-js": "^2.39.0",
    "@tanstack/react-query": "^5.0.0",
    "recharts": "^2.10.0",
    "date-fns": "^3.0.0",
    "react-hook-form": "^7.49.0",
    "zod": "^3.22.4",
    "@radix-ui/react-dialog": "^1.0.5",
    "@radix-ui/react-dropdown-menu": "^2.0.6",
    "@radix-ui/react-select": "^2.0.0",
    "@radix-ui/react-toast": "^1.1.5",
    "lucide-react": "^0.300.0",
    "tailwindcss": "^3.4.0",
    "class-variance-authority": "^0.7.0",
    "clsx": "^2.1.0",
    "tailwind-merge": "^2.2.0"
  }
}
```

### 3.2 Project Structure

```
vendor-portal/
├── src/
│   ├── app/
│   │   ├── (auth)/
│   │   │   ├── login/
│   │   │   └── layout.tsx
│   │   ├── (dashboard)/
│   │   │   ├── dashboard/
│   │   │   │   └── page.tsx
│   │   │   ├── orders/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [id]/page.tsx
│   │   │   ├── products/
│   │   │   │   ├── page.tsx
│   │   │   │   ├── new/page.tsx
│   │   │   │   └── [id]/edit/page.tsx
│   │   │   ├── inventory/
│   │   │   │   └── page.tsx
│   │   │   ├── analytics/
│   │   │   │   └── page.tsx
│   │   │   └── layout.tsx
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── ui/
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── dialog.tsx
│   │   │   ├── form.tsx
│   │   │   ├── input.tsx
│   │   │   ├── select.tsx
│   │   │   ├── table.tsx
│   │   │   └── toast.tsx
│   │   ├── layout/
│   │   │   ├── sidebar.tsx
│   │   │   ├── header.tsx
│   │   │   └── nav.tsx
│   │   ├── orders/
│   │   │   ├── order-list.tsx
│   │   │   ├── order-card.tsx
│   │   │   └── order-status-badge.tsx
│   │   ├── products/
│   │   │   ├── product-form.tsx
│   │   │   ├── product-list.tsx
│   │   │   └── product-card.tsx
│   │   └── analytics/
│   │       ├── revenue-chart.tsx
│   │       ├── orders-chart.tsx
│   │       └── stats-cards.tsx
│   ├── lib/
│   │   ├── supabase/
│   │   │   ├── client.ts
│   │   │   ├── server.ts
│   │   │   └── middleware.ts
│   │   ├── hooks/
│   │   │   ├── use-orders.ts
│   │   │   ├── use-products.ts
│   │   │   └── use-analytics.ts
│   │   └── utils.ts
│   └── types/
│       ├── database.ts
│       ├── orders.ts
│       └── products.ts
├── public/
├── .env.local
├── next.config.js
└── tailwind.config.ts
```

### 3.3 Core Features

#### 3.3.1 Dashboard Overview

```typescript
// app/(dashboard)/dashboard/page.tsx
import { DashboardStats } from '@/components/dashboard/stats'
import { RecentOrders } from '@/components/dashboard/recent-orders'
import { RevenueChart } from '@/components/analytics/revenue-chart'
import { TopProducts } from '@/components/dashboard/top-products'

export default async function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">
          Overview of your dispensary performance
        </p>
      </div>

      {/* Stats Cards */}
      <DashboardStats />

      {/* Revenue Chart */}
      <RevenueChart />

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Orders */}
        <RecentOrders />

        {/* Top Products */}
        <TopProducts />
      </div>
    </div>
  )
}

// components/dashboard/stats.tsx
'use client'

import { useQuery } from '@tanstack/react-query'
import { Card } from '@/components/ui/card'
import { DollarSign, ShoppingCart, TrendingUp, Users } from 'lucide-react'

export function DashboardStats() {
  const { data: stats } = useQuery({
    queryKey: ['dashboard-stats'],
    queryFn: async () => {
      const response = await fetch('/api/analytics/stats')
      return response.json()
    }
  })

  const statCards = [
    {
      title: 'Total Revenue',
      value: `$${stats?.totalRevenue.toLocaleString() ?? 0}`,
      change: stats?.revenueChange ?? 0,
      icon: DollarSign,
      color: 'text-green-600'
    },
    {
      title: 'Orders',
      value: stats?.totalOrders ?? 0,
      change: stats?.ordersChange ?? 0,
      icon: ShoppingCart,
      color: 'text-blue-600'
    },
    {
      title: 'Average Order Value',
      value: `$${stats?.averageOrderValue ?? 0}`,
      change: stats?.aovChange ?? 0,
      icon: TrendingUp,
      color: 'text-purple-600'
    },
    {
      title: 'Customers',
      value: stats?.totalCustomers ?? 0,
      change: stats?.customersChange ?? 0,
      icon: Users,
      color: 'text-orange-600'
    }
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {statCards.map((stat) => (
        <Card key={stat.title} className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">{stat.title}</p>
              <p className="text-2xl font-bold mt-2">{stat.value}</p>
              <p className={`text-sm mt-2 ${stat.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {stat.change >= 0 ? '+' : ''}{stat.change}% from last month
              </p>
            </div>
            <stat.icon className={`h-12 w-12 ${stat.color}`} />
          </div>
        </Card>
      ))}
    </div>
  )
}
```

#### 3.3.2 Order Management

```typescript
// app/(dashboard)/orders/page.tsx
'use client'

import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { OrderList } from '@/components/orders/order-list'
import { OrderFilters } from '@/components/orders/order-filters'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export default function OrdersPage() {
  const [status, setStatus] = useState<string>('all')
  const [dateRange, setDateRange] = useState<{start: Date, end: Date}>()

  const { data: orders, isLoading } = useQuery({
    queryKey: ['orders', status, dateRange],
    queryFn: async () => {
      const params = new URLSearchParams()
      if (status !== 'all') params.set('status', status)
      if (dateRange) {
        params.set('start', dateRange.start.toISOString())
        params.set('end', dateRange.end.toISOString())
      }

      const response = await fetch(`/api/orders?${params}`)
      return response.json()
    }
  })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Orders</h1>
        <p className="text-muted-foreground">
          Manage and track your delivery orders
        </p>
      </div>

      <Tabs defaultValue="all" onValueChange={setStatus}>
        <TabsList>
          <TabsTrigger value="all">All Orders</TabsTrigger>
          <TabsTrigger value="pending">Pending</TabsTrigger>
          <TabsTrigger value="confirmed">Confirmed</TabsTrigger>
          <TabsTrigger value="in_transit">In Transit</TabsTrigger>
          <TabsTrigger value="delivered">Delivered</TabsTrigger>
          <TabsTrigger value="cancelled">Cancelled</TabsTrigger>
        </TabsList>

        <div className="mt-6">
          <OrderFilters onDateRangeChange={setDateRange} />
        </div>

        <TabsContent value={status} className="mt-6">
          <OrderList orders={orders} isLoading={isLoading} />
        </TabsContent>
      </Tabs>
    </div>
  )
}

// components/orders/order-list.tsx
import { Order } from '@/types/orders'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { formatDistanceToNow } from 'date-fns'
import Link from 'next/link'

interface OrderListProps {
  orders?: Order[]
  isLoading: boolean
}

export function OrderList({ orders, isLoading }: OrderListProps) {
  if (isLoading) {
    return <div>Loading...</div>
  }

  if (!orders?.length) {
    return (
      <Card className="p-12 text-center">
        <p className="text-muted-foreground">No orders found</p>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      {orders.map((order) => (
        <Card key={order.id} className="p-6">
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <h3 className="text-lg font-semibold">
                  Order #{order.order_number}
                </h3>
                <Badge variant={getStatusVariant(order.status)}>
                  {order.status}
                </Badge>
              </div>

              <div className="text-sm text-muted-foreground">
                <p>{order.customer.name}</p>
                <p>{order.delivery_address.street}</p>
                <p>{formatDistanceToNow(new Date(order.created_at))} ago</p>
              </div>

              <div className="flex items-center gap-4 mt-4">
                <div>
                  <p className="text-sm text-muted-foreground">Items</p>
                  <p className="font-semibold">{order.items.length}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total</p>
                  <p className="font-semibold">${order.total.toFixed(2)}</p>
                </div>
                {order.courier && (
                  <div>
                    <p className="text-sm text-muted-foreground">Driver</p>
                    <p className="font-semibold">{order.courier.name}</p>
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <Link href={`/orders/${order.id}`}>
                <Button variant="outline" size="sm">
                  View Details
                </Button>
              </Link>

              {order.status === 'pending' && (
                <Button size="sm" onClick={() => confirmOrder(order.id)}>
                  Confirm Order
                </Button>
              )}
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}

function getStatusVariant(status: string) {
  const variants: Record<string, string> = {
    pending: 'warning',
    confirmed: 'info',
    in_transit: 'default',
    delivered: 'success',
    cancelled: 'destructive'
  }
  return variants[status] || 'default'
}
```

#### 3.3.3 Product Management

```typescript
// app/(dashboard)/products/new/page.tsx
'use client'

import { ProductForm } from '@/components/products/product-form'
import { useRouter } from 'next/navigation'
import { useMutation } from '@tanstack/react-query'
import { toast } from '@/components/ui/use-toast'

export default function NewProductPage() {
  const router = useRouter()

  const createProduct = useMutation({
    mutationFn: async (data: ProductFormData) => {
      const response = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      })
      if (!response.ok) throw new Error('Failed to create product')
      return response.json()
    },
    onSuccess: () => {
      toast({
        title: 'Success',
        description: 'Product created successfully'
      })
      router.push('/products')
    },
    onError: (error) => {
      toast({
        title: 'Error',
        description: error.message,
        variant: 'destructive'
      })
    }
  })

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Add New Product</h1>
        <p className="text-muted-foreground">
          Create a new product listing for your dispensary
        </p>
      </div>

      <ProductForm onSubmit={(data) => createProduct.mutate(data)} />
    </div>
  )
}

// components/products/product-form.tsx
'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Select } from '@/components/ui/select'
import { ImageUpload } from '@/components/ui/image-upload'

const productSchema = z.object({
  name: z.string().min(1, 'Product name is required'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  category: z.enum(['flower', 'edibles', 'vapes', 'concentrates', 'topicals', 'accessories']),
  strain_type: z.enum(['sativa', 'indica', 'hybrid']).optional(),
  thc_content: z.number().min(0).max(100),
  cbd_content: z.number().min(0).max(100),
  price: z.number().min(0),
  variants: z.array(z.object({
    size: z.string(),
    price: z.number(),
    stock: z.number()
  })),
  effects: z.array(z.string()).optional(),
  terpenes: z.array(z.string()).optional(),
  images: z.array(z.string()).min(1, 'At least one image is required')
})

type ProductFormData = z.infer<typeof productSchema>

interface ProductFormProps {
  defaultValues?: Partial<ProductFormData>
  onSubmit: (data: ProductFormData) => void
}

export function ProductForm({ defaultValues, onSubmit }: ProductFormProps) {
  const form = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
    defaultValues: defaultValues || {
      variants: [{ size: '1g', price: 0, stock: 0 }],
      effects: [],
      terpenes: [],
      images: []
    }
  })

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        {/* Basic Info */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Basic Information</h2>

          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Product Name</FormLabel>
                <FormControl>
                  <Input placeholder="Blue Dream" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Description</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Describe your product..."
                    className="min-h-[120px]"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="grid grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="category"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Category</FormLabel>
                  <Select {...field}>
                    <option value="flower">Flower</option>
                    <option value="edibles">Edibles</option>
                    <option value="vapes">Vapes</option>
                    <option value="concentrates">Concentrates</option>
                    <option value="topicals">Topicals</option>
                    <option value="accessories">Accessories</option>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="strain_type"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Strain Type</FormLabel>
                  <Select {...field}>
                    <option value="">Select type</option>
                    <option value="sativa">Sativa</option>
                    <option value="indica">Indica</option>
                    <option value="hybrid">Hybrid</option>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>

        {/* Cannabis Info */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Cannabis Information</h2>

          <div className="grid grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="thc_content"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>THC %</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      step="0.1"
                      {...field}
                      onChange={(e) => field.onChange(parseFloat(e.target.value))}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="cbd_content"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>CBD %</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      step="0.1"
                      {...field}
                      onChange={(e) => field.onChange(parseFloat(e.target.value))}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>

        {/* Images */}
        <FormField
          control={form.control}
          name="images"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Product Images</FormLabel>
              <FormControl>
                <ImageUpload
                  value={field.value}
                  onChange={field.onChange}
                  maxFiles={5}
                />
              </FormControl>
              <FormDescription>
                Upload up to 5 images. First image will be the cover.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Variants */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Variants & Pricing</h2>
          {/* Variant fields... */}
        </div>

        <div className="flex gap-4">
          <Button type="submit" size="lg">
            Save Product
          </Button>
          <Button type="button" variant="outline" size="lg">
            Cancel
          </Button>
        </div>
      </form>
    </Form>
  )
}
```

---

## Part 4: Database Schema & API

### 4.1 Supabase Tables (No Changes Required)

Your existing Supabase schema already supports all features needed for the iOS apps:

```sql
-- Tables used by iOS apps (already exist):
-- profiles
-- products
-- product_variants
-- orders
-- order_items
-- addresses
-- cart_items
-- payment_methods

-- Additional tables for courier app:
CREATE TABLE couriers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id),
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  vehicle_type TEXT,
  license_plate TEXT,
  rating DECIMAL(3,2) DEFAULT 5.0,
  total_deliveries INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT false,
  current_location GEOGRAPHY(POINT),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE courier_earnings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  courier_id UUID REFERENCES couriers(id),
  order_id UUID REFERENCES orders(id),
  base_pay DECIMAL(10,2),
  tip DECIMAL(10,2) DEFAULT 0,
  total DECIMAL(10,2),
  paid_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE delivery_tracking (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id UUID REFERENCES orders(id),
  courier_id UUID REFERENCES couriers(id),
  status TEXT NOT NULL,
  location GEOGRAPHY(POINT),
  heading DECIMAL(5,2),
  speed DECIMAL(5,2),
  timestamp TIMESTAMPTZ DEFAULT NOW()
);
```

### 4.2 Real-Time Subscriptions

```swift
// RealTimeClient.swift
import Supabase

actor RealtimeClient {
    private let supabase: SupabaseClient
    private var channels: [String: RealtimeChannel] = [:]

    init(supabase: SupabaseClient) {
        self.supabase = supabase
    }

    func subscribeToOrder(_ orderId: String) -> AsyncStream<OrderUpdate> {
        AsyncStream { continuation in
            let channel = supabase.channel("order:\(orderId)")

            channel
                .on("postgres_changes", schema: "public", table: "orders", filter: "id=eq.\(orderId)") { payload in
                    if let update = try? JSONDecoder().decode(OrderUpdate.self, from: payload.data) {
                        continuation.yield(update)
                    }
                }
                .on("postgres_changes", schema: "public", table: "delivery_tracking", filter: "order_id=eq.\(orderId)") { payload in
                    if let tracking = try? JSONDecoder().decode(DeliveryTracking.self, from: payload.data) {
                        continuation.yield(.locationUpdate(tracking))
                    }
                }
                .subscribe()

            channels[orderId] = channel

            continuation.onTermination = { @Sendable _ in
                Task { await self.unsubscribe(orderId) }
            }
        }
    }

    private func unsubscribe(_ orderId: String) {
        channels[orderId]?.unsubscribe()
        channels.removeValue(forKey: orderId)
    }
}
```

---

## Part 5: Development Timeline & Budget

### 5.1 16-Week Development Schedule

**Phase 1: Foundation (Weeks 1-3)**
- Week 1: Project setup, Xcode configuration, CI/CD pipeline
- Week 2: Core architecture, networking layer, Supabase integration
- Week 3: Authentication, user management, basic UI components

**Phase 2: Customer App Core Features (Weeks 4-7)**
- Week 4: Home screen, product browsing, search
- Week 5: Product details, cart management
- Week 6: Checkout flow, payment integration
- Week 7: Order tracking, Live Activities implementation

**Phase 3: Courier App (Weeks 8-10)**
- Week 8: Driver dashboard, order acceptance flow
- Week 9: Delivery flow, navigation integration
- Week 10: Proof of delivery, earnings tracking

**Phase 4: Vendor Portal (Weeks 11-13)**
- Week 11: Dashboard, analytics, order management
- Week 12: Product management, inventory tracking
- Week 13: Reporting, export functionality

**Phase 5: Polish & Testing (Weeks 14-16)**
- Week 14: Bug fixes, performance optimization
- Week 15: E2E testing, user acceptance testing
- Week 16: App Store submission preparation, final QA

### 5.2 Budget Breakdown

**Development Costs: $170,000 - $230,000**

| Role | Rate | Hours | Cost |
|------|------|-------|------|
| Senior iOS Engineer (Swift/SwiftUI) | $150-200/hr | 640 hrs | $96k-128k |
| Senior React/Next.js Engineer | $120-160/hr | 320 hrs | $38k-51k |
| UI/UX Designer | $100-140/hr | 160 hrs | $16k-22k |
| QA Engineer | $80-100/hr | 160 hrs | $13k-16k |
| Project Manager | $100-120/hr | 80 hrs | $8k-10k |

**Additional Costs:**
- Apple Developer Account: $99/year
- Third-party services (Analytics, Monitoring): $200-500/month
- TestFlight distribution: Included
- App Store optimization: $2k-5k

**Total: $173,099 - $232,099**

---

## Part 6: Deployment & App Store Submission

### 6.1 App Store Listing Requirements

**Customer App:**
```
App Name: DankDeals - Cannabis Delivery
Subtitle: Fast & Reliable Cannabis Delivery
Keywords: cannabis, delivery, dispensary, marijuana, weed
Age Rating: 21+
Category: Food & Drink (Cannabis delivery permitted in legal states)
```

**Screenshots Required:**
- iPhone 16 Pro Max (6.9")
- iPhone 16 Pro (6.3")
- iPad Pro (12.9")

**App Review Notes:**
- Geo-restriction to legal cannabis states
- Age verification at first launch
- Compliance documentation for cannabis delivery

### 6.2 Production Checklist

- [ ] Enable Bitcode (if required)
- [ ] Configure App Transport Security
- [ ] Add privacy policy URL
- [ ] Set up push notification certificates
- [ ] Configure deep linking (universal links)
- [ ] Add required permissions (Location, Camera, Photos)
- [ ] Test on physical devices
- [ ] Performance testing (< 2s launch time)
- [ ] Crash-free rate > 99.9%
- [ ] Battery usage optimization

---

## Conclusion

This specification provides a complete blueprint for building a production-ready cannabis delivery platform with three native applications:

1. **iOS Customer App** - Feature-rich shopping experience with Live Activities and Dynamic Island
2. **iOS Courier App** - Professional driver tools with real-time tracking
3. **Vendor Portal** - Comprehensive dispensary management dashboard

**Key Differentiators:**
- iOS 26 cutting-edge features (Live Activities, App Intents, Dynamic Island)
- DoorDash-inspired minimal design
- Real-time order tracking with WebSocket updates
- Supabase backend (no additional infrastructure needed)
- 16-week delivery timeline
- $170k-230k investment

**Next Steps:**
1. Approve technical stack & architecture
2. Finalize design mockups
3. Set up development environment
4. Begin Phase 1 (Foundation)
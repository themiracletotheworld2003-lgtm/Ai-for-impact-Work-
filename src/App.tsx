import React, { useMemo, useState } from 'react';
import {
  CartItem,
  CategoryId,
  DeliveryMethod,
  DistanceBand,
  PageRoute,
  Product,
  SubmittedCustomOrder,
} from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { CustomListPage } from './pages/CustomListPage';
import { HowItWorksPage } from './pages/HowItWorksPage';
import { TrustCheckPage } from './pages/TrustCheckPage';
import { FreshPackPage } from './pages/FreshPackPage';
import { BatchDeliveryPage } from './pages/BatchDeliveryPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { CheckoutPage } from './pages/CheckoutPage';

export default function App() {
  const [activeRoute, setActiveRoute] = useState<PageRoute>('home');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('scheduled');
  const [distanceBand, setDistanceBand] = useState<DistanceBand>('0-5');
  const [customOrderSeed, setCustomOrderSeed] = useState<SubmittedCustomOrder | null>(null);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, entry) => sum + entry.quantity, 0),
    [cartItems]
  );

  const handleNavigate = (route: PageRoute) => {
    setActiveRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCategoryFromHome = (category: CategoryId) => {
    setSelectedCategory(category);
    setActiveRoute('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (product: Product, quantity: number) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
    setCustomOrderSeed(null);
  };

  const handleStartDemoFromCustomOrder = (order: SubmittedCustomOrder) => {
    setCustomOrderSeed(order);
    setDeliveryMethod(order.deliveryMethod);
    setActiveRoute('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F4EFE3] text-[#1E2B25]">
      <Header
        activeRoute={activeRoute}
        onNavigate={handleNavigate}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="flex-1">
        {activeRoute === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onSelectCategory={handleSelectCategoryFromHome}
          />
        )}
        {activeRoute === 'shop' && (
          <ShopPage
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            onAddToCart={handleAddToCart}
            onNavigate={handleNavigate}
          />
        )}
        {activeRoute === 'custom-list' && (
          <CustomListPage
            onNavigate={handleNavigate}
            onStartDemoFromCustomOrder={handleStartDemoFromCustomOrder}
          />
        )}
        {activeRoute === 'how-it-works' && (
          <HowItWorksPage onNavigate={handleNavigate} />
        )}
        {activeRoute === 'trustcheck' && (
          <TrustCheckPage onNavigate={handleNavigate} />
        )}
        {activeRoute === 'freshpack' && (
          <FreshPackPage onNavigate={handleNavigate} />
        )}
        {activeRoute === 'batch-delivery' && (
          <BatchDeliveryPage onNavigate={handleNavigate} />
        )}
        {activeRoute === 'about' && <AboutPage onNavigate={handleNavigate} />}
        {activeRoute === 'contact' && <ContactPage />}
        {activeRoute === 'checkout' && (
          <CheckoutPage
            items={cartItems}
            deliveryMethod={deliveryMethod}
            onChangeDeliveryMethod={setDeliveryMethod}
            distanceBand={distanceBand}
            onChangeDistanceBand={setDistanceBand}
            customOrderSeed={customOrderSeed}
            onClearCart={handleClearCart}
            onNavigate={handleNavigate}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        deliveryMethod={deliveryMethod}
        onChangeDeliveryMethod={setDeliveryMethod}
        distanceBand={distanceBand}
        onChangeDistanceBand={setDistanceBand}
        onProceedToCheckout={() => {
          setIsCartOpen(false);
          handleNavigate('checkout');
        }}
        onExploreShop={() => {
          setIsCartOpen(false);
          handleNavigate('shop');
        }}
      />
    </div>
  );
}

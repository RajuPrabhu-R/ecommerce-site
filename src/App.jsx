import { StoreProvider } from './context/StoreContext.jsx';
import AnnouncementBar from './components/AnnouncementBar.jsx';
import Header from './components/Header.jsx';
import HeroSection from './components/HeroSection.jsx';
import CategoryGrid from './components/CategoryGrid.jsx';
import ShopTheLook from './components/ShopTheLook.jsx';
import CatalogSection from './components/CatalogSection.jsx';
import EditorialAndRecentlyViewed from './components/EditorialAndRecentlyViewed.jsx';
import Footer from './components/Footer.jsx';
import ProductDetailModal from './components/ProductDetailModal.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import CheckoutModal from './components/CheckoutModal.jsx';
import SearchOverlay from './components/SearchOverlay.jsx';
import WishlistDrawer from './components/WishlistDrawer.jsx';
import AccountModal from './components/AccountModal.jsx';
import Toast from './components/Toast.jsx';

export default function App() {
  return (
    <StoreProvider>
      <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#111111]">
        <AnnouncementBar />
        <Header />

        <main className="flex-1">
          <HeroSection />
          <CategoryGrid />
          <ShopTheLook />
          <CatalogSection />
          <EditorialAndRecentlyViewed />
        </main>

        <Footer />

        {/* Interactive Overlays & Drawers */}
        <ProductDetailModal />
        <CartDrawer />
        <CheckoutModal />
        <SearchOverlay />
        <WishlistDrawer />
        <AccountModal />
        <Toast />
      </div>
    </StoreProvider>
  );
}

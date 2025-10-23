import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import NowPlayingBar from './components/NowPlayingBar';
import HomePage from './components/HomePage';
import CategoryPage from './components/CategoryPage';
import PlaylistPage from './components/PlaylistPage';
import CheckoutPage from './components/CheckoutPage';
import ProfilePage from './components/ProfilePage';
import WishlistPage from './components/WishlistPage';
import SearchPage from './components/SearchPage';
import ChatPage from './components/ChatPage';
import PaymentSuccessModal from './components/PaymentSuccessModal';

import { Product, Playlist, QuickLink, User } from './types';
import { PRODUCTS, DEFAULT_USER } from './constants';
import './index.css';


type Page = 'home' | 'search' | 'wishlist' | 'chat' | 'playlist' | 'category' | 'checkout' | 'profile';

const App: React.FC = () => {
  const [page, setPage] = useState<Page>('home');
  const [isLoggedIn, setIsLoggedIn] = useState(true); // Default to logged in for demo purposes
  const [user, setUser] = useState<User>(DEFAULT_USER);
  const [cart, setCart] = useState<Product[]>([]);
  const [wishlist, setWishlist] = useState<string[]>(['p2', 'p5']);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(PRODUCTS[0]);
  const [selectedPlaylist, setSelectedPlaylist] = useState<Playlist | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<QuickLink | null>(null);
  const [showPaymentSuccess, setShowPaymentSuccess] = useState(false);

  const handleNavigate = (newPage: Page) => {
    setPage(newPage);
  };

  const handleLogin = () => setIsLoggedIn(true);
  const handleLogout = () => setIsLoggedIn(false);

  const handleAddToCart = (product: Product) => {
    setCart(prevCart => [...prevCart, product]);
    setSelectedProduct(product);
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };
  
  const handleClearCart = () => {
      setCart([]);
  }

  const handleAddToWishlist = (productId: string) => {
    setWishlist(prev => [...new Set([...prev, productId])]);
  };

  const handleRemoveFromWishlist = (productId: string) => {
    setWishlist(prev => prev.filter(id => id !== productId));
  };

  const handleProductSelect = (product: Product) => {
    setSelectedProduct(product);
  };
  
  const handleNavigateToPlaylist = (playlist: Playlist) => {
      setSelectedPlaylist(playlist);
      setPage('playlist');
  };

  const handleNavigateToCategory = (category: QuickLink) => {
      setSelectedCategory(category);
      setPage('category');
  };

  const handleUpdateProfile = (updatedUser: User) => {
      setUser(updatedUser);
  };
  
  const handleSuccessfulPayment = () => {
      handleClearCart();
      setShowPaymentSuccess(true);
      setTimeout(() => {
          setShowPaymentSuccess(false);
          setPage('home');
      }, 3000);
  };

  const renderPage = () => {
    switch (page) {
      case 'home':
        return <HomePage
            wishlist={wishlist}
            onProductSelect={handleProductSelect}
            onAddToCart={handleAddToCart}
            onNavigateToCategory={handleNavigateToCategory}
            onNavigateToPlaylist={handleNavigateToPlaylist}
            onAddToWishlist={handleAddToWishlist}
            onRemoveFromWishlist={handleRemoveFromWishlist}
        />;
      case 'category':
        if (selectedCategory) {
          const categoryProducts = PRODUCTS.filter(p => selectedCategory.productIds.includes(p.id));
          return <CategoryPage
            category={selectedCategory}
            products={categoryProducts}
            wishlist={wishlist}
            onProductSelect={handleProductSelect}
            onAddToCart={handleAddToCart}
            onAddToWishlist={handleAddToWishlist}
            onRemoveFromWishlist={handleRemoveFromWishlist}
            onBack={() => setPage('home')}
          />
        }
        return null;
      case 'playlist':
          if (selectedPlaylist) {
              const playlistProducts = PRODUCTS.filter(p => selectedPlaylist.productIds.includes(p.id));
              return <PlaylistPage
                  playlist={selectedPlaylist}
                  products={playlistProducts}
                  wishlist={wishlist}
                  onProductSelect={handleProductSelect}
                  onAddToCart={handleAddToCart}
                  onAddToWishlist={handleAddToWishlist}
                  onRemoveFromWishlist={handleRemoveFromWishlist}
                  onBack={() => setPage('home')}
              />
          }
          return null;
      case 'checkout':
          return <CheckoutPage
            cart={cart}
            isLoggedIn={isLoggedIn}
            onLogin={handleLogin}
            onSuccessfulPayment={handleSuccessfulPayment}
            onRemoveFromCart={handleRemoveFromCart}
            onBack={() => setPage('home')}
          />;
      case 'profile':
          return <ProfilePage user={user} onUpdateProfile={handleUpdateProfile} onBack={() => setPage('home')} />;
      case 'wishlist':
          const wishlistProducts = PRODUCTS.filter(p => wishlist.includes(p.id));
          return <WishlistPage
            products={wishlistProducts}
            wishlist={wishlist}
            onProductSelect={handleProductSelect}
            onAddToCart={handleAddToCart}
            onAddToWishlist={handleAddToWishlist}
            onRemoveFromWishlist={handleRemoveFromWishlist}
            onBack={() => setPage('home')}
          />;
      case 'search':
        return <SearchPage 
            products={PRODUCTS}
            wishlist={wishlist}
            onProductSelect={handleProductSelect}
            onAddToCart={handleAddToCart}
            onAddToWishlist={handleAddToWishlist}
            onRemoveFromWishlist={handleRemoveFromWishlist}
        />;
      case 'chat':
        return <ChatPage onBack={() => setPage('home')} />;
      default:
        return <div>Page not found</div>;
    }
  };

  return (
    <div className="h-screen flex flex-col bg-arkaenia-bg text-arkaenia-text font-sans">
      <div className="flex flex-1 overflow-hidden">
        <Sidebar page={page} onNavigate={handleNavigate} onNavigateToPlaylist={handleNavigateToPlaylist} />
        <main className="flex-1 overflow-y-auto">
            <Header
                cartCount={cart.length}
                isLoggedIn={isLoggedIn}
                user={user}
                onLogin={handleLogin}
                onLogout={handleLogout}
                onNavigateHome={() => handleNavigate('home')}
                onNavigateToCheckout={() => handleNavigate('checkout')}
                onNavigateToProfile={() => handleNavigate('profile')}
            />
            <div className="p-6">
                {renderPage()}
            </div>
        </main>
      </div>
      <NowPlayingBar product={selectedProduct} onAddToCart={handleAddToCart} />
      {showPaymentSuccess && <PaymentSuccessModal />}
    </div>
  );
};

export default App;
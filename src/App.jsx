import { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { initializeProducts } from './utils/productStorage';
import Login from './pages/Login';
import ProductList from './pages/ProductList';
import ProductDetail from './pages/ProductDetail';
import ProductForm from './components/ProductForm';
import HeroSlider from './components/HeroSlider';
import ShoppingCart from './components/ShoppingCart';
import Checkout from './pages/Checkout';
import './App.css';

const AppContent = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const [currentView, setCurrentView] = useState('home');
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [showLoginModal, setShowLoginModal] = useState(false);

  useEffect(() => {
    initializeProducts();
    const storedUsers = localStorage.getItem('users');
    if (!storedUsers || JSON.parse(storedUsers).length === 0) {
      localStorage.setItem('users', JSON.stringify([
        { id: '1', username: 'demo', password: 'demo123' }
      ]));
    }
    updateCartCount();
  }, []);

  const updateCartCount = () => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const total = cart.reduce((sum, item) => sum + item.quantity, 0);
    setCartCount(total);
  };

  const handleViewDetails = (productId) => {
    setSelectedProductId(productId);
    setCurrentView('detail');
  };

  const handleEditProduct = (productId) => {
    if (!isAuthenticated) {
      alert('Please login to edit products');
      setShowLoginModal(true);
      return;
    }
    setSelectedProductId(productId);
    setCurrentView('edit');
  };

  const handleAddProduct = () => {
    if (!isAuthenticated) {
      alert('Please login to add products');
      setShowLoginModal(true);
      return;
    }
    setSelectedProductId(null);
    setCurrentView('add');
  };

  const handleSaveProduct = () => {
    setCurrentView('list');
    setSelectedProductId(null);
  };

  const handleCancel = () => {
    setCurrentView('list');
    setSelectedProductId(null);
  };

  const handleBackToList = () => {
    setCurrentView('list');
    setSelectedProductId(null);
  };

  const handleShopNow = () => {
    setCurrentView('list');
  };

  const handleCheckout = () => {
    setIsCartOpen(false);
    if (!isAuthenticated) {
      setShowLoginModal(true);
      localStorage.setItem('redirectAfterLogin', 'checkout');
    } else {
      setCurrentView('checkout');
    }
  };

  const handleLoginSuccess = () => {
    setShowLoginModal(false);
    const redirect = localStorage.getItem('redirectAfterLogin');
    if (redirect === 'checkout') {
      setCurrentView('checkout');
      localStorage.removeItem('redirectAfterLogin');
    }
  };

  const handleCartUpdate = () => {
    updateCartCount();
  };

  if (showLoginModal) {
    return (
      <div>
        <Login onSuccess={handleLoginSuccess} onCancel={() => setShowLoginModal(false)} />
      </div>
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <div className="header-left">
            <h1 className="app-title" onClick={() => setCurrentView('home')} style={{ cursor: 'pointer' }}>
              Artisan Home Decor
            </h1>
            <nav className="nav-menu">
              <button
                onClick={() => setCurrentView('home')}
                className={currentView === 'home' ? 'active' : ''}
              >
                Home
              </button>
              <button
                onClick={handleBackToList}
                className={currentView === 'list' ? 'active' : ''}
              >
                Products
              </button>
            </nav>
          </div>

          <div className="header-right">
            <div className="cart-icon" onClick={() => setIsCartOpen(true)}>
              <span style={{ fontSize: '1.5rem', cursor: 'pointer' }}>🛒</span>
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </div>
            {isAuthenticated ? (
              <>
                <span className="user-info">Welcome, {user?.username}</span>
                <button onClick={logout} className="btn btn-outline">
                  Logout
                </button>
              </>
            ) : (
              <button onClick={() => setShowLoginModal(true)} className="btn btn-outline">
                Login
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="app-main" style={{ padding: currentView === 'home' ? 0 : '2rem' }}>
        {currentView === 'home' && (
          <>
            <HeroSlider onShopNow={handleShopNow} />
            <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '4rem 2rem' }}>
              <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Featured Collections</h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.125rem' }}>
                  Discover our carefully curated selection of handmade home decorations
                </p>
              </div>
              <ProductList
                onViewDetails={handleViewDetails}
                onEditProduct={handleEditProduct}
                onAddProduct={handleAddProduct}
                onCartUpdate={handleCartUpdate}
                compact={true}
              />
            </div>
          </>
        )}

        {currentView === 'list' && (
          <ProductList
            onViewDetails={handleViewDetails}
            onEditProduct={handleEditProduct}
            onAddProduct={handleAddProduct}
            onCartUpdate={handleCartUpdate}
          />
        )}

        {currentView === 'detail' && (
          <ProductDetail
            productId={selectedProductId}
            onBack={handleBackToList}
            onEdit={handleEditProduct}
            onCartUpdate={handleCartUpdate}
          />
        )}

        {(currentView === 'add' || currentView === 'edit') && (
          <ProductForm
            productId={selectedProductId}
            onSave={handleSaveProduct}
            onCancel={handleCancel}
          />
        )}

        {currentView === 'checkout' && (
          <Checkout onBack={() => { setCurrentView('home'); handleCartUpdate(); }} />
        )}
      </main>

      <footer className="app-footer">
        <p>Artisan Home Decor - {new Date().getFullYear()}</p>
      </footer>

      <ShoppingCart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onCheckout={handleCheckout}
      />
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;

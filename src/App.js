import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navigation from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ProductList from './pages/ProductList';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import AboutUs from './pages/AboutUs';
import ContactUs from './pages/ContactUs';
import LoginNew from './pages/LoginNew';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div>
      {isLoggedIn && <Navigation />}

      <main style={{ minHeight: '70vh' }}>
        <Routes>
          
          <Route
            path="/"
            element={
              isLoggedIn ? <Navigate to="/home" replace /> : <LoginNew onLogin={() => setIsLoggedIn(true)} />
            }
          />

          {/* Protected routes */}
          <Route
            path="/home"
            element={isLoggedIn ? <Home /> : <Navigate to="/" replace />}
          />
          <Route
            path="/products"
            element={isLoggedIn ? <ProductList /> : <Navigate to="/" replace />}
          />
          <Route
            path="/products/:productId"
            element={isLoggedIn ? <ProductDetail /> : <Navigate to="/" replace />}
          />
          <Route
            path="/cart"
            element={isLoggedIn ? <Cart /> : <Navigate to="/" replace />}
          />
          <Route
            path="/about"
            element={isLoggedIn ? <AboutUs /> : <Navigate to="/" replace />}
          />
          <Route
            path="/contact"
            element={isLoggedIn ? <ContactUs /> : <Navigate to="/" replace />}
          />
        </Routes>
      </main>

      {isLoggedIn && <Footer />}
    </div>
  );
}

export default App;

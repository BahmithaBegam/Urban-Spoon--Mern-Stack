import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, NavLink, useLocation } from 'react-router-dom';
import './App.css';
import MenuPage from './MenuPage';
import ContactPage from './ContactPage';
import AdminPage from './AdminPage';

function HomePage() {
  return (
    <main>
      {/* Hero Section */}
      <section id="home" className="hero">
        <span className="bg-food-item food-1" aria-hidden="true">🍕</span>
        <span className="bg-food-item food-2" aria-hidden="true">🌿</span>
        <span className="bg-food-item food-3" aria-hidden="true">🍜</span>
        <span className="bg-food-item food-4" aria-hidden="true">🍋</span>

        <div className="hero-content">
          <span className="hero-tag">Fresh • Flavorful • Handcrafted</span>
          <h1>
            Welcome to <span>Urban Spoon</span>
          </h1>
          <p className="hero-tagline">
            Savor vibrant global flavors crafted from farm-fresh ingredients. Every plate is prepared with passion, warmth, and a modern culinary twist.
          </p>

          <div className="hero-buttons">
            <Link to="/menu" className="btn-coral">Explore Our Menu</Link>
            <Link to="/contact" className="btn-teal">Find Us</Link>
          </div>

          <div className="hero-pills">
            <div className="pill"><span>✓</span> Fresh Daily Ingredients</div>
            <div className="pill"><span>✓</span> 115+ Dishes & Drinks</div>
            <div className="pill"><span>★</span> 4.9 Guest Rating</div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="food-card-frame">
            <img
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=85"
              alt="Urban Spoon Signature Dish"
              className="hero-food-img"
            />
            <div className="dish-tag">
              <strong>Signature Harvest Platter</strong>
              <span>Served Hot & Fresh Daily</span>
            </div>
          </div>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="welcome-section">
        <span className="bg-food-item food-5" aria-hidden="true">🥗</span>
        <span className="bg-food-item food-6" aria-hidden="true">🌶️</span>

        <span className="welcome-badge">Our Culinary Promise</span>
        <h2>Great Food, Warm Vibes</h2>
        <p className="welcome-text">
          At Urban Spoon, we believe dining should feel joyful, colorful, and unforgettable. Whether you are dropping in for a hearty lunch, refreshing beverages, or a cozy family dinner, our kitchen welcomes you with open arms.
        </p>

        <div className="features-row">
          <div className="feature-box">
            <h3>Farm-to-Table Fresh</h3>
            <p>Crisp seasonal vegetables, aromatic spices, and wholesome ingredients sourced every morning.</p>
          </div>
          <div className="feature-box">
            <h3>Crafted to Order</h3>
            <p>Nothing sits under a heat lamp—every starter, main course, and drink is prepared fresh when you order.</p>
          </div>
          <div className="feature-box">
            <h3>Cozy Atmosphere</h3>
            <p>Bright, welcoming spaces designed for relaxed conversations, celebrations, and everyday cravings.</p>
          </div>
        </div>
      </section>
    </main>
  );
}

function AppContent() {
  const [cart, setCart] = useState([]);
  const location = useLocation();
  const isMenuPage = location.pathname === '/menu';

  const handleAddToCart = (item) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.id === item.id);
      if (existing) {
        return prev.map((c) => (c.id === item.id ? { ...c, qty: c.qty + 1 } : c));
      }
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const handleUpdateQty = (id, newQty) => {
    if (newQty <= 0) {
      setCart((prev) => prev.filter((c) => c.id !== id));
      return;
    }
    setCart((prev) => prev.map((c) => (c.id === id ? { ...c, qty: newQty } : c)));
  };

  const handleRemoveItem = (id) => {
    setCart((prev) => prev.filter((c) => c.id !== id));
  };

  const handleClearCart = () => setCart([]);

  return (
    <div className="app-wrapper">
      {/* Sticky Navigation Bar */}
      <header>
        <nav className="navbar">
          <Link to="/" className="logo">
            <img
              src="/urban-spoon-logo.png"
              alt="Urban Spoon Logo"
              className="nav-logo-img"
            />
            <span>Urban <span className="logo-highlight">Spoon</span></span>
          </Link>

          <ul className="nav-links">
            <li>
              <NavLink
                to="/"
                end
                className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/menu"
                className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
              >
                Menu
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/contact"
                className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
              >
                Contact
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/admin"
                className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
              >
                Admin
              </NavLink>
            </li>
          </ul>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/menu"
          element={
            <MenuPage
              cart={cart}
              onAddToCart={handleAddToCart}
              onUpdateQty={handleUpdateQty}
              onRemoveItem={handleRemoveItem}
              onClearCart={handleClearCart}
            />
          }
        />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/admin" element={<AdminPage />} />
      </Routes>

      {/* Footer shows on Home, Contact & Admin, hidden ONLY on /menu */}
      {!isMenuPage && (
        <footer id="contact" className="footer">
          <div className="footer-horizontal">
            <div className="footer-col">
              <h3>Urban Spoon</h3>
              <p>Fresh flavors, warm hospitality, and memorable meals served daily.</p>
            </div>

            <div className="footer-col">
              <h4>📍 Address</h4>
              <p>42 Anna Nagar Main Road,</p>
              <p>Madurai, Tamil Nadu 625020</p>
            </div>

            <div className="footer-col">
              <h4>🕒 Opening Hours</h4>
              <p>Mon – Fri: 11:00 AM – 10:30 PM</p>
              <p>Sat – Sun: 10:00 AM – 11:30 PM</p>
            </div>
          </div>

          <div className="footer-bottom">
            <span>&copy; {new Date().getFullYear()} Urban Spoon Restaurant. All rights reserved.</span>
            <span>Made with ♥ for food lovers</span>
          </div>
        </footer>
      )}
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;


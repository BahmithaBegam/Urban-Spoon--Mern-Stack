import React, { useMemo, useState } from 'react';
import { menuCategories } from './menuData';

function MenuPage({ cart, onAddToCart, onUpdateQty, onRemoveItem, onClearCart }) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [vegOnly, setVegOnly] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [orderType, setOrderType] = useState('dine-in');
  const [tableNo, setTableNo] = useState('T-04');
  const [customerName, setCustomerName] = useState('');
  const [orderConfirmation, setOrderConfirmation] = useState(null);

  const filteredCategories = useMemo(() => {
    return menuCategories
      .filter((cat) => selectedCategory === 'all' || cat.id === selectedCategory)
      .map((cat) => ({
        ...cat,
        items: cat.items.filter((item) => {
          const matchesSearch =
            item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.description.toLowerCase().includes(searchTerm.toLowerCase());
          const matchesDiet = !vegOnly || item.type === 'veg';
          return matchesSearch && matchesDiet;
        }),
      }))
      .filter((cat) => cat.items.length > 0);
  }, [selectedCategory, searchTerm, vegOnly]);

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const gst = Math.round(subtotal * 0.05);
  const grandTotal = subtotal + gst;

  const getQtyInCart = (id) => {
    const found = cart.find((item) => item.id === id);
    return found ? found.qty : 0;
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;
    const orderId = `US-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderConfirmation({
      orderId,
      customerName: customerName.trim() || 'Guest',
      orderType,
      tableNo,
      total: grandTotal,
      count: totalItems,
    });
    onClearCart();
  };

  return (
    <div className="menu-page">
      {/* Header Banner */}
      <section className="menu-page-hero">
        <span className="hero-tag">Order Fresh • Served Hot</span>
        <h1>
          Urban Spoon <span>Full Menu</span>
        </h1>
        <p>
          Explore <strong>115 handcrafted items</strong> across Starters (30), Main Course (40), and Beverages (45). Add dishes to your cart and place your order instantly!
        </p>

        {/* Controls Bar */}
        <div className="menu-controls">
          <input
            type="text"
            className="menu-search-input"
            placeholder="🔍 Search dishes (e.g., Paneer, Biryani, Coffee)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <button
            type="button"
            className={`veg-toggle-btn ${vegOnly ? 'active' : ''}`}
            onClick={() => setVegOnly((prev) => !prev)}
          >
            <span className="diet-dot veg" /> Veg Only
          </button>

          <button
            type="button"
            className="open-cart-btn"
            onClick={() => setCartOpen(true)}
          >
            🛒 View Cart ({totalItems}) • ₹{grandTotal}
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div className="menu-tabs">
          <button
            type="button"
            className={`tab-pill ${selectedCategory === 'all' ? 'active' : ''}`}
            onClick={() => setSelectedCategory('all')}
          >
            🍽️ All Items (115)
          </button>
          {menuCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`tab-pill tab-${cat.accent} ${selectedCategory === cat.id ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat.id)}
            >
              {cat.icon} {cat.category} ({cat.items.length})
            </button>
          ))}
        </div>
      </section>

      {/* Menu Grid by Category */}
      <section className="menu-page-body">
        {filteredCategories.length === 0 ? (
          <div className="empty-menu-state">
            <h3>No dishes matched your search</h3>
            <p>Try clearing the search bar or turning off the Veg Only filter.</p>
          </div>
        ) : (
          filteredCategories.map((group) => (
            <div key={group.id} className={`mp-category-block mp-${group.accent}`}>
              <div className="mp-category-header">
                <h2>
                  {group.icon} {group.category}
                </h2>
                <span className="mp-count-badge">{group.items.length} dishes</span>
              </div>

              <div className="mp-grid">
                {group.items.map((item) => {
                  const qty = getQtyInCart(item.id);
                  return (
                    <article key={item.id} className={`mp-card mp-card-${group.accent}`}>
                      <div className="mp-img-wrap">
                        <img
                             src={item.image}
                             alt={item.name}
                             loading="lazy"
                             className="mp-img"
                             onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = 'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=600&q=80';
                        }}
                     />
                        <span className={`mp-diet-badge ${item.type}`}>
                          <span className={`diet-dot ${item.type}`} />
                          {item.type === 'veg' ? 'Veg' : 'Non-Veg'}
                        </span>
                      </div>

                      <div className="mp-card-body">
                        <div className="mp-title-price">
                          <h3>{item.name}</h3>
                          <span className="mp-price">₹{item.price}</span>
                        </div>
                        <p className="mp-desc">{item.description}</p>

                        <div className="mp-actions">
                          {qty === 0 ? (
                            <button
                              type="button"
                              className="add-btn"
                              onClick={() => onAddToCart(item)}
                            >
                              + Add to Cart
                            </button>
                          ) : (
                            <div className="qty-stepper">
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.id, qty - 1)}
                              >
                                −
                              </button>
                              <span>{qty}</span>
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.id, qty + 1)}
                              >
                                +
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          ))
        )}
      </section>

      {/* Floating Cart Button for Mobile/Scroll */}
      {totalItems > 0 && !cartOpen && (
        <button
          type="button"
          className="floating-cart-bar"
          onClick={() => setCartOpen(true)}
        >
          <span>🛒 {totalItems} item{totalItems > 1 ? 's' : ''} added</span>
          <strong>₹{grandTotal} • View Cart →</strong>
        </button>
      )}

      {/* Slide-in Cart Drawer */}
      {cartOpen && (
        <div className="cart-overlay" onClick={() => setCartOpen(false)}>
          <aside className="cart-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="cart-header">
              <h2>Your Order ({totalItems})</h2>
              <button
                type="button"
                className="cart-close"
                onClick={() => setCartOpen(false)}
              >
                ✕
              </button>
            </div>

            {orderConfirmation ? (
              <div className="order-success-box">
                <div className="success-icon">🎉</div>
                <h3>Order Placed Successfully!</h3>
                <p>
                  Order ID: <strong>{orderConfirmation.orderId}</strong>
                </p>
                <p>
                  Customer: <strong>{orderConfirmation.customerName}</strong>
                </p>
                <p>
                  Mode:{' '}
                  <strong>
                    {orderConfirmation.orderType === 'dine-in'
                      ? `Dine-In (${orderConfirmation.tableNo})`
                      : 'Takeaway'}
                  </strong>
                </p>
                <p>
                  Total Paid: <strong>₹{orderConfirmation.total}</strong> ({orderConfirmation.count} items)
                </p>
                <button
                  type="button"
                  className="add-btn"
                  onClick={() => {
                    setOrderConfirmation(null);
                    setCartOpen(false);
                  }}
                >
                  Order More Dishes
                </button>
              </div>
            ) : cart.length === 0 ? (
              <div className="cart-empty">
                <p>Your cart is empty right now.</p>
                <span>Add tasty starters, mains, or drinks to start ordering!</span>
              </div>
            ) : (
              <>
                <div className="cart-items-list">
                  {cart.map((item) => (
                    <div key={item.id} className="cart-item-row">
                      <img src={item.image} alt={item.name} className="cart-item-img" />
                      <div className="cart-item-info">
                        <h4>{item.name}</h4>
                        <p>₹{item.price} each</p>
                        <div className="qty-stepper small">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, item.qty - 1)}
                          >
                            −
                          </button>
                          <span>{item.qty}</span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, item.qty + 1)}
                          >
                            +
                          </button>
                        </div>
                      </div>
                      <div className="cart-item-end">
                        <strong>₹{item.price * item.qty}</strong>
                        <button
                          type="button"
                          className="remove-item-btn"
                          onClick={() => onRemoveItem(item.id)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <form className="cart-checkout-form" onSubmit={handlePlaceOrder}>
                  <div className="order-mode-row">
                    <button
                      type="button"
                      className={`mode-btn ${orderType === 'dine-in' ? 'active' : ''}`}
                      onClick={() => setOrderType('dine-in')}
                    >
                      Dine-In
                    </button>
                    <button
                      type="button"
                      className={`mode-btn ${orderType === 'takeaway' ? 'active' : ''}`}
                      onClick={() => setOrderType('takeaway')}
                    >
                      Takeaway
                    </button>
                  </div>

                  <input
                    type="text"
                    placeholder="Your Name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    required
                  />

                  {orderType === 'dine-in' && (
                    <input
                      type="text"
                      placeholder="Table Number (e.g. T-04)"
                      value={tableNo}
                      onChange={(e) => setTableNo(e.target.value)}
                      required
                    />
                  )}

                  <div className="bill-summary">
                    <div>
                      <span>Subtotal</span>
                      <span>₹{subtotal}</span>
                    </div>
                    <div>
                      <span>GST (5%)</span>
                      <span>₹{gst}</span>
                    </div>
                    <div className="bill-total">
                      <span>Grand Total</span>
                      <span>₹{grandTotal}</span>
                    </div>
                  </div>

                  <button type="submit" className="place-order-btn">
                    Place Order • ₹{grandTotal}
                  </button>
                </form>
              </>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}

export default MenuPage;
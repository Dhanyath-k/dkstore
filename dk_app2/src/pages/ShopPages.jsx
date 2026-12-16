import { useState } from "react";

import API_BASE_URL from "../config/api";

export function HomePage({
  setPage,
  searchQuery,
  setSearchQuery,
  activeCategory,
  setActiveCategory,
  products,
  openProduct,
  allRatings,
  recentlyViewed
}) {
  const filteredProducts = products.filter((item) => {
    const matchesSearch = item.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());

    const matchesCategory =
      activeCategory === "All" || item.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  const userName = localStorage.getItem("userName");
  const isLoggedIn = Boolean(localStorage.getItem("userId"));

  return (
    <div className="premium-home">
      <header className="premium-topbar">
        <div
          className="home-logo-box"
          onClick={() => {
            setActiveCategory("All");
            setSearchQuery("");
          }}
        >
          <img src="/land.jpeg" alt="AAKAR" />
          <div>
            <h3>AAKAR</h3>
            <p>DIVINE FORMS • DK STORE</p>
          </div>
        </div>

        <nav className="desktop-top-links" aria-label="Primary">
          <button type="button" onClick={() => setPage("home")} className="top-link-active">
            Gallery
          </button>
          <button type="button" onClick={() => setPage("customorder")}>
            Custom Idol
          </button>
          <button type="button" onClick={() => setPage("orders")}>
            Orders
          </button>
          <button type="button" onClick={() => setPage("cart")}>
            Cart
          </button>
          <button type="button" onClick={() => setPage("about")}>
            About
          </button>
        </nav>

        <div className="top-icons">
          <button
            className="user-pill-btn"
            onClick={() => {
              if (isLoggedIn) {
                setPage("profile");
              } else {
                setPage("login");
              }
            }}
          >
            <span className="user-pill-avatar">
              {isLoggedIn ? (userName?.charAt(0).toUpperCase() || "U") : "👤"}
            </span>
            <span>
              {isLoggedIn ? userName?.split(" ")[0] || "Profile" : "Login"}
            </span>
          </button>
        </div>
      </header>

      <div className="home-shell">
        <section className="home-intro-row">
          <div>
            <span className="home-eyebrow">Sacred Sculpture Collection</span>
            <h2 className="premium-welcome">
              Namaste, {userName || "Guest"} 🙏
            </h2>
            <p className="home-subtitle">
              Timeless handcrafted idols carved in marble, granite, and traditional stone.
            </p>
          </div>
        </section>

        <section className="premium-hero-row">
          <div className="premium-search">
            <span className="search-icon" aria-hidden="true">🔍</span>
            <input
              type="text"
              placeholder="Search deities, statues, sculptures..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button
                type="button"
                className="search-clear-btn"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
          </div>

          <div className="premium-custom-banner">
            <div className="custom-banner-copy">
              <span className="banner-kicker">Bespoke Atelier</span>
              <h3>Craft Your Devotion.</h3>
              <h4>Want a Custom Idol?</h4>
              <p>Let us create your unique divine form in your preferred stone &amp; size.</p>
            </div>

            <button onClick={() => setPage("customorder")}>
              Order Custom →
            </button>
          </div>
        </section>

        <section className="category-section">
          <div className="section-header-inline">
            <h3 className="section-heading">Browse by Deity</h3>
            <span className="section-count">{filteredProducts.length} Creations</span>
          </div>

          <div className="premium-categories">
            {["All", "Ganesh", "Shiva", "Durga", "Krishna"].map((cat) => (
              <button
                key={cat}
                className={activeCategory === cat ? "premium-cat-active" : ""}
                onClick={() => setActiveCategory(cat)}
              >
                {cat === "All" ? "✦ All Forms" : cat}
              </button>
            ))}
          </div>
        </section>

        {products.length === 0 ? (
          <div className="store-empty-state">
            <div className="empty-state-icon">🛕</div>
            <h3>Curating Our Sacred Collection</h3>
            <p>Connecting to gallery inventory. Statues will appear here momentarily.</p>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="store-empty-state">
            <div className="empty-state-icon">🔍</div>
            <h3>No Matching Statues Found</h3>
            <p>
              Try another search keyword or switch back to all deity categories.
            </p>
            <button
              className="empty-reset-btn"
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("All");
              }}
            >
              Show All Statues
            </button>
          </div>
        ) : (
          <div className="premium-products">
            {filteredProducts.map((item) => (
              <div
                className="premium-product-card"
                key={item._id || item.name}
                onClick={() => openProduct(item)}
              >
                <div className="premium-card-media">
                  <div className="premium-rating">
                    <span>★</span> {allRatings[item.name]?.avg || "0.0"}
                  </div>

                  <span
                    className={
                      "card-stock-pill " +
                      (item.stock <= 0
                        ? "stock-out"
                        : item.stock <= 3
                        ? "stock-low"
                        : "stock-ok")
                    }
                  >
                    {item.stock <= 0
                      ? "Out of Stock"
                      : item.stock <= 3
                      ? `Only ${item.stock} left`
                      : "In Stock"}
                  </span>

                  <img src={item.img} alt={item.name} />
                </div>

                <div className="premium-product-info">
                  <span className="product-cat-tag">{item.category || "Sacred Idol"}</span>
                  <h4>{item.name} Statue</h4>
                  <p className="premium-material">{item.material || "Handcrafted Stone"}</p>
                  <div className="premium-card-bottom">
                    <p className="premium-price">₹{Number(item.price || 0).toLocaleString("en-IN")}</p>
                    <span className="card-view-cta">View →</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {recentlyViewed.length > 0 && (
          <section className="premium-recent">
            <div className="section-header-inline">
              <h3>🕐 Recently Viewed</h3>
            </div>

            <div className="premium-recent-list">
              {recentlyViewed.map((item) => (
                <div
                  key={item.name}
                  className="premium-recent-card"
                  onClick={() => openProduct(item)}
                >
                  <img src={item.img} alt={item.name} />
                  <div className="recent-card-meta">
                    <p>{item.name} Statue</p>
                    <span>₹{Number(item.price || 0).toLocaleString("en-IN")}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        <footer className="store-footer">
          <div className="store-footer-brand">
            <strong>AAKAR • DK Statue Store</strong>
            <p>Handcrafted sacred idols from Mysore, Karnataka, India.</p>
          </div>
          <div className="store-footer-links">
            <button type="button" onClick={() => setPage("customorder")}>
              Custom Commission
            </button>
            <button type="button" onClick={() => setPage("about")}>
              About Us
            </button>
            <button type="button" onClick={() => setPage("orders")}>
              My Orders
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}

export function ProductPage({
  selectedProduct,
  publicReviews,
  price,
  quantity,
  productStats,
  size,
  updatePrice,
  setPage,
  setToast,
  setCart,
  setIsCartCheckout,
  showAllReviews,
  setShowAllReviews
}) {
  const [activeThumb, setActiveThumb] = useState(0);

  // If no product is selected, return a fallback to avoid crashes
  if (!selectedProduct) {
    return (
      <div className="details-page empty-fallback">
        <div className="store-empty-state">
          <div className="empty-state-icon">🛕</div>
          <h3>No Statue Selected</h3>
          <button className="empty-reset-btn" onClick={() => setPage("home")}>
            Back Home
          </button>
        </div>
      </div>
    );
  }

  const avgRating = publicReviews.length
    ? (
        publicReviews.reduce((sum, r) => sum + r.userRating, 0) /
        publicReviews.length
      ).toFixed(1)
    : "0.0";

  const activeUnitPrice = price || selectedProduct.price;
  const thumbLabels = ["Front View", "Studio Detail", "Craft Close-Up"];

  return (
    <div className="details-page">
      <div className="details-topbar">
        <button className="back-btn" onClick={() => setPage("home")}>
          ← Back to Gallery
        </button>

        <button
          className="share-icon-btn"
          onClick={() => {
            if (navigator.share) {
              navigator.share({
                title: `${selectedProduct.name} Statue`,
                text: `Check out this beautiful ${selectedProduct.name} Statue at DK Store! Starting from ₹${selectedProduct.price}`,
                url: window.location.href
              });
            } else {
              setToast("Sharing not supported on this browser");
            }
          }}
        >
          📤 Share
        </button>
      </div>

      <div className="details-layout">
        {/* IMAGE SECTION */}
        <div className="details-image-section">
          <div className="details-main-frame">
            <div className="details-rating-badge">
              {avgRating} ★
            </div>

            <img
              src={selectedProduct.img}
              alt={selectedProduct.name}
              className={`main-product-img thumb-mode-${activeThumb}`}
            />
          </div>

          <div className="thumb-images">
            {thumbLabels.map((label, idx) => (
              <button
                type="button"
                key={label}
                className={activeThumb === idx ? "thumb-btn active" : "thumb-btn"}
                onClick={() => setActiveThumb(idx)}
              >
                <img
                  src={selectedProduct.img}
                  alt={`${selectedProduct.name} ${label}`}
                  className={`thumb-preview-${idx}`}
                />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* DETAILS CONTENT */}
        <div className="details-content">
          <div className="details-breadcrumb">
            <span>{selectedProduct.category || "Sacred Idol"}</span>
            <span>•</span>
            <span>{selectedProduct.material || "Handcrafted"}</span>
            {selectedProduct.quality && (
              <>
                <span>•</span>
                <span>{selectedProduct.quality}</span>
              </>
            )}
          </div>

          <h2 className="details-title">{selectedProduct.name} Statue</h2>

          <div className="details-rating-summary">
            <div className="details-stars-row">
              {[1, 2, 3, 4, 5].map((s) => (
                <span
                  key={s}
                  className={
                    publicReviews.length &&
                    publicReviews.reduce((sum, r) => sum + r.userRating, 0) /
                      publicReviews.length >=
                      s
                      ? "star-filled"
                      : "star"
                  }
                >
                  ★
                </span>
              ))}
            </div>
            <span className="details-review-summary-text">
              {avgRating} ({publicReviews.length} reviews)
            </span>
          </div>

          <div className="details-price-card">
            <div className="price-box">
              <span className="new-price">
                ₹{(activeUnitPrice * quantity).toLocaleString("en-IN")}
              </span>
              <span className="old-price">
                ₹{(activeUnitPrice + 2500).toLocaleString("en-IN")}
              </span>
              <span className="discount">28% OFF</span>
            </div>

            <p className="tax-line">Inclusive of all taxes • Secure devotional packaging</p>
          </div>

          <div className="product-stats-bar">
            <span>🛒</span>
            <span>
              <strong>{productStats.orders || 0}</strong> devotees have ordered this sculpture
            </span>
          </div>

          <div className="section-title">
            Select Size
            <span className="section-title-hint">
              {size ? `Selected: ${size}` : "Choose a size to continue"}
            </span>
          </div>

          <div className="size-buttons">
            {[
              { label: "Small", delta: 0, note: "Standard" },
              { label: "Medium", delta: 2000, note: "+₹2,000" },
              { label: "Large", delta: 4000, note: "+₹4,000" }
            ].map((item) => (
              <button
                key={item.label}
                className={size === item.label ? "size-active" : ""}
                onClick={() => updatePrice(item.label)}
              >
                <span className="size-name">{item.label}</span>
                <span className="size-price">
                  ₹{Number((selectedProduct.price || 0) + item.delta).toLocaleString("en-IN")}
                </span>
                <span className="size-note">{item.note}</span>
              </button>
            ))}
          </div>

          <div className="buy-bar-inline">
            <div className="buy-bar-text">
              <p className="buy-bar-title">🔥 Best time to buy!</p>
              <p className="buy-bar-sub">
                {selectedProduct.stock <= 0
                  ? "Currently out of stock"
                  : selectedProduct.stock <= 3
                  ? `Hurry — only ${selectedProduct.stock} left in stock`
                  : "Limited devotional offer available now"}
              </p>
            </div>

            <div className="cart-buy-row">
              <button
                className="add-cart-btn"
                disabled={!size || selectedProduct.stock <= 0}
                onClick={() => {
                  if (!localStorage.getItem("userId")) {
                    setToast("Please login to add to cart!");
                    setTimeout(() => setPage("login"), 800);
                    return;
                  }
                  if (!size) {
                    setToast("Please select size");
                    return;
                  }

                  const newItem = {
                    id: selectedProduct.name + size,
                    name: selectedProduct.name,
                    img: selectedProduct.img,
                    price: price || selectedProduct.price,
                    size,
                    quantity
                  };

                  setCart((prev) => {
                    const existing = prev.find((item) => item.id === newItem.id);
                    if (existing) {
                      return prev.map((item) =>
                        item.id === newItem.id
                          ? { ...item, quantity: item.quantity + quantity }
                          : item
                      );
                    } else {
                      return [...prev, newItem];
                    }
                  });
                  setToast("Added to cart ✅");
                }}
              >
                {selectedProduct.stock <= 0 ? "Out of Stock" : "Add to Cart"}
              </button>

              <button
                className="buy-now-btn"
                disabled={selectedProduct.stock <= 0}
                onClick={() => {
                  if (!localStorage.getItem("userId")) {
                    setToast("Please login to buy!");
                    setTimeout(() => setPage("login"), 1000);
                    return;
                  }
                  if (!size) {
                    setToast("Please select size");
                    return;
                  }
                  setIsCartCheckout(false);
                  setPage("ordersummary");
                }}
              >
                {selectedProduct.stock <= 0 ? "Unavailable" : "Buy Now"}
              </button>
            </div>
          </div>

          <div className="section-title">Craftsmanship Highlights</div>
          <div className="highlight-box">
            <div className="highlight-item">
              <span>✦</span>
              <p>Premium {selectedProduct.material || "Sacred Stone"}</p>
            </div>
            <div className="highlight-item">
              <span>✦</span>
              <p>Handcrafted Artisan Finish</p>
            </div>
            <div className="highlight-item">
              <span>✦</span>
              <p>Durable Long Life</p>
            </div>
            <div className="highlight-item">
              <span>✦</span>
              <p>Ideal for Home &amp; Temple</p>
            </div>
          </div>

          <div className="section-title">Customer Reviews</div>
          <p className="review-member-line">
            <strong>{publicReviews.length}</strong> members gave ratings &amp; reviews
          </p>

          <div className="review-box">
            {publicReviews.length === 0 ? (
              <p className="no-review-text">No reviews yet. Be the first to review this idol!</p>
            ) : (
              <>
                {(showAllReviews ? publicReviews : publicReviews.slice(0, 2)).map(
                  (r, i) => (
                    <div key={i} className="review-card-modern">
                      <div className="review-card-top">
                        <div className="review-avatar">
                          {(r.userName || "U").charAt(0).toUpperCase()}
                        </div>
                        <div className="review-user-info">
                          <p className="review-user-name">
                            {r.userName || "Customer"}
                          </p>
                          <p className="review-date">
                            {r.createdAt
                              ? new Date(r.createdAt).toDateString()
                              : "Recently"}
                          </p>
                        </div>
                        <div
                          className="review-rating-badge"
                          style={{
                            background:
                              r.userRating >= 4
                                ? "#1f6e43"
                                : r.userRating === 3
                                ? "#c27803"
                                : "#b91c1c"
                          }}
                        >
                          {r.userRating}.0 ★
                        </div>
                      </div>
                      <p className="review-label-modern">
                        {r.userRating === 5
                          ? "Highly Recommended"
                          : r.userRating === 4
                          ? "Awesome"
                          : r.userRating === 3
                          ? "Value for Money"
                          : r.userRating === 2
                          ? "Average"
                          : "Poor"}
                      </p>
                      <p className="review-text-modern">
                        {r.review || "No comment"}
                      </p>
                      <span className="review-verified-modern">
                        ✔ Verified Purchase
                      </span>
                    </div>
                  )
                )}

                {publicReviews.length > 2 && (
                  <button
                    className="show-more-btn"
                    onClick={() => setShowAllReviews(!showAllReviews)}
                  >
                    {showAllReviews
                      ? "Show Less ▲"
                      : `Show ${publicReviews.length - 2} More Reviews ▼`}
                  </button>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function CartPage({
  cart,
  setCart,
  setToast,
  setPage,
  setIsCartCheckout
}) {
  const totalAmount = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-page">
      <div className="page-shell">
        <div className="cart-header-row">
          <div>
            <span className="home-eyebrow">Sacred Selection</span>
            <h2 className="cart-title">🛒 Your Cart ({cart.length})</h2>
          </div>

          {cart.length > 0 && (
            <button
              className="clear-cart-btn"
              onClick={() => {
                setCart([]);
                localStorage.removeItem("cart");
                setToast("Cart cleared");
              }}
            >
              Clear Cart
            </button>
          )}
        </div>

        {cart.length === 0 ? (
          <div className="store-empty-state">
            <div className="empty-state-icon">🛒</div>
            <h3>Your Cart is Empty</h3>
            <p>Explore our handcrafted marble and stone deities to begin your order.</p>
            <button className="empty-reset-btn" onClick={() => setPage("home")}>
              Shop Now
            </button>
          </div>
        ) : (
          <div className="cart-layout">
            <div className="cart-items-col">
              {cart.map((item, index) => (
                <div key={item.id} className="cart-item">
                  <img src={item.img} alt={item.name} />

                  <div className="cart-details">
                    <div className="cart-item-head">
                      <h4>{item.name} Statue</h4>
                      <button
                        className="remove-btn"
                        onClick={() => {
                          setCart(cart.filter((_, i) => i !== index));
                        }}
                        aria-label="Remove item"
                      >
                        ✕
                      </button>
                    </div>

                    <div className="cart-meta-row">
                      <span className="cart-size-pill">Size: {item.size}</span>
                      <span className="cart-unit-price">
                        ₹{Number(item.price || 0).toLocaleString("en-IN")} each
                      </span>
                    </div>

                    <div className="cart-bottom-row">
                      <div className="qty-box">
                        <button
                          onClick={() => {
                            setCart((prev) =>
                              prev.map((entry, i) =>
                                i === index
                                  ? {
                                      ...entry,
                                      quantity: Math.max(1, entry.quantity - 1)
                                    }
                                  : entry
                              )
                            );
                          }}
                        >
                          -
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          onClick={() => {
                            setCart((prev) =>
                              prev.map((entry, i) =>
                                i === index
                                  ? { ...entry, quantity: entry.quantity + 1 }
                                  : entry
                              )
                            );
                          }}
                        >
                          +
                        </button>
                      </div>

                      <strong className="cart-line-total">
                        ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                      </strong>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <h3>Order Summary</h3>

              <div className="cart-summary-row">
                <span>Items ({cart.reduce((s, i) => s + i.quantity, 0)})</span>
                <span>₹{totalAmount.toLocaleString("en-IN")}</span>
              </div>

              <div className="cart-summary-row">
                <span>Sacred Packaging</span>
                <span className="free-tag">Complimentary</span>
              </div>

              <hr />

              <div className="cart-summary-total">
                <span>Total</span>
                <strong>₹{totalAmount.toLocaleString("en-IN")}</strong>
              </div>

              <button
                className="checkout-btn"
                onClick={() => {
                  if (cart.length === 0) {
                    setToast("Cart is empty");
                    return;
                  }

                  if (!localStorage.getItem("userId")) {
                    setToast("Please login to checkout!");
                    setTimeout(() => setPage("login"), 1000);
                    return;
                  }

                  setIsCartCheckout(true);
                  setPage("ordersummary");
                }}
              >
                Proceed to Checkout →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function CustomOrderPage({
  customIdol,
  setCustomIdol,
  customSize,
  setCustomSize,
  customMaterial,
  setCustomMaterial,
  customBudget,
  setCustomBudget,
  customDescription,
  setCustomDescription,
  customMobile,
  setCustomMobile,
  setToast,
  setPage
}) {
  return (
    <div className="custom-page">
      <div className="page-shell custom-shell">
        <div className="custom-page-header">
          <button className="custom-back-btn" onClick={() => setPage("home")}>
            ← Back
          </button>
          <div>
            <span className="home-eyebrow">Bespoke Commission</span>
            <h2 className="custom-title">🎨 Custom Idol Order</h2>
          </div>
        </div>

        <p className="custom-subtitle">
          Tell us your vision and our master sculptors in Mysore will craft your divine idol.
        </p>

        <div className="custom-grid">
          <div className="custom-form-col">
            <div className="custom-section">
              <p className="custom-label">1. Which Idol?</p>
              <div className="custom-chips">
                {["Ganesh", "Shiva", "Krishna", "Durga", "Lakshmi", "Saraswati", "Other"].map((idol) => (
                  <button
                    key={idol}
                    className={customIdol === idol ? "chip active" : "chip"}
                    onClick={() => setCustomIdol(idol)}
                  >
                    {idol}
                  </button>
                ))}
              </div>
            </div>

            <div className="custom-section">
              <p className="custom-label">2. Preferred Size</p>
              <div className="custom-chips">
                {["Small (1ft)", "Medium (2ft)", "Large (3ft)", "Extra Large (4ft+)"].map((s) => (
                  <button
                    key={s}
                    className={customSize === s ? "chip active" : "chip"}
                    onClick={() => setCustomSize(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="custom-section">
              <p className="custom-label">3. Stone / Material</p>
              <div className="custom-chips">
                {["Marble", "Granite", "Black Stone", "White Stone", "Other"].map((m) => (
                  <button
                    key={m}
                    className={customMaterial === m ? "chip active" : "chip"}
                    onClick={() => setCustomMaterial(m)}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            <div className="custom-section">
              <p className="custom-label">4. Budget Range</p>
              <div className="custom-chips">
                {["₹5k-10k", "₹10k-25k", "₹25k-50k", "₹50k+"].map((b) => (
                  <button
                    key={b}
                    className={customBudget === b ? "chip active" : "chip"}
                    onClick={() => setCustomBudget(b)}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>

            <div className="custom-section">
              <p className="custom-label">5. Design Description</p>
              <textarea
                className="custom-textarea"
                placeholder="Describe pose, posture, mudras, ornaments, or special temple requirements..."
                value={customDescription}
                onChange={(e) => setCustomDescription(e.target.value)}
              />
            </div>

            <div className="custom-section">
              <p className="custom-label">6. Your Mobile Number</p>
              <input
                type="number"
                className="custom-input"
                placeholder="Enter 10-digit mobile number"
                value={customMobile}
                onChange={(e) => setCustomMobile(e.target.value.slice(0, 10))}
              />
            </div>

            <button
              className="custom-submit-btn"
              onClick={async () => {
                if (
                  !customIdol ||
                  !customSize ||
                  !customMaterial ||
                  !customBudget ||
                  !customDescription ||
                  !customMobile
                ) {
                  alert("Please fill all details!");
                  return;
                }

                try {
                  const res = await fetch(`${API_BASE_URL}/custom-order`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                      userId: localStorage.getItem("userId"),
                      idol: customIdol,
                      size: customSize,
                      material: customMaterial,
                      budget: customBudget,
                      description: customDescription,
                      mobile: customMobile
                    })
                  });

                  const data = await res.json();

                  if (data.status === "success") {
                    setToast("Request submitted! We will contact you soon 🙏");

                    setCustomIdol("");
                    setCustomSize("");
                    setCustomMaterial("");
                    setCustomBudget("");
                    setCustomDescription("");
                    setCustomMobile("");

                    setPage("home");
                  } else {
                    setToast("Failed to submit. Try again!");
                  }
                } catch (err) {
                  setToast("Server error!");
                }
              }}
            >
              📩 Submit Request
            </button>
          </div>

          <aside className="shop-details-box">
            <span className="home-eyebrow">Sculpture Atelier</span>
            <p className="shop-details-title">📍 Visit Our Shop</p>
            <p className="shop-info">🏪 DK Statue Store</p>
            <p className="shop-info">📍 Mysore, Karnataka, India</p>
            <p className="shop-info">📞 +91 70190XXXXX</p>

            <a
              className="whatsapp-btn"
              href="https://wa.me/9170190XXXXX"
              target="_blank"
              rel="noreferrer"
            >
              💬 Chat on WhatsApp
            </a>
          </aside>
        </div>
      </div>
    </div>
  );
}

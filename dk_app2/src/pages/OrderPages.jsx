import API_BASE_URL from "../config/api";

export function OrdersPage({
  orders,
  searchQuery,
  setSearchQuery,
  products,
  openProduct,
  setPage,
  selectedOrder,
  setSelectedOrder,
  setUserRating,
  setReviewText,
  setToast
}) {
  const getStatusClass = (status) => {
    if (status === "Delivered") return "status-delivered";
    if (status === "Shipped") return "status-shipped";
    if (status === "Processing") return "status-processing";
    return "status-placed";
  };

  const filteredOrders = orders.filter((order) =>
    order.product.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="orders-page">
      <div className="page-shell">
        <div className="orders-header-row">
          <div>
            <span className="home-eyebrow">Purchase History</span>
            <h2 className="orders-title">📦 My Orders</h2>
          </div>
          <span className="section-count">{orders.length} Orders</span>
        </div>

        <div className="orders-search">
          <span aria-hidden="true">🔍</span>
          <input
            type="text"
            placeholder="Search your orders here..."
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

        {orders.length === 0 ? (
          <div className="store-empty-state">
            <div className="empty-state-icon">📦</div>
            <h3>No Orders Yet</h3>
            <p>Your handcrafted statue orders and delivery updates will appear here.</p>
            <button className="empty-reset-btn" onClick={() => setPage("home")}>
              Shop Now
            </button>
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="store-empty-state">
            <div className="empty-state-icon">🔍</div>
            <h3>No Matching Orders</h3>
            <p>Try searching with a different statue name.</p>
          </div>
        ) : (
          <div className="orders-list">
            {filteredOrders.map((order, index) => (
              <div key={order._id || index} className="order-card">
                <div
                  className="order-img"
                  onClick={() => {
                    const matched = products.find((p) =>
                      order.product.toLowerCase().includes(p.name.toLowerCase())
                    );
                    if (matched) openProduct(matched);
                  }}
                >
                  <img
                    src={
                      products.find((p) =>
                        order.product.toLowerCase().includes(p.name.toLowerCase())
                      )?.img || "ganesha.jpg"
                    }
                    alt={order.product}
                  />
                </div>

                <div className="order-details">
                  <div className="order-top-meta">
                    <span className={`status-badge ${getStatusClass(order.status)}`}>
                      {order.status || "Order Placed"}
                    </span>
                    <span className="order-date-text">
                      {order.createdAt
                        ? new Date(order.createdAt).toDateString()
                        : "Recently"}
                    </span>
                  </div>

                  <p className="order-name">{order.product}</p>
                  <p className="order-meta">
                    Size: {order.size} • ₹{Number(order.price || 0).toLocaleString("en-IN")}
                  </p>
                  {order.note ? <p className="order-note">📝 {order.note}</p> : null}

                  <div className="order-rating">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <span
                        key={star}
                        className={order.userRating >= star ? "star-filled" : "star"}
                        onClick={() => {
                          if (order.userRating && Number(order.userRating) > 0) {
                            setToast("You already rated this order");
                            return;
                          }

                          setSelectedOrder(order);
                          setUserRating(star);
                          setReviewText("");
                          setPage("review");
                        }}
                      >
                        ★
                      </span>
                    ))}

                    <span className="rate-text">
                      {order.userRating && Number(order.userRating) > 0
                        ? "Thanks!"
                        : "Rate"}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  className="order-arrow"
                  onClick={() => setSelectedOrder(order)}
                  aria-label="View order details"
                >
                  ›
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {selectedOrder && (
        <div
          className="order-popup-overlay"
          onClick={() => setSelectedOrder(null)}
        >
          <div className="order-popup" onClick={(e) => e.stopPropagation()}>
            <div className="popup-handle" />
            <h3>📋 Order Details</h3>

            <div className="popup-row">
              <span>🛕 Product</span>
              <strong>{selectedOrder.product}</strong>
            </div>

            <div className="popup-row">
              <span>📏 Size</span>
              <span>{selectedOrder.size}</span>
            </div>

            <div className="popup-row">
              <span>💰 Price</span>
              <strong>₹{Number(selectedOrder.price || 0).toLocaleString("en-IN")}</strong>
            </div>

            <div className="popup-row">
              <span>📅 Ordered</span>
              <span>
                {selectedOrder.createdAt
                  ? new Date(selectedOrder.createdAt).toDateString()
                  : "Recently"}
              </span>
            </div>

            <div className="popup-row">
              <span>📦 Status</span>
              <span className={`status-badge ${getStatusClass(selectedOrder.status)}`}>
                {selectedOrder.status || "Order Placed"}
              </span>
            </div>

            {selectedOrder.note && (
              <div className="popup-row">
                <span>📝 Note</span>
                <span>{selectedOrder.note}</span>
              </div>
            )}

            <button
              className="popup-close"
              onClick={() => setSelectedOrder(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export function ReviewPage({
  selectedOrder,
  products,
  userRating,
  setUserRating,
  reviewText,
  setReviewText,
  setToast,
  setShowThanks,
  fetchOrders,
  fetchAllRatings,
  setPage
}) {
  return (
    <div className="container">
      <div className="card review-page">
        <span className="home-eyebrow">Share Your Experience</span>
        <h2>⭐ Rate Product</h2>

        <img
          src={
            products.find((p) =>
              selectedOrder.product.toLowerCase().includes(p.name.toLowerCase())
            )?.img || "ganesha.jpg"
          }
          alt={selectedOrder.product}
          className="review-img"
        />

        <h3>{selectedOrder.product}</h3>

        <div className="review-stars">
          {[1, 2, 3, 4, 5].map((star) => (
            <span
              key={star}
              className={userRating >= star ? "star-filled" : "star"}
              onClick={() => setUserRating(star)}
            >
              ★
            </span>
          ))}
        </div>

        <textarea
          placeholder="Write your feedback on craftsmanship, finish, and packaging..."
          value={reviewText}
          onChange={(e) => setReviewText(e.target.value)}
        />

        <button
          className="primary-cta-btn"
          onClick={async () => {
            if (userRating === 0) {
              setToast("Please select rating");
              return;
            }

            try {
              const res = await fetch(`${API_BASE_URL}/submit-review`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  orderId: selectedOrder._id,
                  userId: localStorage.getItem("userId"),
                  rating: userRating,
                  review: reviewText
                })
              });

              const data = await res.json();

              if (data.status === "success") {
                setShowThanks(true);
                fetchOrders();
                fetchAllRatings();

                setTimeout(() => {
                  setShowThanks(false);
                  setPage("orders");
                }, 1500);
              } else {
                setToast("Review failed");
              }
            } catch (err) {
              setToast("Server error");
            }
          }}
        >
          Submit Review
        </button>

        <button
          className="secondary-cta-btn"
          onClick={() => setPage("orders")}
        >
          Back to Orders
        </button>
      </div>
    </div>
  );
}

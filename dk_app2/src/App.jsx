
import {
  AdminLoginPage,
  AdminDashboardPage
} from "./pages/AdminPages";
import {
  HomePage,
  ProductPage,
  CartPage,
  CustomOrderPage
} from "./pages/ShopPages";
import { OrdersPage, ReviewPage } from "./pages/OrderPages";
import { ProfilePage, AboutPage } from "./pages/ProfilePages";
import { LandingPage, RegisterPage, LoginPage } from "./pages/AuthPages";
import { Toast, SuccessPopup } from "./components/UIHelpers";
import BottomNav from "./components/BottomNav";
import "./App.css";
import { useState, useEffect } from "react";



function App() {
  const [page, setPage] = useState("landing");
  const [selectedProduct, setSelectedProduct] = useState(null);

  // REGISTER
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [address, setAddress] = useState("");
  const [password, setPassword] = useState("");

  // LOGIN
  const [loginMobile, setLoginMobile] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  // PRODUCT
  const [size, setSize] = useState("");
  const [price, setPrice] = useState("");

  // PROFILE EDIT
  const [editMode, setEditMode] = useState(false);
  const [newName, setNewName] = useState("");
  const [newProfilePassword, setNewProfilePassword] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");  
  const [orders, setOrders] = useState([]);
  const [theme, setTheme] = useState("light");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [userRating, setUserRating] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [toast, setToast] = useState("");
  const [showThanks, setShowThanks] = useState(false);
  const [publicReviews, setPublicReviews] = useState([]);
  const [allRatings, setAllRatings] = useState({});
  const [productStats, setProductStats] = useState({ orders: 0 });
  const [recentlyViewed, setRecentlyViewed] = useState([]);
  const [customIdol, setCustomIdol] = useState("");
  const [customSize, setCustomSize] = useState("");
  const [customMaterial, setCustomMaterial] = useState("");
  const [customBudget, setCustomBudget] = useState("");
  const [customDescription, setCustomDescription] = useState("");
  const [customMobile, setCustomMobile] = useState("");
  const [cart, setCart] = useState([]);
  const [isCartCheckout, setIsCartCheckout] = useState(false);
  const [showAllReviews, setShowAllReviews] = useState(false);
  const [adminPassword, setAdminPassword] = useState("");
const [isAdmin, setIsAdmin] = useState(false);
const [adminTab, setAdminTab] = useState("dashboard");
const [allOrders, setAllOrders] = useState([]);
const [allCustomOrders, setAllCustomOrders] = useState([]);
const [allUsers, setAllUsers] = useState([]);
const [productName, setProductName] = useState("");
const [productCategory, setProductCategory] = useState("");
const [productPrice, setProductPrice] = useState("");
const [productImg, setProductImg] = useState(null);
const [productMaterial, setProductMaterial] = useState("");
const [productQuality, setProductQuality] = useState("");
const [productStock, setProductStock] = useState("");
const [products, setProducts] = useState([]);
  const [placingOrder, setPlacingOrder] = useState(false);
    const [adminOrderSearch, setAdminOrderSearch] = useState("");
    const [adminStatusFilter, setAdminStatusFilter] = useState("All");
    const [editingProductId, setEditingProductId] = useState(null);
    const [adminProductSearch, setAdminProductSearch] = useState("");
    const [selectedAdminOrder, setSelectedAdminOrder] = useState(null);
    
  useEffect(() => {
  if (page === "orders") {
    fetchOrders();
  }
}, [page]);

useEffect(() => {
  const admin = localStorage.getItem("isAdmin");

  if (admin === "true") {
    setIsAdmin(true);
  }
}, []);

useEffect(() => {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme) setTheme(savedTheme);

  fetchProducts();
}, []);

useEffect(() => {
  if (products.length > 0) {
    fetchAllRatings();
  }
}, [products.length]);

useEffect(() => {
  if (toast) {
    const t = setTimeout(() => setToast(""), 1500);
    return () => clearTimeout(t);
  }
}, [toast]);


// LOAD CART
useEffect(() => {
  const savedCart = localStorage.getItem("cart");
  if (savedCart) {
    setCart(JSON.parse(savedCart));
  }
}, []);

// SAVE CART
useEffect(() => {
  localStorage.setItem("cart", JSON.stringify(cart));
}, [cart]);



  const handleRegister = async () => {
    if (!name || !mobile || !address || !password) {
      alert("Please fill all details!");
      return;
    }
    if (mobile.length !== 10) {
      alert("Enter valid 10-digit mobile number!");
      return;
    }
    try {
      const res = await fetch("http://localhost:5000/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, mobile, address, password })
      });
      const result = await res.text();
      if (result.toLowerCase().includes("success")) {
        alert("Registration successful!");
        setPage("login");
      } else {
alert(result);
      }
    } catch (err) {
alert("Server error. Make sure backend is running!");
    }
  };

  const handleLogin = async () => {
    if (!loginMobile || !loginPassword) {
alert("Please fill all fields!");
      return;
    }
    try {
      const res = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mobile: loginMobile, password: loginPassword })
      });
      const result = await res.json();
      if (result.status === "success") {
alert("Login successful!");
  localStorage.setItem("userId", result.id);
  localStorage.setItem("userName", result.name);
  localStorage.setItem("userAddress", result.address);
  localStorage.setItem("userMobile", result.mobile);
  setPage("home");
    }
      else {
alert("Invalid mobile or password!");
      }
    } catch (err) {
alert("Server error  !");
    }
  };

  const fetchOrders = async () => {
  try {
    const res = await fetch(
      `http://localhost:5000/get-orders/${localStorage.getItem("userId")}`
    );

    const data = await res.json();

    if (data.status === "success") {
      setOrders(data.orders);
    }
  } catch (err) {}
};


const fetchAllRatings = async () => {
  const temp = {};
  for (let item of products) {
    try {
      const res = await fetch(
        `http://localhost:5000/reviews/${encodeURIComponent(item.name + " Statue")}`
      );
      const data = await res.json();
      if (data.status === "success") {
        temp[item.name] = {
          avg: data.avgRating,
          total: data.totalRatings
        };
      }
    } catch (err) {}
  }
  setAllRatings(temp);
};


const fetchProducts = async () => {
  try {
    const res = await fetch("http://localhost:5000/products");
    const data = await res.json();

    if (data.status === "success") {
      setProducts(data.products);
    }
  } catch (err) {}
};


const fetchAllOrders = async () => {
  try {
    const res = await fetch("http://localhost:5000/admin/all-orders");
    const data = await res.json();
    if (data.status === "success") setAllOrders(data.orders);
  } catch (err) {}
};

const fetchAllCustomOrders = async () => {
  try {
    const res = await fetch("http://localhost:5000/admin/custom-orders");
    const data = await res.json();
    if (data.status === "success") setAllCustomOrders(data.orders);
  } catch (err) {}
};

const fetchAllUsers = async () => {
  try {
    const res = await fetch("http://localhost:5000/admin/users");
    const data = await res.json();
    if (data.status === "success") setAllUsers(data.users);
  } catch (err) {}
};

  const handleUpdateProfile = async () => {
    if (!newName && !newProfilePassword) {
   alert("Enter at least a new name or new password");
      return;
    }
    try {
      const res = await fetch("http://localhost:5000/update-profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: localStorage.getItem("userId"),
          newName,
          newPassword: newProfilePassword
        })
      });
      const result = await res.json();
      if (result.status === "success") {
        if (newName) localStorage.setItem("userName", result.name);
     alert("Profile updated!");
        setEditMode(false);
        setNewName("");
        setNewProfilePassword("");
      } else {
       setToast("Update failed");
      }
    } catch (err) {
   alert("Server error");
    }
  };

const openProduct = async (product) => {
  setSelectedProduct(product);
  setPage("details");
  setPrice("");
  setSize("");
  setQuantity(1);

  // Save to recently viewed
setRecentlyViewed(prev => {
  const filtered = prev.filter(p => p.name !== product.name);
  return [product, ...filtered].slice(0, 3);
});

  try {
  const statsRes = await fetch(
    `http://localhost:5000/product-stats/${encodeURIComponent(product.name + " Statue")}`
  );
  const statsData = await statsRes.json();
  if (statsData.status === "success") {
    setProductStats({ orders: statsData.orders });
  }
} catch (err) {
  setProductStats({ orders: 0 });
}

  try {
    const res = await fetch(
  `http://localhost:5000/reviews/${encodeURIComponent(product.name + " Statue")}`
);

    const data = await res.json();

    if (data.status === "success") {
      setPublicReviews(data.reviews);
    } else {
      setPublicReviews([]);
    }

  } catch (err) {
    setPublicReviews([]);
  }
};


 

  const updatePrice = (selectedSize) => {
    if (!selectedProduct) return;
    setSize(selectedSize);
    let base = selectedProduct.price;
    if (selectedSize === "Small") setPrice(base);
    else if (selectedSize === "Medium") setPrice(base + 2000);
    else if (selectedSize === "Large") setPrice(base + 4000);
    else setPrice("");
  };

  return (
   
  <div className={theme === "dark" ? "app dark" : "app"}>

  {toast && (
    <div className="toast-overlay">
      <div className="toast-card">
        <p>{toast}</p>
        <button onClick={() => setToast("")}>OK</button>
      </div>
    </div>
  )}
      {showThanks && (
  <div className="thanks-overlay">
    <div className="thanks-card">
      <div className="thanks-icon">⭐</div>
      <h3>Thank You!</h3>
      <p>Your rating was submitted successfully.</p>
    </div>
  </div>
)}
    
     {page === "landing" && (
  <LandingPage setPage={setPage} />
)}

     {page === "register" && (
  <RegisterPage
    name={name}
    setName={setName}
    mobile={mobile}
    setMobile={setMobile}
    address={address}
    setAddress={setAddress}
    password={password}
    setPassword={setPassword}
    handleRegister={handleRegister}
    setPage={setPage}
  />
)}

{page === "login" && (
  <LoginPage
    loginMobile={loginMobile}
    setLoginMobile={setLoginMobile}
    loginPassword={loginPassword}
    setLoginPassword={setLoginPassword}
    handleLogin={handleLogin}
    setPage={setPage}
  />
)}

{page === "home" && (
  <HomePage
    setPage={setPage}
    searchQuery={searchQuery}
    setSearchQuery={setSearchQuery}
    activeCategory={activeCategory}
    setActiveCategory={setActiveCategory}
    products={products}
    openProduct={openProduct}
    allRatings={allRatings}
    recentlyViewed={recentlyViewed}
  />
)}


{page === "details" && selectedProduct && (
  <ProductPage
    selectedProduct={selectedProduct}
    publicReviews={publicReviews}
    price={price}
    quantity={quantity}
    productStats={productStats}
    size={size}
    updatePrice={updatePrice}
    setPage={setPage}
    setToast={setToast}
    setCart={setCart}
    setIsCartCheckout={setIsCartCheckout}
    showAllReviews={showAllReviews}
    setShowAllReviews={setShowAllReviews}
  />
)}


{page === "ordersummary" && (selectedProduct || cart.length > 0) && (
  <div className="checkout-page">
    <div className="card summary-card">
      <div className="summary-top">
        <div>
          <span className="home-eyebrow">Final Review</span>
          <h2>📋 Order Summary</h2>
        </div>
        <span
          className="summary-close"
          onClick={() => setPage(isCartCheckout ? "cart" : "details")}
        >
          ✕
        </span>
      </div>

      <div className="summary-section">
        <h4>📍 Deliver To</h4>
        <div className="summary-address-box">
          <p><strong>{localStorage.getItem("userName")}</strong></p>
          <p>{localStorage.getItem("userAddress")}</p>
          <p>📞 {localStorage.getItem("userMobile")}</p>
        </div>
      </div>

      <div className="summary-section">
        <h4>🛕 Product</h4>
        {isCartCheckout ? (
          <div className="summary-items-list">
            {cart.map((item, i) => (
              <div key={i} className="summary-product-row">
                <img src={item.img} alt={item.name} />
                <div>
                  <p><strong>{item.name} Statue</strong></p>
                  <p>Size: {item.size} | Qty: {item.quantity}</p>
                  <p className="summary-item-price">₹{(item.price * item.quantity).toLocaleString("en-IN")}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          selectedProduct && (
            <div className="summary-product-row">
              <img src={selectedProduct.img} alt={selectedProduct.name} />
              <div>
                <p><strong>{selectedProduct.name} Statue</strong></p>
                <p>Size: {size}</p>
                <p>Material: {selectedProduct.material}</p>
              </div>
            </div>
          )
        )}
      </div>

      {!isCartCheckout && (
        <div className="summary-section">
          <h4>🔢 Select Quantity</h4>

          <div className="qty-box">
            <button onClick={() => setQuantity(q => Math.max(1, q - 1))}>-</button>
            <span>{quantity}</span>
            <button
              onClick={() => {
                if (quantity >= selectedProduct.stock) {
                  setToast("Maximum stock reached");
                  return;
                }

                setQuantity(q => q + 1);
              }}
            >
              +
            </button>
          </div>
        </div>
      )}

      <div className="summary-section summary-price-section">
        <h4>💰 Price Details</h4>

        <div className="summary-price-row">
          <p>MRP</p>
          <p>₹{(isCartCheckout
            ? cart.reduce((sum, item) => sum + (item.price + 2500) * item.quantity, 0)
            : ((price || selectedProduct.price) + 2500) * quantity).toLocaleString("en-IN")}
          </p>
        </div>

        <div className="summary-price-row">
          <p>Discount</p>
          <p className="summary-discount">- ₹{(isCartCheckout
            ? cart.reduce((sum, item) => sum + 2500 * item.quantity, 0)
            : 2500 * quantity).toLocaleString("en-IN")}
          </p>
        </div>

        <hr />

        <div className="summary-price-total">
          <strong>Total</strong>
          <strong>₹{(isCartCheckout
            ? cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
            : (price || selectedProduct.price) * quantity).toLocaleString("en-IN")}
          </strong>
        </div>
      </div>

      <button
        className="primary-cta-btn checkout-place-btn"
        disabled={placingOrder}
        onClick={async () => {
          if (placingOrder) return;

          setPlacingOrder(true);

          try {
            const res = await fetch("http://localhost:5000/place-order", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                userId: localStorage.getItem("userId"),
                product: isCartCheckout
                  ? "Cart Order"
                  : selectedProduct.name + " Statue",
                size: isCartCheckout ? "Multiple" : size,
                price: isCartCheckout
                  ? cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
                  : (price || selectedProduct.price) * quantity,
                quantity: isCartCheckout
                  ? cart.reduce((sum, item) => sum + item.quantity, 0)
                  : quantity,
                cartItems: isCartCheckout ? cart : null
              })
            });

            const result = await res.json();

            if (result.status === "success") {
              setToast("Order placed successfully");

              if (isCartCheckout) {
                setCart([]);
                localStorage.removeItem("cart");
                setIsCartCheckout(false);
              }

              fetchOrders();
              fetchProducts();

              setShowThanks(true);

              setTimeout(() => {
                setShowThanks(false);
                setPage("orders");
              }, 1200);

            } else {
              setToast("Order failed");
            }

          } catch (err) {
            setToast("Server error");
          }

          setPlacingOrder(false);
        }}
      >
        {placingOrder ? "Placing Order..." : "Place Order →"}
      </button>
    </div>
  </div>
)}

    {page === "customorder" && (
  <CustomOrderPage
    customIdol={customIdol}
    setCustomIdol={setCustomIdol}
    customSize={customSize}
    setCustomSize={setCustomSize}
    customMaterial={customMaterial}
    setCustomMaterial={setCustomMaterial}
    customBudget={customBudget}
    setCustomBudget={setCustomBudget}
    customDescription={customDescription}
    setCustomDescription={setCustomDescription}
    customMobile={customMobile}
    setCustomMobile={setCustomMobile}
    setToast={setToast}
    setPage={setPage}
  />
)}


 {page === "admin" && !isAdmin && (
  <AdminLoginPage
    adminPassword={adminPassword}
    setAdminPassword={setAdminPassword}
    setIsAdmin={setIsAdmin}
    setAdminTab={setAdminTab}
    fetchAllOrders={fetchAllOrders}
    fetchAllCustomOrders={fetchAllCustomOrders}
    fetchAllUsers={fetchAllUsers}
    fetchProducts={fetchProducts}
    setPage={setPage}
  />
)}


{page === "admin" && isAdmin && (
  <div className="admin-page">
    <div className="admin-shell">
      {/* ADMIN HEADER */}
      <div className="admin-header">
        <div className="admin-header-brand">
          <span className="admin-crest">🛕</span>
          <div>
            <span className="home-eyebrow">Management Console</span>
            <h2 className="admin-title">DK Admin Panel</h2>
          </div>
        </div>
        <button
          className="admin-logout-btn"
          onClick={() => {
            localStorage.removeItem("isAdmin");
            localStorage.removeItem("adminToken");

            setIsAdmin(false);
            setAdminPassword("");
            setPage("home");
          }}
        >
          Exit Admin
        </button>
      </div>

      {/* TABS */}
      <div className="admin-tabs">
        {["dashboard", "orders", "customorders", "users", "products"].map(tab => (
          <button
            key={tab}
            className={adminTab === tab ? "admin-tab active" : "admin-tab"}
            onClick={() => {
              setAdminTab(tab);

              if (tab === "orders") fetchAllOrders();
              if (tab === "customorders") fetchAllCustomOrders();
              if (tab === "users") fetchAllUsers();
              if (tab === "products") fetchProducts();
              if (tab === "dashboard") {
                fetchAllOrders();
                fetchAllCustomOrders();
                fetchAllUsers();
              }
            }}
          >
            {tab === "dashboard" ? "📊 Dashboard" :
              tab === "orders" ? "📦 Orders" :
              tab === "customorders" ? "🎨 Custom Orders" :
              tab === "users" ? "👥 Users" :
              "🛕 Products"}
          </button>
        ))}
      </div>

      {/* DASHBOARD TAB */}
      {adminTab === "dashboard" && (
        <div className="admin-dashboard">
          <div className="admin-banner">
            <div>
              <span className="banner-kicker">AAKAR • DK Statue Store</span>
              <h2>👋 Welcome Admin</h2>
              <p>Manage your statue store, orders, and custom commissions from one place.</p>
            </div>

            <div className="admin-banner-badge">
              DK
            </div>
          </div>

          <div className="admin-stats-grid">
            <div className="admin-stat-card">
              <p className="stat-label">Total Orders</p>
              <p className="stat-value">{allOrders.length}</p>
            </div>

            <div className="admin-stat-card">
              <p className="stat-label">Total Revenue</p>
              <p className="stat-value">
                ₹{allOrders.reduce((sum, o) => sum + Number(o.price || 0), 0).toLocaleString()}
              </p>
            </div>

            <div className="admin-stat-card">
              <p className="stat-label">Pending Orders</p>
              <p className="stat-value">
                {allOrders.filter(o =>
                  !o.status || o.status === "Order Placed" || o.status === "Processing"
                ).length}
              </p>
            </div>

            <div className="admin-stat-card">
              <p className="stat-label">Products</p>
              <p className="stat-value">{products.length}</p>
            </div>

            <div className="admin-stat-card">
              <p className="stat-label">Custom Requests</p>
              <p className="stat-value">{allCustomOrders.length}</p>
            </div>

            <div className="admin-stat-card">
              <p className="stat-label">Customers</p>
              <p className="stat-value">{allUsers.length}</p>
            </div>
          </div>

          {allOrders.filter(o =>
            !o.status || o.status === "Order Placed"
          ).length > 0 && (
            <div className="admin-warning-card">
              <div>
                <h3>⚠ Pending Orders</h3>
                <p>
                  {
                    allOrders.filter(o =>
                      !o.status || o.status === "Order Placed"
                    ).length
                  } orders need attention
                </p>
              </div>

              <button onClick={() => setAdminTab("orders")}>
                View Orders →
              </button>
            </div>
          )}

          <div className="admin-quick-actions">
            <button onClick={() => setAdminTab("orders")}>
              📦 Manage Orders
            </button>

            <button onClick={() => setAdminTab("products")}>
              🛕 Manage Products
            </button>

            <button onClick={() => setAdminTab("customorders")}>
              🎨 Custom Requests
            </button>

            <button onClick={() => setAdminTab("users")}>
              👥 Customers
            </button>
          </div>

          <div className="admin-dashboard-split">
            <div className="admin-recent-box">
              <h3>🕒 Recent Orders</h3>

              {allOrders.length === 0 ? (
                <p className="admin-empty">No recent orders</p>
              ) : (
                allOrders.slice(0, 5).map((order, i) => (
                  <div key={i} className="admin-recent-item">
                    <div>
                      <strong>{order.product}</strong>
                      <p>{order.status || "Order Placed"}</p>
                    </div>
                    <span>₹{Number(order.price || 0).toLocaleString()}</span>
                  </div>
                ))
              )}
            </div>

            <div className="admin-top-products">
              <h3>🔥 Top Selling Products</h3>

              {allOrders.length === 0 ? (
                <p className="admin-empty">No sales data yet</p>
              ) : (
                [...new Set(allOrders.map(o => o.product))]
                  .slice(0, 5)
                  .map((product, i) => {
                    const count = allOrders.filter(
                      o => o.product === product
                    ).length;

                    return (
                      <div key={i} className="top-product-row">
                        <span>{product}</span>
                        <strong>{count} Orders</strong>
                      </div>
                    );
                  })
              )}
            </div>
          </div>
        </div>
      )}

      {/* ORDERS TAB */}
      {adminTab === "orders" && (
        <div className="admin-orders">
          <div className="admin-orders-header">
            <h3>📦 Manage Orders</h3>
            <p>{allOrders.length} total orders</p>
          </div>

          <div className="admin-order-tools">
            <input
              type="text"
              placeholder="Search by product or mobile..."
              value={adminOrderSearch}
              onChange={(e) => setAdminOrderSearch(e.target.value)}
            />

            <select
              value={adminStatusFilter}
              onChange={(e) => setAdminStatusFilter(e.target.value)}
            >
              <option value="All">All Status</option>
              <option value="Order Placed">Order Placed</option>
              <option value="Processing">Processing</option>
              <option value="Shipped">Shipped</option>
              <option value="Delivered">Delivered</option>
            </select>
          </div>

          {allOrders.length === 0 ? (
            <div className="admin-empty-card">
              <p className="admin-empty">No orders yet</p>
            </div>
          ) : (
            <div className="admin-cards-grid">
              {allOrders
                .filter((order) => {
                  const search = adminOrderSearch.toLowerCase();
                  const status = order.status || "Order Placed";

                  const matchesSearch =
                    order.product?.toLowerCase().includes(search) ||
                    order.userMobile?.toLowerCase().includes(search);

                  const matchesStatus =
                    adminStatusFilter === "All" || status === adminStatusFilter;

                  return matchesSearch && matchesStatus;
                })
                .map((order, i) => (
                  <div
                    key={order._id || i}
                    className="admin-order-card modern-admin-card"
                    onClick={() => setSelectedAdminOrder(order)}
                  >
                    <div className="admin-order-top">
                      <div>
                        <p className="admin-order-product">{order.product}</p>
                        <p className="admin-order-meta">
                          Size: {order.size} | Qty: {order.quantity || 1}
                        </p>
                      </div>

                      <span className="admin-order-price">
                        ₹{Number(order.price || 0).toLocaleString()}
                      </span>
                    </div>

                    <div className="admin-order-info-grid">
                      <p>📅 {order.createdAt ? new Date(order.createdAt).toDateString() : "Recently"}</p>
                      <p>📞 {order.userMobile || "N/A"}</p>
                    </div>

                    <div className="admin-order-status" onClick={(e) => e.stopPropagation()}>
                      <span
                        className={
                          "status-badge " +
                          (
                            order.status === "Delivered"
                              ? "status-delivered"
                              : order.status === "Shipped"
                              ? "status-shipped"
                              : order.status === "Processing"
                              ? "status-processing"
                              : "status-placed"
                          )
                        }
                      >
                        {order.status || "Order Placed"}
                      </span>

                      <div className="admin-status-buttons">
                        {["Order Placed", "Processing", "Shipped", "Delivered"].map((status) => (
                          <button
                            key={status}
                            className={(order.status || "Order Placed") === status ? "status-btn-active" : ""}
                            onClick={async () => {
                              const res = await fetch("http://localhost:5000/admin/update-order-status", {
                                method: "POST",
                                headers: { "Content-Type": "application/json" },
                                body: JSON.stringify({
                                  orderId: order._id,
                                  status
                                })
                              });

                              const data = await res.json();

                              if (data.status === "success") {
                                setToast("Order status updated");
                                fetchAllOrders();
                              } else {
                                setToast("Status update failed");
                              }
                            }}
                          >
                            {status}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          )}
        </div>
      )}

      {/* CUSTOM ORDERS TAB */}
      {adminTab === "customorders" && (
        <div className="admin-orders">
          <div className="admin-orders-header">
            <h3>🎨 Custom Idol Requests</h3>
            <p>{allCustomOrders.length} custom requests</p>
          </div>

          {allCustomOrders.length === 0 ? (
            <div className="admin-empty-card">
              <p className="admin-empty">No custom orders yet</p>
            </div>
          ) : (
            <div className="admin-cards-grid">
              {allCustomOrders.map((order, i) => (
                <div key={order._id || i} className="admin-order-card modern-admin-card">
                  <div className="admin-order-top">
                    <div>
                      <p className="admin-order-product">🎨 {order.idol} Idol</p>
                      <p className="admin-order-meta">
                        Size: {order.size} | Material: {order.material}
                      </p>
                    </div>
                    <span className="admin-order-price">{order.budget}</span>
                  </div>

                  <p className="admin-order-desc">📝 {order.description}</p>
                  <div className="admin-order-info-grid">
                    <p>📞 {order.mobile}</p>
                    <p>📅 {order.createdAt ? new Date(order.createdAt).toDateString() : "Recently"}</p>
                  </div>

                  <span className="status-badge status-processing">
                    {order.status || "New"}
                  </span>

                  <div className="admin-status-buttons">
                    {["New", "Contacted", "In Progress", "Completed"].map((status) => (
                      <button
                        key={status}
                        className={(order.status || "New") === status ? "status-btn-active" : ""}
                        onClick={async () => {
                          const res = await fetch("http://localhost:5000/admin/update-custom-order-status", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({
                              orderId: order._id,
                              status
                            })
                          });

                          const data = await res.json();

                          if (data.status === "success") {
                            setToast("Custom order status updated");
                            fetchAllCustomOrders();
                          } else {
                            setToast("Status update failed");
                          }
                        }}
                      >
                        {status}
                      </button>
                    ))}
                  </div>

                  <a
                    className="whatsapp-btn"
                    href={`https://wa.me/91${order.mobile}?text=Hi! Regarding your custom ${order.idol} idol order at DK Store.`}
                    target="_blank"
                    rel="noreferrer"
                    style={{ marginTop: "12px", display: "block", textAlign: "center" }}
                  >
                    💬 WhatsApp Customer
                  </a>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* USERS TAB */}
      {adminTab === "users" && (
        <div className="admin-orders">
          <div className="admin-orders-header">
            <h3>👥 Registered Customers</h3>
            <p>{allUsers.length} customers</p>
          </div>

          {allUsers.length === 0 ? (
            <div className="admin-empty-card">
              <p className="admin-empty">No users</p>
            </div>
          ) : (
            <div className="admin-users-table-wrap">
              <table className="admin-users-table">
                <thead>
                  <tr>
                    <th>Customer</th>
                    <th>Mobile</th>
                    <th>Delivery Address</th>
                  </tr>
                </thead>
                <tbody>
                  {allUsers.map((user, i) => (
                    <tr key={user._id || i}>
                      <td>
                        <div className="admin-user-cell">
                          <span className="admin-user-avatar">
                            {(user.name || "U").charAt(0).toUpperCase()}
                          </span>
                          <strong>{user.name}</strong>
                        </div>
                      </td>
                      <td>📞 {user.mobile}</td>
                      <td>📍 {user.address}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* PRODUCTS TAB */}
      {adminTab === "products" && (
        <div className="admin-orders">
          <div className="admin-orders-header">
            <h3>🛕 Product Management</h3>
            <p>{products.length} products available</p>
          </div>

          <div className="admin-products-workspace">
            <div className="admin-product-form">
              <h4>{editingProductId ? "✏️ Edit Product" : "➕ Add New Product"}</h4>

              <div className="admin-form-grid">
                <div className="admin-form-field">
                  <label>Product Name *</label>
                  <input
                    placeholder="e.g. Ganesha"
                    value={productName}
                    onChange={(e) => setProductName(e.target.value)}
                  />
                </div>

                <div className="admin-form-field">
                  <label>Category *</label>
                  <input
                    placeholder="e.g. Ganesh, Shiva, Durga, Krishna"
                    value={productCategory}
                    onChange={(e) => setProductCategory(e.target.value)}
                  />
                </div>

                <div className="admin-form-field">
                  <label>Base Price (₹) *</label>
                  <input
                    type="number"
                    placeholder="Price"
                    value={productPrice}
                    onChange={(e) => setProductPrice(e.target.value)}
                  />
                </div>

                <div className="admin-form-field">
                  <label>Stock Quantity</label>
                  <input
                    type="number"
                    placeholder="Stock Quantity"
                    value={productStock}
                    onChange={(e) => setProductStock(e.target.value)}
                  />
                </div>

                <div className="admin-form-field">
                  <label>Material</label>
                  <input
                    placeholder="e.g. Marble"
                    value={productMaterial}
                    onChange={(e) => setProductMaterial(e.target.value)}
                  />
                </div>

                <div className="admin-form-field">
                  <label>Quality</label>
                  <input
                    placeholder="e.g. Premium Finish"
                    value={productQuality}
                    onChange={(e) => setProductQuality(e.target.value)}
                  />
                </div>
              </div>

              <div className="admin-upload-box">
                <label className="admin-upload-label">
                  <span>📸 Upload Statue Image</span>
                  <small>PNG, JPG or WEBP recommended</small>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setProductImg(e.target.files[0])}
                  />
                </label>

                {productImg && (
                  <div className="admin-img-preview">
                    <p>Image Preview</p>
                    <img
                      src={
                        typeof productImg === "string"
                          ? productImg
                          : URL.createObjectURL(productImg)
                      }
                      alt="Preview"
                    />
                  </div>
                )}
              </div>

              <div className="admin-form-actions">
                <button
                  className="admin-save-product-btn"
                  onClick={async () => {
                    if (!productName || !productCategory || !productPrice) {
                      setToast("Fill required fields");
                      return;
                    }

                    const url = editingProductId
                      ? "http://localhost:5000/admin/update-product"
                      : "http://localhost:5000/admin/add-product";

                    const formData = new FormData();

                    formData.append("name", productName);
                    formData.append("category", productCategory);
                    formData.append("price", productPrice);
                    formData.append("material", productMaterial);
                    formData.append("quality", productQuality);

                    if (productImg instanceof File) {
                      formData.append("image", productImg);
                    }

                    if (editingProductId) {
                      formData.append("id", editingProductId);
                    }

                    const res = await fetch(url, {
                      method: "POST",
                      headers: {
                        authorization: localStorage.getItem("adminToken")
                      },
                      body: formData
                    });

                    const data = await res.json();

                    if (data.status === "success") {
                      setToast(editingProductId ? "Product updated" : "Product added");

                      setProductName("");
                      setProductCategory("");
                      setProductPrice("");
                      setProductImg(null);
                      setProductMaterial("");
                      setProductQuality("");
                      setEditingProductId(null);

                      fetchProducts();
                    } else {
                      setToast(data.message || "Action failed");
                      console.log(data);
                    }
                  }}
                >
                  {editingProductId ? "💾 Update Product" : "➕ Add Product"}
                </button>

                {editingProductId && (
                  <button
                    className="admin-cancel-edit"
                    onClick={() => {
                      setEditingProductId(null);
                      setProductName("");
                      setProductCategory("");
                      setProductPrice("");
                      setProductImg("");
                      setProductMaterial("");
                      setProductQuality("");
                    }}
                  >
                    Cancel Edit
                  </button>
                )}
              </div>
            </div>

            <div className="admin-products-list-col">
              <input
                className="admin-product-search"
                type="text"
                placeholder="Search products by name or category..."
                value={adminProductSearch}
                onChange={(e) => setAdminProductSearch(e.target.value)}
              />

              <div className="admin-products-list">
                {products.length === 0 ? (
                  <div className="admin-empty-card">
                    <p className="admin-empty">No products added yet</p>
                  </div>
                ) : (
                  products
                    .filter((item) =>
                      item.name.toLowerCase().includes(adminProductSearch.toLowerCase()) ||
                      item.category.toLowerCase().includes(adminProductSearch.toLowerCase())
                    )
                    .map((item) => (
                      <div key={item._id} className="admin-product-card">
                        <img src={item.img} alt={item.name} />

                        <div className="admin-product-info">
                          <h4>{item.name} Statue</h4>
                          <p className="admin-product-price">₹{Number(item.price || 0).toLocaleString("en-IN")}</p>
                          <p>{item.category} • {item.material}</p>

                          <span
                            className={
                              "admin-stock-pill " +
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
                              ? `Low Stock (${item.stock})`
                              : `In Stock (${item.stock})`}
                          </span>
                        </div>

                        <div className="admin-product-actions">
                          <button
                            className="admin-edit-product"
                            onClick={() => {
                              setEditingProductId(item._id);
                              setProductName(item.name);
                              setProductCategory(item.category);
                              setProductPrice(item.price);
                              setProductImg(item.img);
                              setProductMaterial(item.material);
                              setProductQuality(item.quality || "");
                            }}
                          >
                            Edit
                          </button>

                          <button
                            className="admin-delete-product"
                            onClick={async () => {
                              const res = await fetch("http://localhost:5000/admin/delete-product", {
                                method: "POST",
                                headers: {
                                  "Content-Type": "application/json",
                                  authorization: localStorage.getItem("adminToken")
                                },
                                body: JSON.stringify({ id: item._id })
                              });

                              const data = await res.json();

                              if (data.status === "success") {
                                setToast("Product deleted");
                                fetchProducts();
                              } else {
                                setToast("Delete failed");
                              }
                            }}
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedAdminOrder && (
        <div
          className="admin-popup-overlay"
          onClick={() => setSelectedAdminOrder(null)}
        >
          <div
            className="admin-popup"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="home-eyebrow">Order Record</span>
            <h2>{selectedAdminOrder.product}</h2>

            <div className="popup-row">
              <span>Size</span>
              <strong>{selectedAdminOrder.size}</strong>
            </div>

            <div className="popup-row">
              <span>Price</span>
              <strong>₹{selectedAdminOrder.price}</strong>
            </div>

            <div className="popup-row">
              <span>Status</span>
              <strong>{selectedAdminOrder.status || "Order Placed"}</strong>
            </div>

            <div className="popup-row">
              <span>Quantity</span>
              <strong>{selectedAdminOrder.quantity || 1}</strong>
            </div>

            <div className="popup-row">
              <span>User ID</span>
              <strong>{selectedAdminOrder.userId}</strong>
            </div>

            <button
              className="admin-close-popup"
              onClick={() => setSelectedAdminOrder(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  </div>
)}




     {page === "about" && (
  <AboutPage setPage={setPage} />
)}

 {page === "orders" && (
  localStorage.getItem("userId") ? (
    <OrdersPage
      orders={orders}
      searchQuery={searchQuery}
      setSearchQuery={setSearchQuery}
      products={products}
      openProduct={openProduct}
      setPage={setPage}
      selectedOrder={selectedOrder}
      setSelectedOrder={setSelectedOrder}
      setUserRating={setUserRating}
      setReviewText={setReviewText}
      setToast={setToast}
    />
  ) : (
    <div className="container">
      <div className="card auth-prompt-card">
        <div className="empty-state-icon">📦</div>
        <h3>Sign In to View Orders</h3>
        <p>Please login to track your statue orders and leave reviews.</p>
        <button className="primary-cta-btn" onClick={() => setPage("login")}>
          Login
        </button>
      </div>
    </div>
  )
)}

{page === "review" && selectedOrder && (
  <ReviewPage
    selectedOrder={selectedOrder}
    products={products}
    userRating={userRating}
    setUserRating={setUserRating}
    reviewText={reviewText}
    setReviewText={setReviewText}
    setToast={setToast}
    setShowThanks={setShowThanks}
    fetchOrders={fetchOrders}
    fetchAllRatings={fetchAllRatings}
    setPage={setPage}
  />
)}

{page === "cart" && (
  localStorage.getItem("userId") ? (
    <CartPage
      cart={cart}
      setCart={setCart}
      setToast={setToast}
      setPage={setPage}
      setIsCartCheckout={setIsCartCheckout}
    />
  ) : (
    <div className="container">
      <div className="card auth-prompt-card">
        <div className="empty-state-icon">🛒</div>
        <h3>Sign In to View Cart</h3>
        <p>Please login to manage your cart and proceed to checkout.</p>
        <button className="primary-cta-btn" onClick={() => setPage("login")}>
          Login
        </button>
      </div>
    </div>
  )
)}

{page === "profile" && (
  localStorage.getItem("userId") ? (
    <ProfilePage
      setPage={setPage}
      editMode={editMode}
      setEditMode={setEditMode}
      newName={newName}
      setNewName={setNewName}
      newProfilePassword={newProfilePassword}
      setNewProfilePassword={setNewProfilePassword}
      handleUpdateProfile={handleUpdateProfile}
      theme={theme}
      setTheme={setTheme}
      onAdminAccess={() => {
        setIsAdmin(true);
        setAdminTab("dashboard");
        fetchAllOrders();
        fetchAllCustomOrders();
        fetchAllUsers();
        fetchProducts();
        setPage("admin");
      }}
    />
  ) : (
    <div className="container">
      <div className="card auth-prompt-card">
        <div className="empty-state-icon">👤</div>
        <h3>Sign In to View Profile</h3>
        <p>Please login to access your account settings and preferences.</p>
        <button className="primary-cta-btn" onClick={() => setPage("login")}>
          Login
        </button>
      </div>
    </div>
  )
)}

{page !== "landing" &&
 page !== "register" &&
 page !== "login" && (
  <BottomNav page={page} setPage={setPage} cart={cart} />
)}

 </div>
  );
}

export default App;
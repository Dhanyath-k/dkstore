import API_BASE_URL from "../config/api";

export function AdminLoginPage({
  adminPassword,
  setAdminPassword,
  setIsAdmin,
  setAdminTab,
  fetchAllOrders,
  fetchAllCustomOrders,
  fetchAllUsers,
  fetchProducts,
  setPage
}) {
  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <div className="admin-login-crest">🛕</div>
        <span className="home-eyebrow">Management Portal</span>
        <h2>🔐 Admin Login</h2>

        <p className="admin-login-sub">
          Enter your administrator password to manage statues, orders, and customers.
        </p>

        <div className="admin-login-field">
          <label>Admin Password</label>
          <input
            type="password"
            placeholder="Enter admin password"
            value={adminPassword}
            onChange={(e) => setAdminPassword(e.target.value)}
          />
        </div>

        <button
          className="primary-cta-btn"
          onClick={async () => {
            try {
              const res = await fetch(`${API_BASE_URL}/admin/login`, {
                method: "POST",
                headers: {
                  "Content-Type": "application/json"
                },
                body: JSON.stringify({
                  password: adminPassword
                })
              });

              const data = await res.json();

              if (data.status === "success") {
                localStorage.setItem("isAdmin", "true");
                localStorage.setItem("adminToken", data.token);

                setIsAdmin(true);
                setAdminTab("dashboard");

                fetchAllOrders();
                fetchAllCustomOrders();
                fetchAllUsers();
                fetchProducts();
              } else {
                alert("Wrong password!");
                setAdminPassword("");
              }
            } catch (err) {
              alert("Admin login server error");
            }
          }}
        >
          Login as Admin
        </button>

        <button
          className="secondary-cta-btn"
          onClick={() => setPage("home")}
        >
          ← Back to Store
        </button>
      </div>
    </div>
  );
}

export function AdminDashboardPage() {
  return (
    <div className="admin-page">
      <div className="admin-header">
        <h2 className="admin-title">🛕 DK Admin Panel</h2>
      </div>

      <div className="admin-dashboard">
        <div className="admin-banner">
          <div>
            <h2>👋 Welcome Admin</h2>
            <p>Manage your statue store professionally</p>
          </div>

          <div className="admin-banner-badge">
            DK
          </div>
        </div>
      </div>
    </div>
  );
}

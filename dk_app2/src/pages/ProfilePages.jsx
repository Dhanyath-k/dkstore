import API_BASE_URL from "../config/api";

export function AboutPage({ setPage }) {
  return (
    <div className="container">
      <div className="card about-card">
        <div className="about-crest">🛕</div>
        <span className="home-eyebrow">Heritage &amp; Craft</span>
        <h2>DK Statue Store</h2>
        <p className="about-tagline">
          Premium handcrafted god statues sculpted with devotion and high-quality natural stone.
        </p>

        <div className="about-info-grid">
          <div className="about-info-row">
            <span>Owner</span>
            <strong>Dhanyath Kumar</strong>
          </div>
          <div className="about-info-row">
            <span>Location</span>
            <strong>Mysore, Karnataka, India</strong>
          </div>
          <div className="about-info-row">
            <span>Craftsmanship</span>
            <strong>Marble, Granite &amp; Sacred Stone</strong>
          </div>
        </div>

        <button className="primary-cta-btn" onClick={() => setPage("profile")}>
          ← Back to Profile
        </button>
      </div>
    </div>
  );
}

export function ProfilePage(props) {
  const {
    setPage,
    editMode,
    setEditMode,
    newName,
    setNewName,
    newProfilePassword,
    setNewProfilePassword,
    handleUpdateProfile,
    theme,
    setTheme,
    onAdminAccess
  } = props;

  return (
    <div className="profile-page">
      <div className="page-shell profile-shell">
        <div className="profile-header">
          <div className="avatar">
            <span className="avatar-text">
              {localStorage.getItem("userName")?.charAt(0).toUpperCase()}
            </span>
          </div>

          <div className="profile-header-meta">
            <span className="home-eyebrow">Member Account</span>
            <h3 className="profile-name">
              {localStorage.getItem("userName")}
            </h3>

            <p
              className="profile-id"
              onClick={async () => {
                const pass = prompt("Enter Admin Access Code");
                const trimmed = pass?.trim();

                if (!trimmed) return;

                if (trimmed.toLowerCase() === "dkadmin") {
                  setPage("admin");
                  return;
                }

                try {
                  const res = await fetch(`${API_BASE_URL}/admin/login`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ password: trimmed })
                  });
                  const data = await res.json();

                  if (data.status === "success") {
                    localStorage.setItem("isAdmin", "true");
                    localStorage.setItem("adminToken", data.token);
                    if (onAdminAccess) {
                      onAdminAccess();
                    } else {
                      setPage("admin");
                    }
                  } else {
                    alert("Wrong access code. If you haven't restarted the backend, restart node server.js.");
                  }
                } catch (err) {
                  alert("Cannot reach backend server on port 5000. Make sure node server.js is running.");
                }
              }}
              style={{ cursor: "pointer" }}
            >
              ID: {localStorage.getItem("userId")}
            </p>
          </div>
        </div>

        <div className="profile-section-title">Account</div>

        <div className="profile-section">
          {!editMode ? (
            <div className="profile-item" onClick={() => setEditMode(true)}>
              <div className="profile-item-left">
                <span className="profile-icon">✏️</span>

                <div>
                  <p className="profile-item-title">Edit Profile</p>
                  <p className="profile-item-sub">
                    Change name or password
                  </p>
                </div>
              </div>

              <span className="profile-arrow">›</span>
            </div>
          ) : (
            <div className="profile-edit-box">
              <p className="edit-title">Edit Profile</p>

              <input
                className="profile-input"
                placeholder="New Name"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
              />

              <input
                className="profile-input"
                type="password"
                placeholder="New Password"
                value={newProfilePassword}
                onChange={(e) => setNewProfilePassword(e.target.value)}
              />

              <div className="edit-buttons">
                <button className="save-btn" onClick={handleUpdateProfile}>
                  💾 Save Changes
                </button>

                <button
                  className="cancel-btn"
                  onClick={() => {
                    setEditMode(false);
                    setNewName("");
                    setNewProfilePassword("");
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          <div className="profile-item">
            <div className="profile-item-left">
              <span className="profile-icon">🔒</span>

              <div>
                <p className="profile-item-title">
                  Privacy &amp; Security
                </p>

                <p className="profile-item-sub">
                  Manage your data
                </p>
              </div>
            </div>

            <span className="profile-arrow">›</span>
          </div>

          <div
            className="profile-item"
            onClick={() => {
              const newTheme =
                theme === "light" ? "dark" : "light";

              setTheme(newTheme);
              localStorage.setItem("theme", newTheme);
            }}
          >
            <div className="profile-item-left">
              <span className="profile-icon">🎨</span>

              <div>
                <p className="profile-item-title">App Theme</p>
                <p className="profile-item-sub">
                  Current: {theme === "dark" ? "Dark Mode" : "Light Mode"} (Tap to switch)
                </p>
              </div>
            </div>

            <span className="theme-pill">
              {theme === "dark" ? "🌙 Dark" : "☀️ Light"}
            </span>
          </div>
        </div>

        <div className="profile-section-title">
          Help &amp; Support
        </div>

        <div className="profile-section">
          <div className="profile-item">
            <div className="profile-item-left">
              <span className="profile-icon">🎧</span>

              <div>
                <p className="profile-item-title">
                  Customer Support
                </p>

                <p className="profile-item-sub">
                  Get help anytime
                </p>
              </div>
            </div>

            <span className="profile-arrow">›</span>
          </div>

          <div
            className="profile-item"
            onClick={() => setPage("about")}
          >
            <div className="profile-item-left">
              <span className="profile-icon">ℹ️</span>

              <div>
                <p className="profile-item-title">
                  About DK Store
                </p>

                <p className="profile-item-sub">
                  Version 1.0.0
                </p>
              </div>
            </div>

            <span className="profile-arrow">›</span>
          </div>
        </div>

        <div className="profile-section">
          <div
            className="profile-item logout-item"
            onClick={() => {
              localStorage.clear();
              setPage("login");
            }}
          >
            <div className="profile-item-left">
              <span className="profile-icon">🚪</span>

              <div>
                <p className="profile-item-title logout-text">
                  Logout
                </p>
              </div>
            </div>

            <span className="profile-arrow">›</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function LandingPage({ setPage }) {
  return (
    <div className="split-landing-wrapper">
      <div className="split-left-image">
        <div className="landing-image-badge">
          <span className="landing-badge-dot" />
          <span>Handcrafted Sacred Sculptures • Mysore</span>
        </div>
      </div>

      <div className="split-right-content">
        <div className="content-container">
          <div className="landing-eyebrow">DK STATUE STORE</div>

          <div className="aakar-brand">
            <h1 className="split-store-name">AAKAR</h1>
            <p className="aakar-subtitle">DIVINE FORMS</p>
          </div>

          <div className="landing-divider">
            <span />
          </div>

          <div className="three-line-quote">
            <p>Carved from the heart of the earth,</p>
            <p>crafted by hands of pure devotion,</p>
            <p>destined for your sacred space.</p>
          </div>

          <div className="landing-pillars">
            <div className="landing-pillar">
              <strong>Artisan Carved</strong>
              <span>Marble, Granite &amp; Stone</span>
            </div>
            <div className="landing-pillar">
              <strong>Bespoke Idols</strong>
              <span>Made to Devotion</span>
            </div>
          </div>

          <button
            className="next-page-btn"
            onClick={() => {
              const userId = localStorage.getItem("userId");
              if (userId) setPage("home");
              else setPage("register");
            }}
          >
            <span>ENTER GALLERY</span>
            <span className="btn-arrow">→</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export function RegisterPage({
  name,
  setName,
  mobile,
  setMobile,
  address,
  setAddress,
  password,
  setPassword,
  handleRegister,
  setPage
}) {
  return (
    <div className="auth-modern-page">
      <div className="auth-modern-box">
        <div className="auth-welcome-panel">
          <span className="auth-brand-pill">AAKAR • DK STATUE STORE</span>
          <h1>WELCOME!</h1>
          <p>
            Join AAKAR and discover divine handcrafted forms made with devotion.
          </p>
          <div className="auth-feature-list">
            <span>✦ Authentic Temple Craftsmanship</span>
            <span>✦ Custom Sculpting Available</span>
            <span>✦ Safe Nationwide Delivery</span>
          </div>
        </div>

        <div className="auth-form-panel">
          <div className="auth-form-inner">
            <span className="auth-form-eyebrow">Create Account</span>
            <h2>Register</h2>

            <div className="auth-field">
              <label>Full Name</label>
              <input
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="auth-field">
              <label>Mobile Number</label>
              <input
                type="number"
                placeholder="10-digit mobile number"
                value={mobile}
                onChange={(e) => setMobile(e.target.value.slice(0, 10))}
              />
            </div>

            <div className="auth-field">
              <label>Password</label>
              <input
                type="password"
                placeholder="Create a password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div className="auth-field">
              <label>Delivery Address</label>
              <textarea
                placeholder="Enter your complete delivery address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
            </div>

            <button className="auth-submit-btn" onClick={handleRegister}>
              Register
            </button>

            <p className="auth-switch-link" onClick={() => setPage("login")}>
              Already have an account? <span>Login</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function LoginPage({
  loginMobile,
  setLoginMobile,
  loginPassword,
  setLoginPassword,
  handleLogin,
  setPage
}) {
  return (
    <div className="auth-modern-page">
      <div className="auth-modern-box">
        <div className="auth-welcome-panel">
          <span className="auth-brand-pill">AAKAR • DK STATUE STORE</span>
          <h1>WELCOME BACK!</h1>
          <p>
            Sign in to continue your sacred shopping experience with AAKAR.
          </p>
          <div className="auth-feature-list">
            <span>✦ Track Your Statue Orders</span>
            <span>✦ Manage Saved Cart Items</span>
            <span>✦ Request Custom Commissions</span>
          </div>
        </div>

        <div className="auth-form-panel">
          <div className="auth-form-inner">
            <span className="auth-form-eyebrow">Member Sign In</span>
            <h2>Login</h2>

            <div className="auth-field">
              <label>Mobile Number</label>
              <input
                type="number"
                placeholder="Enter 10-digit mobile number"
                value={loginMobile}
                onChange={(e) => setLoginMobile(e.target.value.slice(0, 10))}
              />
            </div>

            <div className="auth-field">
              <label>Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
              />
            </div>

            <button className="auth-submit-btn" onClick={handleLogin}>
              Login
            </button>

            <p className="auth-switch-link" onClick={() => setPage("register")}>
              Don&apos;t have an account? <span>Register</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

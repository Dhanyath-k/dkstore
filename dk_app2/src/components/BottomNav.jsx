function BottomNav({ page, setPage, cart }) {
  const navItems = [
    { name: "home", icon: "🏠", label: "Home" },
    { name: "cart", icon: "🛒", label: "Cart" },
    { name: "orders", icon: "📦", label: "Orders" },
    { name: "profile", icon: "👤", label: "Profile" }
  ];

  return (
    <nav className="bottom-nav" aria-label="Bottom Navigation">
      {navItems.map((item) => (
        <button
          key={item.name}
          className={page === item.name ? "active-nav" : ""}
          onClick={() => setPage(item.name)}
        >
          <div className="icon">
            {item.icon}
            {item.name === "cart" && cart.length > 0 && (
              <span className="cart-badge">{cart.length}</span>
            )}
          </div>
          <span>{item.label}</span>
        </button>
      ))}
    </nav>
  );
}

export default BottomNav;

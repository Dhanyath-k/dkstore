export function Toast({ toast }) {
  if (!toast) return null;

  return (
    <div className="toast-popup">
      {toast}
    </div>
  );
}

export function SuccessPopup({
  showThankYou,
  setShowThankYou,
  setPage
}) {
  if (!showThankYou) return null;

  return (
    <div className="thankyou-overlay">
      <div className="thankyou-box">
        <h2>🎉 Order Placed!</h2>

        <p>Your order was placed successfully.</p>

        <button
          onClick={() => {
            setShowThankYou(false);
            setPage("orders");
          }}
        >
          View Orders
        </button>
      </div>
    </div>
  );
}

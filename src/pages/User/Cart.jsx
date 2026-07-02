import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  async function fetchCart() {
    try {
      setLoading(true);
      const res = await axios.get(
        "https://harshith-ecomprj.duckdns.org/api/cart/view",
        { withCredentials: true }
      );
      setCartItems(res.data.cart_items || []);
      setSummary(res.data.summary);
      setMessage("");
    } catch (error) {
      setCartItems([]);
      setSummary(null);
      setMessage(error.response?.data?.message || "Failed to load cart");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchCart();
  }, []);

  async function updateQuantity(itemid, quantity) {
    if (quantity <= 0) return;
    try {
      await axios.put(
        "https://harshith-ecomprj.duckdns.org/api/cart/update",
        { itemid, quantity },
        { withCredentials: true }
      );
      fetchCart();
    } catch (error) {
      alert(error.response?.data?.message || "Update failed");
    }
  }

  async function removeItem(itemid) {
    try {
      await axios.delete(
        `https://harshith-ecomprj.duckdns.org/api/cart/remove/${itemid}`,
        { withCredentials: true }
      );
      fetchCart();
    } catch (error) {
      alert(error.response?.data?.message || "Remove failed");
    }
  }

  if (loading) {
    return (
      <>
        <style>{`
          .cart-loading {
            min-height: 100vh;
            background: #202124;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 16px;
          }
          .cart-spinner {
            width: 48px;
            height: 48px;
            border: 4px solid rgba(150,191,72,0.2);
            border-top-color: #96bf48;
            border-radius: 50%;
            animation: spin 0.8s linear infinite;
          }
          @keyframes spin { to { transform: rotate(360deg); } }
          .cart-loading p { color: #dadce0; font-size: 16px; }
        `}</style>
        <div className="cart-loading">
          <div className="cart-spinner"></div>
          <p>Loading your cart...</p>
        </div>
      </>
    );
  }

  return (
    <>
      <style>{`
        .cart-page {
          min-height: 100vh;
          background: #f5f5f5;
          padding-bottom: 60px;
        }

        .cart-hero {
          background: linear-gradient(135deg, #202124 0%, #3f4246 100%);
          padding: 36px 20px 28px;
          text-align: center;
        }

        .cart-hero h1 {
          font-size: 28px;
          font-weight: 800;
          color: #ffffff;
          margin: 0 0 6px;
        }

        .cart-hero p {
          color: #dadce0;
          font-size: 14px;
          margin: 0;
        }

        .cart-content {
          max-width: 900px;
          margin: 0 auto;
          padding: 30px 16px 0;
        }

        .cart-alert {
          background: #fef3c7;
          border: 1px solid #fcd34d;
          color: #92400e;
          border-radius: 12px;
          padding: 14px 18px;
          font-size: 14px;
          margin-bottom: 20px;
        }

        .cart-empty {
          text-align: center;
          padding: 80px 20px;
          color: #dadce0;
        }

        .cart-empty-icon {
          font-size: 56px;
          margin-bottom: 14px;
        }

        .cart-empty h3 {
          font-size: 22px;
          color: #5f6368;
          margin-bottom: 8px;
        }

        .cart-empty p {
          font-size: 14px;
          margin-bottom: 24px;
        }

        .cart-empty-btn {
          background: #96bf48;
          color: white;
          border: none;
          border-radius: 10px;
          padding: 12px 28px;
          font-size: 15px;
          font-weight: 700;
          cursor: pointer;
          transition: background 0.2s;
        }

        .cart-empty-btn:hover {
          background: #7fa837;
        }

        /* CART ITEMS */
        .cart-list {
          display: flex;
          flex-direction: column;
          gap: 14px;
          margin-bottom: 24px;
        }

        .cart-row {
          background: white;
          border: 1px solid #dadce0;
          border-radius: 16px;
          padding: 18px 20px;
          display: flex;
          align-items: center;
          gap: 16px;
          transition: box-shadow 0.2s;
        }

        .cart-row:hover {
          box-shadow: 0 6px 20px rgba(32,33,36,0.08);
        }

        .cart-row-img {
          width: 70px;
          height: 70px;
          border-radius: 10px;
          object-fit: cover;
          background: #f5f5f5;
          flex-shrink: 0;
        }

        .cart-row-img-placeholder {
          width: 70px;
          height: 70px;
          border-radius: 10px;
          background: #f5f5f5;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 28px;
          flex-shrink: 0;
        }

        .cart-row-info {
          flex: 1;
          min-width: 0;
        }

        .cart-row-name {
          font-size: 15px;
          font-weight: 700;
          color: #202124;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          margin-bottom: 4px;
        }

        .cart-row-price {
          font-size: 13px;
          color: #5f6368;
        }

        .qty-control {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-shrink: 0;
        }

        .qty-btn {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          border: 1.5px solid #dadce0;
          background: #f5f5f5;
          font-size: 16px;
          font-weight: 700;
          color: #202124;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
          line-height: 1;
        }

        .qty-btn:hover {
          background: #202124;
          color: white;
          border-color: #202124;
        }

        .qty-value {
          font-size: 15px;
          font-weight: 700;
          color: #202124;
          min-width: 24px;
          text-align: center;
        }

        .qty-select {
          height: 40px;
          border-radius: 10px;
          border: 1.5px solid #dadce0;
          background: #f5f5f5;
          color: #202124;
          font-size: 15px;
          font-weight: 700;
          padding: 0 12px;
          outline: none;
          cursor: pointer;
        }

        .qty-select:hover {
          background: #202124;
          color: white;
          border-color: #202124;
        }

        .cart-row-total {

          font-size: 16px;
          font-weight: 800;
          color: #00b896;
          flex-shrink: 0;
          min-width: 72px;
          text-align: right;
        }

        .remove-btn {
          background: #fff1f2;
          border: 1.5px solid #fecdd3;
          color: #e11d48;
          border-radius: 8px;
          width: 34px;
          height: 34px;
          font-size: 16px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: all 0.2s;
        }

        .remove-btn:hover {
          background: #e11d48;
          color: white;
          border-color: #e11d48;
        }

        /* SUMMARY CARD */
        .cart-summary {
          background: white;
          border: 1px solid #dadce0;
          border-radius: 20px;
          padding: 26px 28px;
        }

        .cart-summary h3 {
          font-size: 16px;
          font-weight: 700;
          color: #5f6368;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 18px;
        }

        .summary-row {
          display: flex;
          justify-content: space-between;
          font-size: 15px;
          color: #5f6368;
          margin-bottom: 10px;
        }

        .summary-divider {
          border: none;
          border-top: 1px solid #dadce0;
          margin: 14px 0;
        }

        .summary-total {
          display: flex;
          justify-content: space-between;
          font-size: 20px;
          font-weight: 800;
          color: #202124;
        }

        .summary-total span:last-child {
          color: #00b896;
        }

        .checkout-btn {
          width: 100%;
          background: linear-gradient(135deg, #96bf48, #a4d043);
          color: white;
          border: none;
          border-radius: 12px;
          padding: 14px;
          font-size: 16px;
          font-weight: 700;
          cursor: pointer;
          margin-top: 20px;
          transition: all 0.2s;
        }

        .checkout-btn:hover {
          background: linear-gradient(135deg, #7fa837, #8ab933);
          box-shadow: 0 6px 20px rgba(150, 191, 72, 0.4);
          transform: translateY(-1px);
        }

        @media(max-width: 600px) {
          .cart-row { flex-wrap: wrap; gap: 12px; }
          .cart-row-total { min-width: auto; }
          .cart-summary { padding: 20px 16px; }
        }
      `}</style>

      <div className="cart-page">

        {/* HERO */}
        <div className="cart-hero">
          <h1>🛒 My Cart</h1>
          <p>{cartItems.length > 0 ? `${cartItems.length} item${cartItems.length !== 1 ? "s" : ""} in your cart` : "Your cart is empty"}</p>
        </div>

        <div className="cart-content">

          {message && <div className="cart-alert">⚠️ {message}</div>}

          {cartItems.length === 0 && !message ? (
            <div className="cart-empty">
              <div className="cart-empty-icon">🛍️</div>
              <h3>Nothing here yet</h3>
              <p>Add some products to your cart and they'll show up here.</p>
              <button
                className="cart-empty-btn"
                onClick={() => navigate("/produce")}
              >
                Browse Products
              </button>
            </div>
          ) : (
            <>
              {/* CART ITEMS */}
              <div className="cart-list">
                {cartItems.map((item) => (
                  <div className="cart-row" key={item.itemid}>

                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.itemname}
                        className="cart-row-img"
                      />
                    ) : (
                      <div className="cart-row-img-placeholder">📦</div>
                    )}

                    <div className="cart-row-info">
                      <p className="cart-row-name" title={item.itemname}>
                        {item.itemname}
                      </p>
                      <p className="cart-row-price">₹{item.price} each</p>
                    </div>

                    <div className="qty-control">
                      <select
                        className="qty-select"
                        value={Number(item.quantity) || 1}
                        onChange={(e) =>
                          updateQuantity(item.itemid, Number(e.target.value))
                        }
                      >
                        {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                          <option key={n} value={n}>
                            {n}
                          </option>
                        ))}
                      </select>
                    </div>


                    <span className="cart-row-total">₹{item.total}</span>

                    <button
                      className="remove-btn"
                      onClick={() => removeItem(item.itemid)}
                      title="Remove item"
                    >
                      ✕
                    </button>

                  </div>
                ))}
              </div>

              {/* SUMMARY */}
              {summary && (
                <div className="cart-summary">
                  <h3>Order Summary</h3>

                  <div className="summary-row">
                    <span>Subtotal ({cartItems.length} item{cartItems.length !== 1 ? "s" : ""})</span>
                    <span>₹{summary.grand_total}</span>
                  </div>

                  <div className="summary-row">
                    <span>Delivery</span>
                    <span style={{ color: "#10b981", fontWeight: 600 }}>FREE</span>
                  </div>

                  <hr className="summary-divider" />

                  <div className="summary-total">
                    <span>Grand Total</span>
                    <span>₹{summary.grand_total}</span>
                  </div>

                  <button
                    className="checkout-btn"
                    onClick={() => navigate("/payment", { state: { type: "cart" } })}
                  >
                    Proceed to Payment →
                  </button>
                </div>
              )}
            </>
          )}

        </div>
      </div>
    </>
  );
}

export default Cart;
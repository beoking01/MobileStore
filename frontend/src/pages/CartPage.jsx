import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiClient } from "../api/client";
import { useAuth } from "../context/AuthContext";
import Header from "../components/Header";

function CartPage() {
  const { customerAuth, logout } = useAuth();
  const [cart, setCart] = useState(null);
  const [message, setMessage] = useState("");

  const loadCart = async () => {
    try {
      const result = await apiClient.request("/customer/cart", {
        headers: {
          Authorization: `Bearer ${customerAuth.token}`
        }
      });
      setCart(result.data);
    } catch (error) {
      setMessage(error.message);
    }
  };

  useEffect(() => {
    loadCart();
  }, []);

  const total =
    cart?.items?.reduce((sum, item) => sum + item.price * item.quantity, 0) || 0;

  return (
    <div className="shell dashboard-shell">
      <Header
        title="Customer Cart"
        actions={
          <>
            <Link className="secondary-btn" to="/customer/dashboard">
              Back To Shop
            </Link>
            <button className="secondary-btn" onClick={() => logout("customer")}>
              Logout
            </button>
          </>
        }
      />

      {message ? <p className="status-text">{message}</p> : null}

      {!cart ? (
        <div className="empty-state">
          <p>Chua co gio hang. Hay tao cart tu dashboard.</p>
        </div>
      ) : (
        <div className="list-card">
          <h2>Cart #{cart.id}</h2>
          {cart.items?.length ? (
            cart.items.map((item) => (
              <div className="list-row" key={item.id}>
                <div>
                  <strong>{item.productName}</strong>
                  <p>
                    {item.productType} | Quantity: {item.quantity}
                  </p>
                </div>
                <span>${item.price * item.quantity}</span>
              </div>
            ))
          ) : (
            <p>Gio hang hien tai dang rong.</p>
          )}
          <div className="total-row">
            <strong>Total</strong>
            <strong>${total}</strong>
          </div>
        </div>
      )}
    </div>
  );
}

export default CartPage;

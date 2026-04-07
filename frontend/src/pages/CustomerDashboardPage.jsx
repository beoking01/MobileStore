import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiClient } from "../api/client";
import { useAuth } from "../context/AuthContext";
import Header from "../components/Header";

function CustomerDashboardPage() {
  const { customerAuth, logout } = useAuth();
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState("");
  const [message, setMessage] = useState("");

  const loadProducts = async (searchText = "") => {
    const params = searchText ? `?q=${encodeURIComponent(searchText)}` : "";
    const result = await apiClient.request(`/customer/search${params}`, {
      headers: {
        Authorization: `Bearer ${customerAuth.token}`
      }
    });
    setProducts(
      result.data.map((item) => ({
        ...item,
        type: String(item.type || item.productType || "").toLowerCase()
      }))
    );
  };

  useEffect(() => {
    loadProducts().catch((error) => setMessage(error.message));
  }, []);

  const handleSearch = async (event) => {
    event.preventDefault();
    setMessage("");
    try {
      await loadProducts(query);
    } catch (error) {
      setMessage(error.message);
    }
  };

  const handleCreateCart = async () => {
    try {
      await apiClient.request("/customer/cart", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${customerAuth.token}`
        }
      });
      setMessage("Da tao cart thanh cong.");
    } catch (error) {
      setMessage(error.message);
    }
  };

  const handleAddToCart = async (product) => {
    const productType = String(product.type || product.productType || "").toLowerCase();

    try {
      await apiClient.request("/customer/cart/add", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${customerAuth.token}`
        },
        body: JSON.stringify({
          productType,
          productId: product.id,
          quantity: 1
        })
      });
      setMessage(`Da them ${product.name} vao gio hang.`);
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div className="shell dashboard-shell">
      <Header
        title="Customer Dashboard"
        actions={
          <>
            <Link className="secondary-btn" to="/customer/cart">
              View Cart
            </Link>
            <button className="secondary-btn" onClick={() => logout("customer")}>
              Logout
            </button>
          </>
        }
      />

      <div className="toolbar">
        <form className="search-form" onSubmit={handleSearch}>
          <input
            placeholder="Tim laptop / mobile / clothes..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <button className="primary-btn" type="submit">
            Search
          </button>
        </form>
        <button className="secondary-btn" type="button" onClick={handleCreateCart}>
          Tao Cart
        </button>
      </div>

      {message ? <p className="status-text">{message}</p> : null}

      <div className="grid">
        {products.map((product) => (
          <div className="product-card" key={`${product.type}-${product.id}`}>
            <span className="tag">{product.type}</span>
            <h3>{product.name}</h3>
            <p>{product.brand}</p>
            <p>{product.description}</p>
            <p className="price">${product.price}</p>
            <p>Stock: {product.stock}</p>
            <button
              className="primary-btn"
              type="button"
              onClick={() => handleAddToCart(product)}
            >
              Add To Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CustomerDashboardPage;

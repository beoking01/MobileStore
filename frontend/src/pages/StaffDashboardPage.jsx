import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { apiClient } from "../api/client";
import Header from "../components/Header";

const defaultForm = {
  type: "laptop",
  name: "",
  brand: "",
  price: 0,
  stock: 0,
  description: "",
  specs: ""
};

function StaffDashboardPage() {
  const { staffAuth, logout } = useAuth();
  const [items, setItems] = useState({ laptops: [], mobiles: [], audits: [] });
  const [form, setForm] = useState(defaultForm);
  const [loadingId, setLoadingId] = useState("");
  const [message, setMessage] = useState("");

  const authHeaders = {
    Authorization: `Bearer ${staffAuth.token}`
  };

  const loadItems = async () => {
    const result = await apiClient.request("/staff/items", {
      headers: authHeaders
    });
    setItems({
      laptops: result.data.laptops.map((item) => ({ ...item, type: "laptop" })),
      mobiles: result.data.mobiles.map((item) => ({ ...item, type: "mobile" })),
      audits: result.data.audits
    });
  };

  useEffect(() => {
    loadItems().catch((error) => setMessage(error.message));
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");

    try {
      await apiClient.request("/staff/items", {
        method: "POST",
        headers: authHeaders,
        body: JSON.stringify({
          ...form,
          price: Number(form.price),
          stock: Number(form.stock)
        })
      });
      setForm(defaultForm);
      setMessage("Them mat hang thanh cong.");
      await loadItems();
    } catch (error) {
      setMessage(error.message);
    }
  };

  const handleUpdate = async (item) => {
    setLoadingId(`${item.type}-${item.id}`);
    try {
      await apiClient.request(`/staff/items/${item.id}`, {
        method: "PUT",
        headers: authHeaders,
        body: JSON.stringify({
          type: item.type,
          name: item.name,
          brand: item.brand,
          price: item.price + 10,
          stock: item.stock,
          description: item.description,
          specs: item.specs
        })
      });
      setMessage(`Da cap nhat ${item.name}, tang gia them 10 USD de demo.`);
      await loadItems();
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoadingId("");
    }
  };

  const normalizedItems = [
    ...items.laptops.map((item) => ({ ...item, type: "laptop" })),
    ...items.mobiles.map((item) => ({ ...item, type: "mobile" }))
  ];

  return (
    <div className="shell dashboard-shell">
      <Header
        title="Staff Admin Dashboard"
        actions={
          <button className="secondary-btn" type="button" onClick={() => logout("staff")}>
            Logout
          </button>
        }
      />

      <div className="two-column">
        <form className="list-card" onSubmit={handleSubmit}>
          <h2>Them Mat Hang</h2>
          <label>
            Item Type
            <select
              value={form.type}
              onChange={(event) => setForm({ ...form, type: event.target.value })}
            >
              <option value="laptop">Laptop</option>
              <option value="mobile">Mobile</option>
            </select>
          </label>
          <label>
            Name
            <input
              value={form.name}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
            />
          </label>
          <label>
            Brand
            <input
              value={form.brand}
              onChange={(event) => setForm({ ...form, brand: event.target.value })}
            />
          </label>
          <label>
            Price
            <input
              type="number"
              value={form.price}
              onChange={(event) => setForm({ ...form, price: event.target.value })}
            />
          </label>
          <label>
            Stock
            <input
              type="number"
              value={form.stock}
              onChange={(event) => setForm({ ...form, stock: event.target.value })}
            />
          </label>
          <label>
            Description
            <textarea
              value={form.description}
              onChange={(event) => setForm({ ...form, description: event.target.value })}
            />
          </label>
          <label>
            Specs
            <textarea
              value={form.specs}
              onChange={(event) => setForm({ ...form, specs: event.target.value })}
            />
          </label>
          <button className="primary-btn" type="submit">
            Add Item
          </button>
        </form>

        <div className="list-card">
          <h2>Danh Sach Mat Hang</h2>
          {message ? <p className="status-text">{message}</p> : null}
          {normalizedItems.map((item) => (
            <div className="list-row" key={`${item.type}-${item.id}`}>
              <div>
                <strong>
                  {item.name} ({item.type})
                </strong>
                <p>
                  {item.brand} | ${item.price} | Stock: {item.stock}
                </p>
              </div>
              <button
                className="secondary-btn"
                type="button"
                onClick={() => handleUpdate(item)}
              >
                {loadingId === `${item.type}-${item.id}` ? "Updating..." : "Quick Update"}
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="list-card">
        <h2>Audit Logs</h2>
        {items.audits?.map((audit) => (
          <div className="list-row" key={audit.id}>
            <div>
              <strong>{audit.action}</strong>
              <p>
                {audit.itemType} #{audit.itemId} - {audit.itemName}
              </p>
            </div>
            <span>{new Date(audit.createdAt).toLocaleString()}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default StaffDashboardPage;

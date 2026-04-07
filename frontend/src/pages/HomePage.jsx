import { Link } from "react-router-dom";

function HomePage() {
  return (
    <div className="shell hero-shell">
      <div className="hero-card">
        <p className="eyebrow">Microservices Demo</p>
        <h1>Kiemtra01 Store</h1>
        <p>
          Demo he thong gom API Gateway, 5 microservice (Customer, Staff, Laptop, Mobile, Clothes), JWT auth va frontend React
          tach rieng cho customer va staff.
        </p>
        <div className="hero-actions">
          <Link className="primary-btn" to="/customer/login">
            Customer Login
          </Link>
          <Link className="secondary-btn" to="/staff/login">
            Staff Login
          </Link>
        </div>
      </div>
    </div>
  );
}

export default HomePage;

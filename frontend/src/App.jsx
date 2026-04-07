import { Navigate, Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import CustomerLoginPage from "./pages/CustomerLoginPage";
import StaffLoginPage from "./pages/StaffLoginPage";
import CustomerDashboardPage from "./pages/CustomerDashboardPage";
import CartPage from "./pages/CartPage";
import StaffDashboardPage from "./pages/StaffDashboardPage";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/customer/login" element={<CustomerLoginPage />} />
      <Route path="/staff/login" element={<StaffLoginPage />} />
      <Route
        path="/customer/dashboard"
        element={
          <ProtectedRoute role="customer">
            <CustomerDashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/customer/cart"
        element={
          <ProtectedRoute role="customer">
            <CartPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/staff/dashboard"
        element={
          <ProtectedRoute role="staff">
            <StaffDashboardPage />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;

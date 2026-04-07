import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);

const CUSTOMER_KEY = "kiemtra01_customer_auth";
const STAFF_KEY = "kiemtra01_staff_auth";

function readStorage(key) {
  const raw = localStorage.getItem(key);
  return raw ? JSON.parse(raw) : null;
}

export function AuthProvider({ children }) {
  const [customerAuth, setCustomerAuth] = useState(null);
  const [staffAuth, setStaffAuth] = useState(null);

  useEffect(() => {
    setCustomerAuth(readStorage(CUSTOMER_KEY));
    setStaffAuth(readStorage(STAFF_KEY));
  }, []);

  const login = (role, payload) => {
    const key = role === "customer" ? CUSTOMER_KEY : STAFF_KEY;
    localStorage.setItem(key, JSON.stringify(payload));

    if (role === "customer") {
      setCustomerAuth(payload);
    } else {
      setStaffAuth(payload);
    }
  };

  const logout = (role) => {
    const key = role === "customer" ? CUSTOMER_KEY : STAFF_KEY;
    localStorage.removeItem(key);

    if (role === "customer") {
      setCustomerAuth(null);
    } else {
      setStaffAuth(null);
    }
  };

  return (
    <AuthContext.Provider value={{ customerAuth, staffAuth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import api from "../services/api.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("mda_token");
    if (!token) {
      setLoading(false);
      return;
    }

    api
      .get("/auth/me")
      .then((response) => setUser(response.data.user))
      .catch(() => localStorage.removeItem("mda_token"))
      .finally(() => setLoading(false));
  }, []);

  async function signup(payload) {
    const response = await api.post("/auth/signup", payload);
    localStorage.setItem("mda_token", response.data.token);
    setUser(response.data.user);
  }

  async function login(payload) {
    const response = await api.post("/auth/login", payload);
    localStorage.setItem("mda_token", response.data.token);
    setUser(response.data.user);
  }

  function logout() {
    localStorage.removeItem("mda_token");
    setUser(null);
  }

  const value = useMemo(() => ({ user, setUser, loading, signup, login, logout }), [user, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}

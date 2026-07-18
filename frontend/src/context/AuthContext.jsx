import { createContext, useContext, useMemo, useState, useCallback } from "react";
import { loadJSON, saveJSON } from "../utils/storage";

const AuthContext = createContext(null);

const USERS_KEY = "neet_master_users";
const SESSION_KEY = "neet_master_session";

/**
 * Demo auth using localStorage.
 * Later this will call Spring Boot JWT APIs.
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => loadJSON(SESSION_KEY, null));

  const register = useCallback(({ name, email, password }) => {
    const users = loadJSON(USERS_KEY, []);
    if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      return { ok: false, error: "An account with this email already exists." };
    }
    const newUser = {
      id: `u_${Date.now()}`,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password, // demo only — backend will hash passwords
      role: email.toLowerCase() === "admin@neetmaster.com" ? "ADMIN" : "STUDENT",
      createdAt: new Date().toISOString(),
    };
    users.push(newUser);
    saveJSON(USERS_KEY, users);
    const session = { id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role };
    saveJSON(SESSION_KEY, session);
    setUser(session);
    return { ok: true };
  }, []);

  const login = useCallback(({ email, password }) => {
    const users = loadJSON(USERS_KEY, []);
    const found = users.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
    );
    if (!found) {
      return { ok: false, error: "Invalid email or password." };
    }
    const session = { id: found.id, name: found.name, email: found.email, role: found.role };
    saveJSON(SESSION_KEY, session);
    setUser(session);
    return { ok: true };
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(SESSION_KEY);
    setUser(null);
  }, []);

  const updateProfile = useCallback((updates) => {
    if (!user) return;
    const users = loadJSON(USERS_KEY, []);
    const idx = users.findIndex((u) => u.id === user.id);
    if (idx === -1) return;
    users[idx] = { ...users[idx], ...updates };
    saveJSON(USERS_KEY, users);
    const session = {
      id: users[idx].id,
      name: users[idx].name,
      email: users[idx].email,
      role: users[idx].role,
    };
    saveJSON(SESSION_KEY, session);
    setUser(session);
  }, [user]);

  const value = useMemo(
    () => ({ user, isAuthenticated: !!user, register, login, logout, updateProfile }),
    [user, register, login, logout, updateProfile]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

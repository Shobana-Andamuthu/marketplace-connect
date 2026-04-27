import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { User } from "@/data/mockData";
import { users } from "@/data/mockData";

type AuthCtx = {
  user: User | null;
  login: (email: string, _password: string, role?: User["role"]) => Promise<User>;
  register: (data: { name: string; email: string; role: User["role"]; company?: string }) => Promise<User>;
  logout: () => void;
};

const Ctx = createContext<AuthCtx | undefined>(undefined);
const STORAGE = "b2b.auth.user";

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE);
    if (raw) setUser(JSON.parse(raw));
  }, []);

  const login: AuthCtx["login"] = async (email, _password, role) => {
    // Demo: match by email if available, otherwise create one with chosen role.
    const found = users.find((u) => u.email === email);
    const u: User = found || {
      id: `u${Date.now()}`,
      name: email.split("@")[0],
      email,
      role: role || "buyer",
    };
    localStorage.setItem(STORAGE, JSON.stringify(u));
    setUser(u);
    return u;
  };

  const register: AuthCtx["register"] = async (data) => {
    const u: User = { id: `u${Date.now()}`, ...data };
    localStorage.setItem(STORAGE, JSON.stringify(u));
    setUser(u);
    return u;
  };

  const logout = () => {
    localStorage.removeItem(STORAGE);
    setUser(null);
  };

  const value = useMemo(() => ({ user, login, register, logout }), [user]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
};

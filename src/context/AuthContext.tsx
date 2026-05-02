import { createContext, useContext, useEffect, useMemo, useState, type Context, type ReactNode } from "react";
import type { User } from "@/data/mockData";

type AuthCtx = {
  user: User | null;
  /** Frontend-only login. Persists to localStorage. */
  loginWithMobile: (mobile: string, role?: User["role"]) => Promise<User>;
  register: (data: { name: string; mobile?: string; email?: string; role: User["role"]; company?: string }) => Promise<User>;
  logout: () => void;
};

// Persist context across HMR reloads to avoid "useAuth must be used inside AuthProvider"
const globalKey = "__gomart_auth_ctx__";
const Ctx: React.Context<AuthCtx | undefined> =
  (globalThis as any)[globalKey] ||
  ((globalThis as any)[globalKey] = createContext<AuthCtx | undefined>(undefined));
const STORAGE = "gomart.auth.user";

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE);
      if (raw) setUser(JSON.parse(raw));
    } catch { /* ignore */ }
  }, []);

  const loginWithMobile: AuthCtx["loginWithMobile"] = async (mobile, role = "buyer") => {
    const u: User = {
      id: `u_${mobile}`,
      name: `User ${mobile.slice(-4)}`,
      email: `${mobile}@gomart.in`,
      role,
    };
    localStorage.setItem(STORAGE, JSON.stringify(u));
    setUser(u);
    return u;
  };

  const register: AuthCtx["register"] = async (data) => {
    const u: User = {
      id: `u_${Date.now()}`,
      name: data.name,
      email: data.email || `${data.mobile || Date.now()}@gomart.in`,
      role: data.role,
      company: data.company,
    };
    localStorage.setItem(STORAGE, JSON.stringify(u));
    setUser(u);
    return u;
  };

  const logout = () => {
    localStorage.removeItem(STORAGE);
    setUser(null);
  };

  const value = useMemo(() => ({ user, loginWithMobile, register, logout }), [user]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
};

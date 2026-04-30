import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { Navbar } from "./Navbar";
import { LayoutDashboard, Package, MessageSquare, Users, ShieldCheck, Heart, FileText, ChevronLeft, Globe, BarChart, Settings, UserCircle, FolderTree, Bell } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";

type Item = { to: string; label: string; icon: any };

const itemsByRole: Record<string, Item[]> = {
  exporter: [
    { to: "/exporter", label: "Dashboard", icon: LayoutDashboard },
    { to: "/exporter/leads", label: "Lead Management", icon: FileText },
    { to: "/exporter/products", label: "Export Products", icon: Package },
    { to: "/exporter/profile", label: "Profile & Verification", icon: ShieldCheck },
  ],
  seller: [
    { to: "/seller", label: "Overview", icon: LayoutDashboard },
    { to: "/seller/products", label: "My Products", icon: Package },
    { to: "/seller/leads", label: "Leads / Orders", icon: FileText },
    { to: "/seller/messages", label: "Messages", icon: MessageSquare },
    { to: "/seller/analytics", label: "Analytics", icon: BarChart },
    { to: "/seller/profile", label: "Profile Settings", icon: Settings },
  ],
  buyer: [
    { to: "/buyer", label: "Overview", icon: LayoutDashboard },
    { to: "/buyer/interested", label: "Interested Products", icon: Heart },
    { to: "/buyer/inquiries", label: "My Inquiries", icon: FileText },
    { to: "/buyer/messages", label: "Messages", icon: MessageSquare },
  ],
  admin: [
    { to: "/admin", label: "Dashboard", icon: LayoutDashboard },
    { to: "/admin/users", label: "User Management", icon: Users },
    { to: "/admin/products", label: "Product Management", icon: Package },
    { to: "/admin/categories", label: "Categories", icon: FolderTree },
    { to: "/admin/leads", label: "Leads / Inquiries", icon: ShieldCheck },
    { to: "/admin/reports", label: "Reports", icon: BarChart },
  ],
};

export const DashboardLayout = ({ role }: { role: "seller" | "buyer" | "admin" | "exporter" }) => {
  const items = itemsByRole[role];
  const [collapsed, setCollapsed] = useState(false);
  const { user } = useAuth();
  const nav = useNavigate();

  // Soft guard: if not logged in, allow demo browsing but show CTA.
  if (!user) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 grid place-items-center p-8">
          <div className="max-w-md text-center bg-card border rounded-lg p-8 shadow-md">
            <h2 className="text-xl font-semibold mb-2">Sign in required</h2>
            <p className="text-muted-foreground mb-4">Please log in to access the {role} dashboard.</p>
            <Button onClick={() => nav("/login")} className="bg-accent text-accent-foreground hover:bg-accent/90">Go to Login</Button>
          </div>
        </div>
      </div>
    );
  }

  // Role guard: exporter dashboard is restricted to exporter & admin only.
  // Other dashboards: enforce role match (admins can access all).
  const allowed =
    user.role === "admin" ||
    user.role === role ||
    (role === "exporter" && user.role === "exporter");

  if (!allowed) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 grid place-items-center p-8">
          <div className="max-w-md text-center bg-card border rounded-lg p-8 shadow-md">
            <div className="w-12 h-12 rounded-full bg-destructive/10 text-destructive grid place-items-center mx-auto mb-3">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h2 className="text-xl font-semibold mb-2">Access Restricted</h2>
            <p className="text-muted-foreground mb-1 text-sm">
              The <span className="capitalize font-semibold">{role}</span> dashboard is only available to authorized {role} accounts.
            </p>
            <p className="text-xs text-muted-foreground mb-4">
              You are signed in as <span className="capitalize font-semibold">{user.role}</span>.
            </p>
            <div className="flex gap-2 justify-center">
              <Button variant="outline" onClick={() => nav("/")}>Back to Home</Button>
              <Button onClick={() => nav(user.role === "seller" ? "/seller" : user.role === "admin" ? "/admin" : "/buyer")} className="bg-accent text-accent-foreground hover:bg-accent/90">
                Go to My Dashboard
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }


  return (
    <div className="min-h-screen flex flex-col bg-muted/30">
      <Navbar />
      <div className="flex-1 flex w-full">
        <aside className={cn("bg-sidebar text-sidebar-foreground transition-all duration-300 shrink-0", collapsed ? "w-16" : "w-60")}>
          <div className="p-3 flex items-center justify-between">
            {!collapsed && <span className="text-xs uppercase tracking-wider text-sidebar-foreground/60 px-2 capitalize">{role} Panel</span>}
            <Button variant="ghost" size="icon" onClick={() => setCollapsed(!collapsed)} className="text-sidebar-foreground hover:bg-sidebar-accent">
              <ChevronLeft className={cn("h-4 w-4 transition-transform", collapsed && "rotate-180")} />
            </Button>
          </div>
          <nav className="px-2 space-y-1">
            {items.map((it) => (
              <NavLink
                key={it.to}
                to={it.to}
                end
                className={({ isActive }) =>
                  cn("flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors",
                    isActive ? "bg-sidebar-primary text-sidebar-primary-foreground font-medium" : "hover:bg-sidebar-accent text-sidebar-foreground/90")
                }
              >
                <it.icon className="h-4 w-4 shrink-0" />
                {!collapsed && <span>{it.label}</span>}
              </NavLink>
            ))}
          </nav>
        </aside>
        <main className="flex-1 p-4 sm:p-6 lg:p-8 min-w-0"><Outlet /></main>
      </div>
    </div>
  );
};

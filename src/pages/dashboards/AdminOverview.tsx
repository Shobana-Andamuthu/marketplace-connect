import { useEffect, useState } from "react";
import { LeadService, ProductService, UserService } from "@/services/api";
import type { Lead, Product, User } from "@/data/mockData";
import { StatCard } from "@/components/StatCard";
import { Loader } from "@/components/Loader";
import { Users, Package, FileText, ShieldAlert } from "lucide-react";

const AdminOverview = () => {
  const [stats, setStats] = useState({ users: 0, products: 0, leads: 0 });
  const [recent, setRecent] = useState<{ products: Product[]; users: User[]; leads: Lead[] }>({ products: [], users: [], leads: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([UserService.list(), ProductService.list(), LeadService.list()])
      .then(([u, p, l]) => {
        setStats({ users: u.length, products: p.length, leads: l.length });
        setRecent({ users: u, products: p.slice(0, 5), leads: l.slice(0, 5) });
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <p className="text-muted-foreground text-sm">Platform overview & moderation</p>
      </div>
      <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
        <StatCard icon={Users} label="Total Users" value={stats.users} accent />
        <StatCard icon={Package} label="Total Products" value={stats.products} />
        <StatCard icon={FileText} label="Total Leads" value={stats.leads} />
        <StatCard icon={ShieldAlert} label="Pending Reviews" value={2} />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-card border border-border rounded-lg p-5">
          <h2 className="font-semibold mb-4">Recent Users</h2>
          <div className="space-y-3">
            {recent.users.map((u) => (
              <div key={u.id} className="flex items-center justify-between pb-3 border-b border-border last:border-0">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground grid place-items-center text-xs font-semibold">{u.name[0]}</div>
                  <div className="min-w-0">
                    <div className="text-sm font-medium truncate">{u.name}</div>
                    <div className="text-xs text-muted-foreground truncate">{u.email}</div>
                  </div>
                </div>
                <span className="text-xs capitalize px-2 py-0.5 rounded bg-muted">{u.role}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-card border border-border rounded-lg p-5">
          <h2 className="font-semibold mb-4">Recent Leads</h2>
          <div className="space-y-3">
            {recent.leads.map((l) => (
              <div key={l.id} className="flex items-center justify-between pb-3 border-b border-border last:border-0">
                <div className="min-w-0">
                  <div className="text-sm font-medium truncate">{l.buyerName}</div>
                  <div className="text-xs text-muted-foreground truncate">{l.buyerCompany} · Qty {l.qty}</div>
                </div>
                <span className="text-xs text-muted-foreground">{l.createdAt}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminOverview;

import { useEffect, useState } from "react";
import { LeadService, ProductService, UserService } from "@/services/api";
import type { Lead, Product, User } from "@/data/mockData";
import { Loader } from "@/components/Loader";
import { Users, Package, FileText, ShieldAlert, BarChart3, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AdminOverview() {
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

  const statCards = [
    { label: "Total Users", value: stats.users, icon: Users, color: "text-[#FF7A00]", bg: "bg-[#FF7A00]/10", trend: "+12%" },
    { label: "Active Products", value: stats.products, icon: Package, color: "text-blue-500", bg: "bg-blue-500/10", trend: "+5%" },
    { label: "Platform Leads", value: stats.leads, icon: FileText, color: "text-emerald-500", bg: "bg-emerald-500/10", trend: "+18%" },
    { label: "Pending Approvals", value: 4, icon: ShieldAlert, color: "text-red-500", bg: "bg-red-500/10", trend: "Action Req" },
  ];

  return (
    <div className="space-y-6 animate-fade-in pb-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-slate-900 to-slate-800 p-6 rounded-xl shadow-lg text-white">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2"><BarChart3 className="w-6 h-6 text-accent" /> Platform Overview</h1>
          <p className="opacity-80 text-sm mt-1">Monitor users, products, and global marketplace health.</p>
        </div>
        <div className="bg-white/10 px-4 py-2 rounded-lg backdrop-blur-sm border border-white/20">
          <p className="text-xs opacity-80 font-medium">Marketplace Status</p>
          <div className="flex items-center gap-2 mt-1">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            <span className="text-sm font-bold">All Systems Operational</span>
          </div>
        </div>
      </div>

      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((s, i) => (
          <Card key={i} className="border-border/50 shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className={`w-12 h-12 rounded-full grid place-items-center shrink-0 ${s.bg} ${s.color}`}>
                  <s.icon className="w-5 h-5" />
                </div>
                <span className={`text-xs font-bold px-2 py-1 rounded bg-muted ${i === 3 ? "text-red-600 bg-red-50" : "text-emerald-600 bg-emerald-50"}`}>
                  {s.trend}
                </span>
              </div>
              <div className="mt-4">
                <p className="text-sm font-medium text-muted-foreground">{s.label}</p>
                <h3 className="text-3xl font-extrabold text-foreground mt-1">{s.value}</h3>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="border-border/50 shadow-sm">
          <CardHeader className="bg-muted/20 border-b pb-4 flex flex-row items-center justify-between">
            <CardTitle className="text-lg">Recent Users</CardTitle>
            <Users className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-border/50">
              {recent.users.map((u) => (
                <div key={u.id} className="flex items-center justify-between p-4 hover:bg-muted/20 transition-colors">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-full bg-primary/10 text-primary grid place-items-center text-sm font-bold">
                      {u.name.substring(0, 2).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold truncate text-foreground">{u.name}</div>
                      <div className="text-xs text-muted-foreground truncate">{u.company || u.email}</div>
                    </div>
                  </div>
                  <span className={`text-xs font-bold uppercase tracking-wider px-2 py-1 rounded ${
                    u.role === 'admin' ? 'bg-red-100 text-red-700' : 
                    u.role === 'exporter' ? 'bg-purple-100 text-purple-700' :
                    u.role === 'seller' ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-700'
                  }`}>
                    {u.role}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50 shadow-sm">
          <CardHeader className="bg-muted/20 border-b pb-4 flex flex-row items-center justify-between">
            <CardTitle className="text-lg">Recent Platform Leads</CardTitle>
            <TrendingUp className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-border/50">
              {recent.leads.map((l) => (
                <div key={l.id} className="p-4 hover:bg-muted/20 transition-colors flex justify-between items-center">
                  <div className="min-w-0 flex-1 pr-4">
                    <div className="text-sm font-semibold truncate">{l.buyerName}</div>
                    <div className="text-xs text-muted-foreground truncate mt-0.5">{l.buyerCompany || 'Individual'} • Qty: {l.qty}</div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-xs text-muted-foreground mb-1">{new Date(l.createdAt).toLocaleDateString()}</div>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-amber-100 text-amber-700">
                      {l.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

import { useEffect, useState } from "react";
import { LeadService, ProductService } from "@/services/api";
import type { Lead, Product } from "@/data/mockData";
import { StatCard } from "@/components/StatCard";
import { Loader } from "@/components/Loader";
import { Package, FileText, Eye, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";

const SellerOverview = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([ProductService.bySeller("s1"), LeadService.bySeller("s1")])
      .then(([p, l]) => { setProducts(p); setLeads(l); })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold">Seller Dashboard</h1>
        <p className="text-muted-foreground text-sm">Overview of your store performance</p>
      </div>

      <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
        <StatCard icon={Package} label="Active Products" value={products.length} trend="+2 this week" />
        <StatCard icon={FileText} label="New Leads" value={leads.filter(l => l.status === "new").length} accent />
        <StatCard icon={Eye} label="Profile Views" value="1,284" trend="+12% vs last week" />
        <StatCard icon={TrendingUp} label="Conversion" value="8.4%" trend="+0.6%" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-card border border-border rounded-lg p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold">Recent Leads</h2>
            <Link to="/seller/leads" className="text-sm text-primary hover:underline">View all</Link>
          </div>
          <div className="space-y-3">
            {leads.slice(0, 4).map((l) => {
              const p = products.find((p) => p.id === l.productId);
              return (
                <div key={l.id} className="flex items-start justify-between gap-3 pb-3 border-b border-border last:border-0">
                  <div className="min-w-0">
                    <div className="text-sm font-medium truncate">{l.buyerName} <span className="text-muted-foreground">— {l.buyerCompany}</span></div>
                    <div className="text-xs text-muted-foreground truncate">{p?.name || "—"} · Qty {l.qty}</div>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded font-medium ${
                    l.status === "new" ? "bg-accent-soft text-accent-foreground" :
                    l.status === "responded" ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
                  }`}>{l.status}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-5">
          <h2 className="font-semibold mb-4">Top Products</h2>
          <div className="space-y-3">
            {products.slice(0, 4).map((p) => (
              <div key={p.id} className="flex items-center gap-3 pb-3 border-b border-border last:border-0">
                <img src={p.image} alt={p.name} className="w-12 h-12 rounded object-cover" />
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-medium truncate">{p.name}</div>
                  <div className="text-xs text-muted-foreground">₹{p.price.toLocaleString("en-IN")} / {p.unit}</div>
                </div>
                <span className="text-xs text-success">{p.rating}★</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellerOverview;

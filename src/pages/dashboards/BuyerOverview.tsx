import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { LeadService, ProductService } from "@/services/api";
import type { Lead, Product } from "@/data/mockData";
import { StatCard } from "@/components/StatCard";
import { Loader } from "@/components/Loader";
import { Heart, FileText, MessageSquare, Eye } from "lucide-react";

const BuyerOverview = () => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([LeadService.byBuyer("u1"), ProductService.list()])
      .then(([l, p]) => { setLeads(l); setProducts(p); })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold">Buyer Dashboard</h1>
        <p className="text-muted-foreground text-sm">Track your sourcing activity</p>
      </div>
      <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
        <StatCard icon={FileText} label="Active Inquiries" value={leads.filter(l => l.status !== "closed").length} accent />
        <StatCard icon={Heart} label="Saved Products" value={6} />
        <StatCard icon={MessageSquare} label="Conversations" value={3} />
        <StatCard icon={Eye} label="Recently Viewed" value={14} />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-card border border-border rounded-lg p-5">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-semibold">My Inquiries</h2>
            <Link to="/buyer/inquiries" className="text-sm text-primary hover:underline">View all</Link>
          </div>
          <div className="space-y-3">
            {leads.slice(0, 4).map((l) => {
              const p = products.find(p => p.id === l.productId);
              return (
                <div key={l.id} className="flex justify-between items-center pb-3 border-b border-border last:border-0">
                  <div className="min-w-0">
                    <div className="text-sm font-medium truncate">{p?.name || "—"}</div>
                    <div className="text-xs text-muted-foreground">{l.createdAt} · Qty {l.qty}</div>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded ${
                    l.status === "new" ? "bg-accent-soft text-accent-foreground" :
                    l.status === "responded" ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
                  }`}>{l.status}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-5">
          <h2 className="font-semibold mb-4">Recommended for You</h2>
          <div className="space-y-3">
            {products.slice(0, 4).map((p) => (
              <Link to={`/products/${p.id}`} key={p.id} className="flex items-center gap-3 pb-3 border-b border-border last:border-0 hover:text-primary">
                <img src={p.image} alt={p.name} className="w-12 h-12 rounded object-cover" />
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-medium truncate">{p.name}</div>
                  <div className="text-xs text-muted-foreground">₹{p.price.toLocaleString("en-IN")} · {p.location}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BuyerOverview;

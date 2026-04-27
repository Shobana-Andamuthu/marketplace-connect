import { useEffect, useState } from "react";
import { LeadService, ProductService } from "@/services/api";
import type { Lead, Product } from "@/data/mockData";
import { Loader } from "@/components/Loader";

const AdminLeads = () => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([LeadService.list(), ProductService.list()])
      .then(([l, p]) => { setLeads(l); setProducts(p); })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold">All Platform Leads</h1>
        <p className="text-muted-foreground text-sm">{leads.length} total inquiries</p>
      </div>
      <div className="bg-card border border-border rounded-lg overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 text-xs uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="text-left p-3">Buyer</th>
              <th className="text-left p-3">Company</th>
              <th className="text-left p-3">Product</th>
              <th className="text-left p-3">Qty</th>
              <th className="text-left p-3">Date</th>
              <th className="text-left p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((l) => {
              const p = products.find((x) => x.id === l.productId);
              return (
                <tr key={l.id} className="border-t border-border hover:bg-muted/30">
                  <td className="p-3 font-medium">{l.buyerName}</td>
                  <td className="p-3 text-muted-foreground">{l.buyerCompany}</td>
                  <td className="p-3 truncate max-w-xs">{p?.name || "—"}</td>
                  <td className="p-3">{l.qty}</td>
                  <td className="p-3 text-muted-foreground">{l.createdAt}</td>
                  <td className="p-3">
                    <span className={`text-xs px-2 py-0.5 rounded font-medium ${
                      l.status === "new" ? "bg-accent-soft text-accent-foreground" :
                      l.status === "responded" ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
                    }`}>{l.status}</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminLeads;

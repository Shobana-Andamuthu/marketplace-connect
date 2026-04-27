import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { LeadService, ProductService } from "@/services/api";
import type { Lead, Product } from "@/data/mockData";
import { Loader } from "@/components/Loader";
import { EmptyState } from "@/components/EmptyState";
import { FileText } from "lucide-react";

const BuyerInquiries = () => {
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
        <h1 className="text-2xl font-bold">My Inquiries</h1>
        <p className="text-muted-foreground text-sm">Track all your sent inquiries</p>
      </div>

      {leads.length === 0 ? (
        <EmptyState icon={FileText} title="No inquiries yet" description="Send your first inquiry from any product page." />
      ) : (
        <div className="bg-card border border-border rounded-lg overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="text-left p-3">Product</th>
                <th className="text-left p-3">Qty</th>
                <th className="text-left p-3">Sent on</th>
                <th className="text-left p-3">Status</th>
                <th className="text-right p-3"></th>
              </tr>
            </thead>
            <tbody>
              {leads.map((l) => {
                const p = products.find((p) => p.id === l.productId);
                return (
                  <tr key={l.id} className="border-t border-border hover:bg-muted/30">
                    <td className="p-3">
                      <div className="flex items-center gap-3 min-w-0">
                        {p && <img src={p.image} alt="" className="w-10 h-10 rounded object-cover" />}
                        <span className="font-medium truncate max-w-xs">{p?.name || "—"}</span>
                      </div>
                    </td>
                    <td className="p-3">{l.qty}</td>
                    <td className="p-3 text-muted-foreground">{l.createdAt}</td>
                    <td className="p-3">
                      <span className={`text-xs px-2 py-0.5 rounded font-medium ${
                        l.status === "new" ? "bg-accent-soft text-accent-foreground" :
                        l.status === "responded" ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
                      }`}>{l.status}</span>
                    </td>
                    <td className="p-3 text-right">
                      {p && <Link to={`/products/${p.id}`} className="text-primary text-sm hover:underline">View</Link>}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default BuyerInquiries;

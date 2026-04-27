import { useEffect, useState } from "react";
import { LeadService, ProductService } from "@/services/api";
import type { Lead, Product } from "@/data/mockData";
import { Loader } from "@/components/Loader";
import { EmptyState } from "@/components/EmptyState";
import { Button } from "@/components/ui/button";
import { FileText, Mail, Phone } from "lucide-react";

const SellerLeads = () => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | Lead["status"]>("all");

  useEffect(() => {
    Promise.all([LeadService.bySeller("s1"), ProductService.list()])
      .then(([l, p]) => { setLeads(l); setProducts(p); })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;

  const visible = filter === "all" ? leads : leads.filter((l) => l.status === filter);

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold">Leads & Inquiries</h1>
        <p className="text-muted-foreground text-sm">Buyers interested in your products</p>
      </div>

      <div className="flex gap-2 flex-wrap">
        {(["all", "new", "responded", "closed"] as const).map((s) => (
          <Button key={s} size="sm" variant={filter === s ? "default" : "outline"} onClick={() => setFilter(s)} className="capitalize">
            {s} {s !== "all" && `(${leads.filter((l) => l.status === s).length})`}
          </Button>
        ))}
      </div>

      {visible.length === 0 ? (
        <EmptyState icon={FileText} title="No leads in this view" description="As buyers send inquiries they will appear here." />
      ) : (
        <div className="grid gap-4">
          {visible.map((l) => {
            const p = products.find((p) => p.id === l.productId);
            return (
              <div key={l.id} className="bg-card border border-border rounded-lg p-5 hover:shadow-md transition-shadow">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold">{l.buyerName}</span>
                      <span className="text-xs text-muted-foreground">— {l.buyerCompany}</span>
                      <span className={`text-xs px-2 py-0.5 rounded font-medium ${
                        l.status === "new" ? "bg-accent-soft text-accent-foreground" :
                        l.status === "responded" ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
                      }`}>{l.status}</span>
                    </div>
                    <div className="text-sm text-muted-foreground mb-2">{l.createdAt}</div>
                    <div className="bg-muted/50 rounded p-3 text-sm">{l.message}</div>
                    {p && (
                      <div className="flex items-center gap-2 mt-3 text-sm">
                        <img src={p.image} alt="" className="w-8 h-8 rounded object-cover" />
                        <span className="font-medium">{p.name}</span>
                        <span className="text-muted-foreground">· Qty {l.qty}</span>
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col gap-2 shrink-0">
                    <Button size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90"><Mail className="h-4 w-4 mr-1" />Reply</Button>
                    <Button size="sm" variant="outline"><Phone className="h-4 w-4 mr-1" />Call</Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default SellerLeads;

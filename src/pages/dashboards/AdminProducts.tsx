import { useEffect, useState } from "react";
import { ProductService } from "@/services/api";
import type { Product } from "@/data/mockData";
import { Loader } from "@/components/Loader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Trash2, Search, CheckCircle, XCircle, Pencil } from "lucide-react";
import { toast } from "@/hooks/use-toast";

export default function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    ProductService.list().then(setProducts).finally(() => setLoading(false));
  }, []);

  const remove = async (id: string) => {
    if (!confirm("Are you sure you want to delete this product?")) return;
    await ProductService.remove(id);
    setProducts((cur) => cur.filter((p) => p.id !== id));
    toast({ title: "Product deleted" });
  };

  const updateStatus = (id: string, action: 'approve' | 'reject') => {
    toast({ title: `Product ${action}d successfully` });
    // In a real app we'd dispatch this to the backend
  };

  const filtered = products.filter((p) => p.name.toLowerCase().includes(q.toLowerCase()));

  if (loading) return <Loader />;

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Product Management</h1>
          <p className="text-muted-foreground text-sm">Review, approve, reject, or edit marketplace listings.</p>
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products..." className="pl-9 bg-card" />
        </div>
      </div>

      <div className="bg-card border border-border/50 rounded-xl overflow-x-auto shadow-sm">
        <table className="w-full text-sm">
          <thead className="bg-muted/40 text-xs uppercase tracking-wider text-muted-foreground border-b border-border/50">
            <tr>
              <th className="text-left p-4 font-medium">Product Listing</th>
              <th className="text-left p-4 font-medium">Pricing</th>
              <th className="text-left p-4 font-medium">Seller ID</th>
              <th className="text-center p-4 font-medium">Moderation Status</th>
              <th className="text-right p-4 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/50">
            {filtered.map((p) => {
              // Mock moderation status based on ID trailing digit
              const isPending = p.id.endsWith('1') || p.id.endsWith('5');
              
              return (
                <tr key={p.id} className="hover:bg-muted/20 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3 min-w-0">
                      <img src={p.image} alt={p.name} className="w-12 h-12 rounded object-cover border" />
                      <div className="min-w-0">
                        <p className="font-semibold truncate max-w-[200px] xl:max-w-xs">{p.name}</p>
                        <p className="text-xs text-muted-foreground mt-0.5 uppercase">{p.categoryId}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <p className="font-medium text-primary">₹{p.price.toLocaleString("en-IN")}</p>
                    <p className="text-xs text-muted-foreground">per {p.unit}</p>
                  </td>
                  <td className="p-4 text-muted-foreground font-mono text-xs">{p.sellerId}</td>
                  <td className="p-4 text-center">
                    {isPending ? (
                      <Badge variant="outline" className="bg-amber-50 text-amber-600 border-amber-200">Pending Review</Badge>
                    ) : (
                      <Badge variant="outline" className="bg-emerald-50 text-emerald-600 border-emerald-200">Approved</Badge>
                    )}
                  </td>
                  <td className="p-4 text-right">
                    {isPending && (
                      <div className="flex justify-end gap-1 mb-1">
                        <Button size="icon" variant="ghost" onClick={() => updateStatus(p.id, 'approve')} className="h-7 w-7 text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50" title="Approve"><CheckCircle className="h-4 w-4" /></Button>
                        <Button size="icon" variant="ghost" onClick={() => updateStatus(p.id, 'reject')} className="h-7 w-7 text-red-600 hover:text-red-700 hover:bg-red-50" title="Reject"><XCircle className="h-4 w-4" /></Button>
                      </div>
                    )}
                    <div className="flex justify-end gap-1">
                      <Button size="sm" variant="ghost" className="h-7 text-xs px-2 text-blue-600 hover:text-blue-700 hover:bg-blue-50">Edit User List</Button>
                      <Button size="icon" variant="ghost" onClick={() => remove(p.id)} className="h-7 w-7 text-destructive hover:text-destructive hover:bg-red-50"><Trash2 className="h-3.5 w-3.5" /></Button>
                    </div>
                  </td>
                </tr>
              );
            })}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={5} className="text-center p-8 text-muted-foreground">
                  No products found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

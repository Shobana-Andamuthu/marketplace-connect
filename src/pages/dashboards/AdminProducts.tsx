import { useEffect, useState } from "react";
import { ProductService } from "@/services/api";
import type { Product } from "@/data/mockData";
import { Loader } from "@/components/Loader";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const AdminProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { ProductService.list().then(setProducts).finally(() => setLoading(false)); }, []);

  const remove = async (id: string) => {
    if (!confirm("Remove this product from the platform?")) return;
    await ProductService.remove(id);
    setProducts((c) => c.filter((p) => p.id !== id));
    toast({ title: "Product removed" });
  };

  if (loading) return <Loader />;

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold">Manage Products</h1>
        <p className="text-muted-foreground text-sm">{products.length} listings on the platform</p>
      </div>
      <div className="bg-card border border-border rounded-lg overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 text-xs uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="text-left p-3">Product</th>
              <th className="text-left p-3">Seller</th>
              <th className="text-left p-3">Price</th>
              <th className="text-left p-3">Location</th>
              <th className="text-right p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-t border-border hover:bg-muted/30">
                <td className="p-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <img src={p.image} alt="" className="w-10 h-10 rounded object-cover" />
                    <span className="font-medium truncate max-w-xs">{p.name}</span>
                  </div>
                </td>
                <td className="p-3 text-muted-foreground">{p.sellerId}</td>
                <td className="p-3">₹{p.price.toLocaleString("en-IN")}</td>
                <td className="p-3">{p.location}</td>
                <td className="p-3 text-right">
                  <Button size="icon" variant="ghost" onClick={() => remove(p.id)} className="text-destructive hover:text-destructive">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminProducts;

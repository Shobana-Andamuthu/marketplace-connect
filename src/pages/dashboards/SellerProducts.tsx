import { useEffect, useState } from "react";
import { ProductService } from "@/services/api";
import type { Product } from "@/data/mockData";
import { Loader } from "@/components/Loader";
import { EmptyState } from "@/components/EmptyState";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import { Plus, Pencil, Trash2, Package } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const blank: Partial<Product> = { name: "", price: 0, unit: "piece", moq: 1, location: "Mumbai", description: "", image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=600&q=70" };

const SellerProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Partial<Product> | null>(null);

  const load = () => {
    setLoading(true);
    ProductService.bySeller("s1").then((p) => setProducts(p)).finally(() => setLoading(false));
  };
  useEffect(load, []);

  const startNew = () => { setEditing({ ...blank }); setOpen(true); };
  const startEdit = (p: Product) => { setEditing({ ...p }); setOpen(true); };

  const save = async () => {
    if (!editing?.name) { toast({ title: "Name required", variant: "destructive" }); return; }
    if (editing.id) {
      await ProductService.update(editing.id, editing);
      setProducts((cur) => cur.map((p) => p.id === editing.id ? { ...p, ...editing } as Product : p));
      toast({ title: "Product updated" });
    } else {
      const created = await ProductService.create({ ...editing, sellerId: "s1", categoryId: "industrial", rating: 0, reviews: 0, inStock: true, tags: [] });
      setProducts((cur) => [created as Product, ...cur]);
      toast({ title: "Product added" });
    }
    setOpen(false); setEditing(null);
  };

  const remove = async (id: string) => {
    if (!confirm("Delete this product?")) return;
    await ProductService.remove(id);
    setProducts((cur) => cur.filter((p) => p.id !== id));
    toast({ title: "Product deleted" });
  };

  if (loading) return <Loader />;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">My Products</h1>
          <p className="text-muted-foreground text-sm">{products.length} listings</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button onClick={startNew} className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Plus className="h-4 w-4 mr-1" /> Add Product
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader><DialogTitle>{editing?.id ? "Edit Product" : "Add Product"}</DialogTitle></DialogHeader>
            <div className="grid gap-3 py-2">
              <div className="grid gap-1.5"><Label>Product name</Label>
                <Input value={editing?.name || ""} onChange={(e) => setEditing({ ...editing, name: e.target.value })} />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="grid gap-1.5"><Label>Price (₹)</Label>
                  <Input type="number" value={editing?.price || 0} onChange={(e) => setEditing({ ...editing, price: Number(e.target.value) })} />
                </div>
                <div className="grid gap-1.5"><Label>Unit</Label>
                  <Input value={editing?.unit || ""} onChange={(e) => setEditing({ ...editing, unit: e.target.value })} />
                </div>
                <div className="grid gap-1.5"><Label>MOQ</Label>
                  <Input type="number" value={editing?.moq || 1} onChange={(e) => setEditing({ ...editing, moq: Number(e.target.value) })} />
                </div>
              </div>
              <div className="grid gap-1.5"><Label>Location</Label>
                <Input value={editing?.location || ""} onChange={(e) => setEditing({ ...editing, location: e.target.value })} />
              </div>
              <div className="grid gap-1.5"><Label>Description</Label>
                <Textarea rows={3} value={editing?.description || ""} onChange={(e) => setEditing({ ...editing, description: e.target.value })} />
              </div>
            </div>
            <DialogFooter>
              <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
              <Button onClick={save} className="bg-accent text-accent-foreground hover:bg-accent/90">Save</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {products.length === 0 ? (
        <EmptyState icon={Package} title="No products yet" description="Start by adding your first product."
          action={<Button onClick={startNew} className="bg-accent text-accent-foreground hover:bg-accent/90">Add Product</Button>} />
      ) : (
        <div className="bg-card border border-border rounded-lg overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="text-left p-3">Product</th>
                <th className="text-left p-3">Price</th>
                <th className="text-left p-3">MOQ</th>
                <th className="text-left p-3">Location</th>
                <th className="text-left p-3">Status</th>
                <th className="text-right p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id} className="border-t border-border hover:bg-muted/30">
                  <td className="p-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <img src={p.image} alt={p.name} className="w-10 h-10 rounded object-cover" />
                      <span className="font-medium truncate max-w-xs">{p.name}</span>
                    </div>
                  </td>
                  <td className="p-3">₹{p.price.toLocaleString("en-IN")}/{p.unit}</td>
                  <td className="p-3">{p.moq}</td>
                  <td className="p-3">{p.location}</td>
                  <td className="p-3">
                    {p.inStock ? <span className="text-success text-xs font-medium">In Stock</span> : <span className="text-destructive text-xs font-medium">Out</span>}
                  </td>
                  <td className="p-3 text-right space-x-1">
                    <Button size="icon" variant="ghost" onClick={() => startEdit(p)}><Pencil className="h-4 w-4" /></Button>
                    <Button size="icon" variant="ghost" onClick={() => remove(p.id)} className="text-destructive hover:text-destructive"><Trash2 className="h-4 w-4" /></Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default SellerProducts;

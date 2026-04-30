import { useEffect, useState } from "react";
import { ProductService, CategoryService } from "@/services/api";
import { type Product, type Category } from "@/data/mockData";
import { Loader } from "@/components/Loader";
import { EmptyState } from "@/components/EmptyState";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Plus, Pencil, Trash2, Package, ArrowLeft, UploadCloud } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const blank: Partial<Product> = { 
  name: "", price: 0, unit: "piece", moq: 1, location: "Mumbai", 
  description: "", image: "", categoryId: "", inStock: true 
};

export default function SellerProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Partial<Product> | null>(null);
  const [view, setView] = useState<"list" | "form">("list");

  useEffect(() => {
    Promise.all([ProductService.bySeller("s1"), CategoryService.list()])
      .then(([p, c]) => { setProducts(p); setCategories(c); })
      .finally(() => setLoading(false));
  }, []);

  const startNew = () => { setEditing({ ...blank }); setView("form"); };
  const startEdit = (p: Product) => { setEditing({ ...p }); setView("form"); };

  const save = async () => {
    if (!editing?.name || !editing?.price || !editing?.categoryId) {
      toast({ title: "Please fill all required fields", variant: "destructive" });
      return;
    }
    
    // Auto-fill a placeholder image if not provided
    const payload = {
      ...editing,
      image: editing.image || "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=600&q=70"
    };

    if (editing.id) {
      await ProductService.update(editing.id, payload);
      setProducts((cur) => cur.map((p) => p.id === editing.id ? { ...p, ...payload } as Product : p));
      toast({ title: "Product updated successfully" });
    } else {
      const created = await ProductService.create({ ...payload, sellerId: "s1", rating: 0, reviews: 0, tags: [] });
      setProducts((cur) => [created as Product, ...cur]);
      toast({ title: "Product added successfully" });
    }
    setView("list");
    setEditing(null);
  };

  const remove = async (id: string) => {
    if (!confirm("Are you sure you want to delete this product?")) return;
    await ProductService.remove(id);
    setProducts((cur) => cur.filter((p) => p.id !== id));
    toast({ title: "Product removed" });
  };

  if (loading) return <Loader />;

  if (view === "form") {
    return (
      <div className="max-w-4xl mx-auto space-y-6 animate-fade-in pb-12">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => setView("list")}><ArrowLeft className="w-5 h-5" /></Button>
          <h1 className="text-2xl font-bold">{editing?.id ? "Edit Product" : "Add New Product"}</h1>
        </div>

        <div className="bg-card border border-border/50 rounded-xl shadow-sm p-6 space-y-8">
          <section className="space-y-4">
            <h2 className="text-lg font-semibold border-b pb-2">Basic Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2 md:col-span-2">
                <Label>Product Name <span className="text-destructive">*</span></Label>
                <Input placeholder="e.g. Industrial CNC Milling Machine" value={editing?.name || ""} onChange={(e) => setEditing({ ...editing, name: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label>Category <span className="text-destructive">*</span></Label>
                <Select value={editing?.categoryId || ""} onValueChange={(val) => setEditing({ ...editing, categoryId: val })}>
                  <SelectTrigger><SelectValue placeholder="Select Category" /></SelectTrigger>
                  <SelectContent>
                    {categories.map((c) => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Brand (Optional)</Label>
                <Input placeholder="e.g. ShaktiPro" value={editing?.brand || ""} onChange={(e) => setEditing({ ...editing, brand: e.target.value })} />
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-lg font-semibold border-b pb-2">Pricing & Inventory</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="space-y-2">
                <Label>Price (₹) <span className="text-destructive">*</span></Label>
                <Input type="number" value={editing?.price || ""} onChange={(e) => setEditing({ ...editing, price: Number(e.target.value) })} />
              </div>
              <div className="space-y-2">
                <Label>Unit</Label>
                <Input placeholder="e.g. piece, kg, box" value={editing?.unit || ""} onChange={(e) => setEditing({ ...editing, unit: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label>Minimum Order Qty (MOQ)</Label>
                <Input type="number" value={editing?.moq || ""} onChange={(e) => setEditing({ ...editing, moq: Number(e.target.value) })} />
              </div>
              <div className="space-y-2 sm:col-span-3 flex items-center justify-between border p-4 rounded-md bg-muted/20">
                <div>
                  <Label className="text-base">In Stock</Label>
                  <p className="text-sm text-muted-foreground">Toggle off if product is temporarily unavailable.</p>
                </div>
                <Switch checked={editing?.inStock} onCheckedChange={(checked) => setEditing({ ...editing, inStock: checked })} />
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-lg font-semibold border-b pb-2">Description & Details</h2>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Item Description</Label>
                <Textarea rows={4} placeholder="Detailed product specifications..." value={editing?.description || ""} onChange={(e) => setEditing({ ...editing, description: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label>Origin Location</Label>
                <Input placeholder="e.g. Mumbai, India" value={editing?.location || ""} onChange={(e) => setEditing({ ...editing, location: e.target.value })} />
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-lg font-semibold border-b pb-2">Product Images</h2>
            <div className="border-2 border-dashed border-border rounded-lg p-8 flex flex-col items-center justify-center text-center bg-muted/10">
              <UploadCloud className="w-10 h-10 text-muted-foreground mb-4" />
              <p className="font-semibold text-sm">Drag & drop product images here</p>
              <p className="text-xs text-muted-foreground mt-1 mb-4">Supported formats: JPG, PNG. Max size: 5MB</p>
              <Button variant="outline" size="sm">Browse Files</Button>
            </div>
            {/* Mocking current image display */}
            <div className="space-y-2">
              <Label>Or enter Image URL</Label>
              <Input placeholder="https://..." value={editing?.image || ""} onChange={(e) => setEditing({ ...editing, image: e.target.value })} />
            </div>
          </section>

          <div className="flex justify-end gap-3 pt-4 border-t">
            <Button variant="ghost" onClick={() => setView("list")}>Cancel</Button>
            <Button className="bg-[#FF7A00] hover:bg-[#E66A00] text-white px-8" onClick={save}>
              Save Product
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">My Products</h1>
          <p className="text-muted-foreground text-sm">Manage your listings and inventory.</p>
        </div>
        <Button onClick={startNew} className="bg-[#FF7A00] hover:bg-[#E66A00] text-white">
          <Plus className="h-4 w-4 mr-2" /> Add New Product
        </Button>
      </div>

      {products.length === 0 ? (
        <EmptyState icon={Package} title="No products yet" description="Start by adding your first product to get leads." action={<Button onClick={startNew} className="bg-accent text-accent-foreground">Add Product</Button>} />
      ) : (
        <div className="bg-card border border-border/50 rounded-lg overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/40 text-xs uppercase tracking-wider text-muted-foreground">
                <tr className="border-b border-border/50">
                  <th className="text-left p-4 font-medium">Product Name</th>
                  <th className="text-left p-4 font-medium">Price</th>
                  <th className="text-left p-4 font-medium">MOQ</th>
                  <th className="text-left p-4 font-medium">Status</th>
                  <th className="text-right p-4 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.id} className="border-b border-border/50 hover:bg-muted/20 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3 min-w-0">
                        <img src={p.image} alt={p.name} className="w-12 h-12 rounded object-cover border" />
                        <span className="font-semibold truncate max-w-sm">{p.name}</span>
                      </div>
                    </td>
                    <td className="p-4 font-medium">₹{p.price.toLocaleString("en-IN")}/{p.unit}</td>
                    <td className="p-4 text-muted-foreground">{p.moq}</td>
                    <td className="p-4">
                      {p.inStock ? 
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700"><span className="w-1.5 h-1.5 rounded-full bg-green-600"></span>In Stock</span> 
                        : 
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-red-100 text-red-700"><span className="w-1.5 h-1.5 rounded-full bg-red-600"></span>Out of Stock</span>
                      }
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex justify-end gap-2">
                        <Button size="icon" variant="ghost" onClick={() => startEdit(p)} className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"><Pencil className="h-4 w-4" /></Button>
                        <Button size="icon" variant="ghost" onClick={() => remove(p.id)} className="text-red-600 hover:text-red-700 hover:bg-red-50"><Trash2 className="h-4 w-4" /></Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

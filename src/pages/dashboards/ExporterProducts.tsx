import { useState, useEffect } from "react";
import { ProductService } from "@/services/api";
import type { Product } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { Plus, Edit2, Trash2, Search, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function ExporterProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    ProductService.list().then((res) => {
      setProducts(res.slice(0, 8)); // Just grab some for mock layout
      setLoading(false);
    });
  }, []);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">Export Catalog</h1>
          <p className="text-muted-foreground text-sm">Manage your global product listings and pricing.</p>
        </div>
        <Button className="bg-accent hover:bg-accent/90 shrink-0 gap-2 font-semibold shadow-md">
          <Plus className="w-4 h-4" /> Add Product
        </Button>
      </div>

      <div className="flex gap-2 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search your catalog..." className="pl-9 h-10 border-border" />
        </div>
        <Button variant="outline" className="h-10 px-3"><Filter className="w-4 h-4 mr-2" /> Filter</Button>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 animate-pulse">
          {[1,2,3,4].map(i => <div key={i} className="bg-muted rounded-xl h-64 w-full"></div>)}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {products.map((p) => (
            <Card key={p.id} className="group overflow-hidden border-border/50 hover:shadow-lg transition-all hover:-translate-y-1 bg-card">
              <div className="relative h-48 bg-muted">
                <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                <div className="absolute top-2 right-2 flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button size="icon" variant="secondary" className="h-8 w-8 bg-white/90 hover:bg-white text-blue-600 shadow-sm"><Edit2 className="w-4 h-4" /></Button>
                  <Button size="icon" variant="destructive" className="h-8 w-8 shadow-sm bg-red-500/90 hover:bg-red-600 text-white"><Trash2 className="w-4 h-4" /></Button>
                </div>
                {!p.inStock && <Badge variant="destructive" className="absolute top-2 left-2">Out of Stock</Badge>}
              </div>
              <CardContent className="p-4">
                <h3 className="font-semibold text-foreground line-clamp-2 leading-tight mb-2 h-10">{p.name}</h3>
                <div className="flex items-end justify-between mt-2">
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">FOB Price</p>
                    <p className="font-bold text-lg text-primary">₹{(p.price).toLocaleString("en-IN")}</p>
                  </div>
                  <Badge variant="outline" className="text-xs font-normal">MOQ: {p.moq}</Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

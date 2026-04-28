import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ProductService, CategoryService } from "@/services/api";
import { locations, type Category, type Product } from "@/data/mockData";
import { ProductCard } from "@/components/ProductCard";
import { LeadModal } from "@/components/LeadModal";
import { ProductGridSkeleton } from "@/components/ProductCardSkeleton";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Button } from "@/components/ui/button";
import { SlidersHorizontal, X } from "lucide-react";

const ProductsList = () => {
  const [params, setParams] = useSearchParams();
  const q = params.get("q") || "";
  const initialCat = params.get("category") || "";

  const [all, setAll] = useState<Product[]>([]);
  const [cats, setCats] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [leadProduct, setLeadProduct] = useState<Product | null>(null);

  const [selectedCat, setSelectedCat] = useState<string>(initialCat);
  const [selectedLoc, setSelectedLoc] = useState<string>("");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1500000]);
  const [filterOpen, setFilterOpen] = useState(false);

  const load = () => {
    setLoading(true); setError(null);
    Promise.all([ProductService.list(), CategoryService.list()])
      .then(([p, c]) => { setAll(p); setCats(c); })
      .catch(() => setError("Failed to load products"))
      .finally(() => setLoading(false));
  };
  useEffect(load, []);

  const filtered = useMemo(() => {
    return all.filter((p) => {
      if (q && !p.name.toLowerCase().includes(q.toLowerCase()) && !p.tags.some((t) => t.toLowerCase().includes(q.toLowerCase()))) return false;
      if (selectedCat && p.categoryId !== selectedCat) return false;
      if (selectedLoc && p.location !== selectedLoc) return false;
      if (p.price < priceRange[0] || p.price > priceRange[1]) return false;
      return true;
    });
  }, [all, q, selectedCat, selectedLoc, priceRange]);

  const clearFilters = () => { setSelectedCat(""); setSelectedLoc(""); setPriceRange([0, 1500000]); setParams({}); };

  const Filters = (
    <aside className="bg-card border border-border rounded-lg p-5 space-y-6 h-fit sticky top-20">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Filters</h3>
        <Button variant="ghost" size="sm" onClick={clearFilters} className="text-xs">Clear all</Button>
      </div>
      <div>
        <Label className="text-sm font-semibold mb-3 block">Category</Label>
        <RadioGroup value={selectedCat} onValueChange={setSelectedCat} className="space-y-2 max-h-56 overflow-y-auto pr-1">
          {cats.map((c) => (
            <label key={c.id} className="flex items-center gap-2 text-sm cursor-pointer hover:text-primary">
              <RadioGroupItem value={c.id} id={`cat-${c.id}`} />
              <span>{c.name}</span>
              <span className="ml-auto text-xs text-muted-foreground">{c.count}</span>
            </label>
          ))}
        </RadioGroup>
        {selectedCat && (
          <button onClick={() => setSelectedCat("")} className="text-xs text-primary hover:underline mt-2">Clear category</button>
        )}
      </div>
      <div>
        <Label className="text-sm font-semibold mb-3 block">
          Price: ₹{priceRange[0].toLocaleString("en-IN")} – ₹{priceRange[1].toLocaleString("en-IN")}
        </Label>
        <Slider min={0} max={1500000} step={5000} value={priceRange} onValueChange={(v) => setPriceRange([v[0], v[1]])} />
      </div>
      <div>
        <Label className="text-sm font-semibold mb-3 block">Location</Label>
        <RadioGroup value={selectedLoc} onValueChange={setSelectedLoc} className="space-y-2">
          {locations.map((l) => (
            <label key={l} className="flex items-center gap-2 text-sm cursor-pointer hover:text-primary">
              <RadioGroupItem value={l} id={`loc-${l}`} />
              <span>{l}</span>
            </label>
          ))}
        </RadioGroup>
        {selectedLoc && (
          <button onClick={() => setSelectedLoc("")} className="text-xs text-primary hover:underline mt-2">Clear location</button>
        )}
      </div>
    </aside>
  );

  return (
    <div className="container-page py-8">
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold">
          {q ? `Search: "${q}"` : "All Products"}
        </h1>
        <p className="text-muted-foreground text-sm mt-1">{loading ? "Loading…" : `${filtered.length} products found`}</p>
      </div>

      <div className="lg:hidden mb-4">
        <Button variant="outline" onClick={() => setFilterOpen(true)} className="w-full">
          <SlidersHorizontal className="h-4 w-4 mr-2" /> Filters
        </Button>
      </div>

      <div className="grid lg:grid-cols-[260px_1fr] gap-6">
        <div className="hidden lg:block">{Filters}</div>

        {filterOpen && (
          <div className="lg:hidden fixed inset-0 z-50 bg-black/50 flex justify-end" onClick={() => setFilterOpen(false)}>
            <div className="bg-background w-80 max-w-[85%] h-full overflow-y-auto p-4" onClick={(e) => e.stopPropagation()}>
              <div className="flex justify-between items-center mb-3">
                <h3 className="font-semibold">Filters</h3>
                <Button variant="ghost" size="icon" onClick={() => setFilterOpen(false)}><X className="h-4 w-4" /></Button>
              </div>
              {Filters}
            </div>
          </div>
        )}

        <div>
          {loading ? <ProductGridSkeleton count={12} />
            : error ? <ErrorState message={error} onRetry={load} />
            : filtered.length === 0 ? (
              <EmptyState
                title="No products match your filters"
                description="Try adjusting filters or your search keyword."
                action={<Button variant="outline" onClick={clearFilters}>Reset filters</Button>}
              />
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2.5">
                {filtered.map((p) => (
                  <ProductCard key={p.id} product={p} onContact={setLeadProduct} />
                ))}
              </div>
            )}
        </div>
      </div>

      <LeadModal product={leadProduct} open={!!leadProduct} onClose={() => setLeadProduct(null)} />
    </div>
  );
};

export default ProductsList;

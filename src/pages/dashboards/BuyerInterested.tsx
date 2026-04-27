import { useEffect, useState } from "react";
import { ProductService } from "@/services/api";
import type { Product } from "@/data/mockData";
import { Loader } from "@/components/Loader";
import { EmptyState } from "@/components/EmptyState";
import { ProductCard } from "@/components/ProductCard";
import { LeadModal } from "@/components/LeadModal";
import { Heart } from "lucide-react";

const BuyerInterested = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [leadProduct, setLeadProduct] = useState<Product | null>(null);

  useEffect(() => {
    ProductService.list().then((p) => setProducts(p.slice(0, 6))).finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold">Interested Products</h1>
        <p className="text-muted-foreground text-sm">Items you've saved or shown interest in</p>
      </div>
      {products.length === 0 ? (
        <EmptyState icon={Heart} title="No saved products yet" description="Browse products and tap the heart to save." />
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {products.map((p) => <ProductCard key={p.id} product={p} onContact={setLeadProduct} />)}
        </div>
      )}
      <LeadModal product={leadProduct} open={!!leadProduct} onClose={() => setLeadProduct(null)} />
    </div>
  );
};

export default BuyerInterested;

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ProductService, SellerService } from "@/services/api";
import type { Product, Seller } from "@/data/mockData";
import { Loader } from "@/components/Loader";
import { EmptyState } from "@/components/EmptyState";
import { ProductCard } from "@/components/ProductCard";
import { LeadModal } from "@/components/LeadModal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, ShieldCheck, MessageSquare } from "lucide-react";

const SellerProfile = () => {
  const { id } = useParams();
  const [seller, setSeller] = useState<Seller | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [leadProduct, setLeadProduct] = useState<Product | null>(null);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    Promise.all([SellerService.get(id), ProductService.bySeller(id)])
      .then(([s, p]) => { setSeller(s); setProducts(p); })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Loader />;
  if (!seller) return <div className="container-page py-10"><EmptyState title="Seller not found" /></div>;

  return (
    <div>
      <section className="gradient-hero text-primary-foreground">
        <div className="container-page py-10 flex flex-col md:flex-row gap-6 items-start md:items-center">
          <img src={seller.logo} alt={seller.name} className="w-24 h-24 rounded-xl object-cover ring-4 ring-accent/40" />
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <h1 className="text-2xl md:text-3xl font-bold">{seller.name}</h1>
              {seller.verified && <Badge className="bg-accent text-accent-foreground"><ShieldCheck className="h-3 w-3 mr-1" />Verified</Badge>}
            </div>
            <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-primary-foreground/80">
              <span className="flex items-center gap-1"><MapPin className="h-4 w-4" />{seller.location}</span>
              <span>{seller.yearsActive} years in business</span>
              <span>{seller.rating}★ rating</span>
              <span>{seller.responseRate}% response rate</span>
            </div>
          </div>
          <Button className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold">
            <MessageSquare className="h-4 w-4 mr-2" /> Contact Seller
          </Button>
        </div>
      </section>

      <section className="container-page py-10">
        <h2 className="text-xl font-semibold mb-3">About</h2>
        <p className="text-muted-foreground max-w-3xl mb-10">{seller.about}</p>

        <h2 className="text-xl font-semibold mb-4">Products ({products.length})</h2>
        {products.length === 0 ? <EmptyState title="No products listed yet" /> : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {products.map((p) => <ProductCard key={p.id} product={p} onContact={setLeadProduct} />)}
          </div>
        )}
      </section>

      <LeadModal product={leadProduct} open={!!leadProduct} onClose={() => setLeadProduct(null)} />
    </div>
  );
};

export default SellerProfile;

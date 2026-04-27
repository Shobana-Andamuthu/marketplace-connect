import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ProductService, SellerService } from "@/services/api";
import type { Product, Seller } from "@/data/mockData";
import { Loader } from "@/components/Loader";
import { EmptyState } from "@/components/EmptyState";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { LeadModal } from "@/components/LeadModal";
import { CheckCircle2, MapPin, MessageSquare, Phone, ShieldCheck, Star } from "lucide-react";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [seller, setSeller] = useState<Seller | null>(null);
  const [loading, setLoading] = useState(true);
  const [leadOpen, setLeadOpen] = useState(false);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    ProductService.get(id).then(async (p) => {
      setProduct(p);
      if (p) setSeller(await SellerService.get(p.sellerId));
      setLoading(false);
    });
  }, [id]);

  if (loading) return <Loader label="Fetching product…" />;
  if (!product) return <div className="container-page py-10"><EmptyState title="Product not found" /></div>;

  return (
    <div className="container-page py-8">
      <nav className="text-xs text-muted-foreground mb-4">
        <Link to="/" className="hover:text-primary">Home</Link> / <Link to="/products" className="hover:text-primary">Products</Link> / <span className="text-foreground">{product.name}</span>
      </nav>

      <div className="grid lg:grid-cols-[1.1fr_1fr_320px] gap-6">
        <div>
          <div className="rounded-xl border border-border overflow-hidden bg-muted">
            <img src={product.image} alt={product.name} className="w-full aspect-square object-cover" />
          </div>
          <div className="grid grid-cols-4 gap-2 mt-3">
            {[0,1,2,3].map((i) => (
              <div key={i} className="aspect-square rounded-md border border-border overflow-hidden bg-muted opacity-80 hover:opacity-100 cursor-pointer">
                <img src={product.image} alt="" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2 mb-2">
            {seller?.verified && <Badge className="bg-success text-success-foreground"><ShieldCheck className="h-3 w-3 mr-1" />Verified Seller</Badge>}
            {product.inStock ? <Badge variant="outline" className="border-success text-success">In Stock</Badge> : <Badge variant="destructive">Out of Stock</Badge>}
          </div>
          <h1 className="text-2xl md:text-3xl font-bold mb-2">{product.name}</h1>
          <div className="flex items-center gap-3 text-sm text-muted-foreground mb-4">
            <span className="flex items-center gap-1"><Star className="h-4 w-4 fill-accent text-accent" />{product.rating} ({product.reviews} reviews)</span>
            <span>•</span>
            <span className="flex items-center gap-1"><MapPin className="h-4 w-4" />{product.location}</span>
          </div>

          <div className="bg-muted/50 rounded-lg p-5 mb-5">
            <div className="text-xs text-muted-foreground uppercase tracking-wider">Approx Price</div>
            <div className="text-3xl font-bold mt-1">₹{product.price.toLocaleString("en-IN")} <span className="text-base font-normal text-muted-foreground">/ {product.unit}</span></div>
            <div className="text-xs text-muted-foreground mt-1">Minimum Order Quantity: {product.moq} {product.unit}</div>
          </div>

          <h3 className="font-semibold mb-2">Product Description</h3>
          <p className="text-sm text-muted-foreground leading-relaxed mb-5">{product.description}</p>

          <h3 className="font-semibold mb-2">Key Features</h3>
          <ul className="space-y-1.5 text-sm">
            {["ISO 9001 certified manufacturing", "Customisation available on bulk orders", "Pan-India delivery in 7–14 days", "Comprehensive warranty"].map((f) => (
              <li key={f} className="flex items-start gap-2"><CheckCircle2 className="h-4 w-4 text-success mt-0.5 shrink-0" />{f}</li>
            ))}
          </ul>
        </div>

        <aside className="lg:sticky lg:top-20 h-fit space-y-4">
          {seller && (
            <div className="bg-card border border-border rounded-lg p-5">
              <Link to={`/sellers/${seller.id}`} className="flex items-center gap-3 group">
                <img src={seller.logo} alt={seller.name} className="w-12 h-12 rounded-full object-cover" />
                <div className="min-w-0">
                  <div className="font-semibold group-hover:text-primary truncate">{seller.name}</div>
                  <div className="text-xs text-muted-foreground">{seller.location}</div>
                </div>
              </Link>
              <div className="grid grid-cols-3 gap-2 mt-4 text-center text-xs">
                <div><div className="font-semibold text-sm">{seller.yearsActive}y</div><div className="text-muted-foreground">Active</div></div>
                <div><div className="font-semibold text-sm">{seller.rating}★</div><div className="text-muted-foreground">Rating</div></div>
                <div><div className="font-semibold text-sm">{seller.responseRate}%</div><div className="text-muted-foreground">Response</div></div>
              </div>
            </div>
          )}
          <div className="bg-card border border-border rounded-lg p-5 space-y-2">
            <Button onClick={() => setLeadOpen(true)} className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold">
              Get Best Price
            </Button>
            <Button variant="outline" className="w-full" asChild>
              <Link to="/chat"><MessageSquare className="h-4 w-4 mr-2" />Contact Seller</Link>
            </Button>
            <Button variant="ghost" className="w-full"><Phone className="h-4 w-4 mr-2" />View Number</Button>
          </div>
        </aside>
      </div>

      <LeadModal product={product} open={leadOpen} onClose={() => setLeadOpen(false)} />
    </div>
  );
};

export default ProductDetail;

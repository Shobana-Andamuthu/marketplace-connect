import { Link } from "react-router-dom";
import { MapPin, ShieldCheck, Phone, CheckCircle2, TrendingUp } from "lucide-react";
import type { Product } from "@/data/mockData";
import { sellers } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { StarRating } from "@/components/StarRating";
import { ImageWithFallback } from "@/components/ImageWithFallback";
import { cn } from "@/lib/utils";

export const ProductListCard = ({ product, onContact }: { product: Product; onContact?: (p: Product) => void }) => {
  const seller = sellers.find((s) => s.id === product.sellerId);
  
  return (
    <article className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-md transition-shadow flex flex-col md:flex-row group w-full">
      {/* Product Image Section */}
      <Link to={`/products/${product.id}`} className="relative block w-full md:w-56 shrink-0 aspect-[4/3] md:aspect-square bg-muted">
        <ImageWithFallback
          src={product.image}
          alt={product.name}
          seed={product.id}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {product.badge && (
          <span className="absolute top-2 left-2 bg-accent text-accent-foreground text-xs px-2 py-0.5 rounded font-bold uppercase tracking-wide shadow-sm">
            {product.badge}
          </span>
        )}
      </Link>

      {/* Main Details Section */}
      <div className="p-4 md:p-5 flex-1 flex flex-col min-w-0 border-r border-border/50">
        <Link to={`/products/${product.id}`} className="text-lg md:text-xl font-bold hover:text-primary leading-tight mb-2 pr-4">
          {product.name}
        </Link>
        <div className="flex items-baseline gap-1.5 mb-3">
          <span className="text-xl font-extrabold text-foreground">₹{product.price.toLocaleString("en-IN")}</span>
          <span className="text-sm text-muted-foreground">/ {product.unit}</span>
        </div>
        
        {/* Specs snippet */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm text-muted-foreground mb-4 w-full md:w-5/6">
          <div className="truncate"><span className="text-foreground/80 font-medium">MOQ:</span> {product.moq || '10'} {product.unit}</div>
          <div className="truncate"><span className="text-foreground/80 font-medium">Brand:</span> {product.brand || 'Generic'}</div>
          {product.specs?.slice(0, 2).map(s => (
            <div key={s.name} className="truncate"><span className="text-foreground/80 font-medium">{s.name}:</span> {s.value}</div>
          ))}
        </div>

        <div className="mt-auto pt-2 flex items-center gap-4 text-xs">
          <StarRating value={product.rating} count={product.reviews} size="sm" />
          <span className="text-success font-medium flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" /> In Stock
          </span>
        </div>
      </div>

      {/* Supplier & Action Section */}
      <div className="w-full md:w-72 shrink-0 p-4 md:p-5 bg-muted/20 flex flex-col justify-center border-t md:border-t-0 border-border/50">
        <div className="mb-4">
          <Link to={`/sellers/${seller?.id}`} className="font-bold text-[15px] hover:text-primary mb-1 block truncate">
            {seller?.name || "Verified Supplier"}
          </Link>
          <div className="text-sm text-muted-foreground flex items-start gap-1.5 mb-2">
            <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-foreground/40" />
            <span className="line-clamp-2 leading-snug">{product.location}</span>
          </div>
          
          {seller?.verified ? (
            <div className="flex gap-2 mt-2">
              <span className="inline-flex items-center gap-1 bg-success/15 text-success text-[11px] px-1.5 py-0.5 rounded font-bold shadow-sm">
                <ShieldCheck className="h-3.5 w-3.5" /> TrustSEAL
              </span>
              <span className="inline-flex items-center gap-1 bg-accent/15 text-accent text-[11px] px-1.5 py-0.5 rounded font-bold shadow-sm cursor-help" title="Top performing seller">
                <TrendingUp className="h-3.5 w-3.5" /> Top Seller
              </span>
            </div>
          ) : null}
        </div>

        <div className="space-y-2 mt-auto">
          <Button
            size="lg"
            className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-bold shadow-md shadow-accent/20"
            onClick={() => onContact?.(product)}
          >
            Get Best Price
          </Button>
          <Button size="lg" variant="outline" className="w-full font-bold bg-background text-primary hover:text-primary" onClick={() => onContact?.(product)}>
            <Phone className="h-4 w-4 mr-2" /> View Number
          </Button>
        </div>
      </div>
    </article>
  );
};

import { Link } from "react-router-dom";
import { MapPin, ShieldCheck, Phone } from "lucide-react";
import type { Product } from "@/data/mockData";
import { sellers } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { StarRating } from "@/components/StarRating";
import { ImageWithFallback } from "@/components/ImageWithFallback";
import { cn } from "@/lib/utils";

const badgeStyles: Record<string, string> = {
  Bestseller: "bg-warning text-warning-foreground",
  "Top Seller": "bg-primary text-primary-foreground",
  New: "bg-success text-success-foreground",
  Trending: "bg-accent text-accent-foreground",
  "Hot Deal": "bg-destructive text-destructive-foreground",
};

export const ProductCard = ({ product, onContact }: { product: Product; onContact?: (p: Product) => void }) => {
  const seller = sellers.find((s) => s.id === product.sellerId);
  return (
    <article className="card-product flex flex-col group h-full">
      <Link to={`/products/${product.id}`} className="relative block aspect-square overflow-hidden bg-muted">
        <ImageWithFallback
          src={product.image}
          alt={product.name}
          seed={product.id}
          category={product.categoryId}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {product.badge && (
          <span className={cn("absolute top-2 left-2 text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-wide shadow-sm", badgeStyles[product.badge])}>
            {product.badge}
          </span>
        )}
        {!product.inStock && (
          <span className="absolute top-2 right-2 bg-destructive text-destructive-foreground text-[10px] px-2 py-0.5 rounded font-semibold">
            Out of stock
          </span>
        )}
        {seller?.verified && product.inStock && (
          <span className="absolute top-2 right-2 bg-card/95 backdrop-blur text-success text-[10px] px-1.5 py-0.5 rounded flex items-center gap-0.5 font-semibold shadow-sm">
            <ShieldCheck className="h-3 w-3" />Verified
          </span>
        )}
      </Link>
      <div className="p-2.5 flex flex-col gap-1.5 flex-1">
        <Link to={`/products/${product.id}`} className="line-clamp-2 text-[13px] font-medium hover:text-primary leading-tight min-h-[2.4em]">
          {product.name}
        </Link>
        <div className="flex items-baseline gap-1">
          <span className="text-base font-bold text-foreground">₹{product.price.toLocaleString("en-IN")}</span>
          <span className="text-[11px] text-muted-foreground">/ {product.unit}</span>
        </div>
        <StarRating value={product.rating} count={product.reviews} size="xs" />
        <div className="text-[11px] text-muted-foreground flex items-center gap-1 truncate">
          <MapPin className="h-3 w-3 shrink-0" />
          <span className="truncate">{product.location}</span>
        </div>
        <div className="text-[11px] text-muted-foreground truncate">By {seller?.name || "—"}</div>
        <div className="grid grid-cols-2 gap-1 mt-auto pt-1">
          <Button
            size="sm"
            className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold text-xs h-8 px-1"
            onClick={() => onContact?.(product)}
          >
            Best Price
          </Button>
          <Button size="sm" variant="outline" className="text-xs h-8 px-1" onClick={() => onContact?.(product)}>
            <Phone className="h-3 w-3 mr-1" />Contact
          </Button>
        </div>
      </div>
    </article>
  );
};

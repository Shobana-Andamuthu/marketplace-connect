import { Link } from "react-router-dom";
import { MapPin, Star, ShieldCheck } from "lucide-react";
import type { Product } from "@/data/mockData";
import { sellers } from "@/data/mockData";
import { Button } from "@/components/ui/button";

export const ProductCard = ({ product, onContact }: { product: Product; onContact?: (p: Product) => void }) => {
  const seller = sellers.find((s) => s.id === product.sellerId);
  return (
    <article className="card-product flex flex-col group">
      <Link to={`/products/${product.id}`} className="relative block aspect-square overflow-hidden bg-muted">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {!product.inStock && (
          <span className="absolute top-2 left-2 bg-destructive text-destructive-foreground text-[10px] px-2 py-0.5 rounded font-semibold">
            Out of stock
          </span>
        )}
        {seller?.verified && (
          <span className="absolute top-2 right-2 badge-soft"><ShieldCheck className="h-3 w-3" />Verified</span>
        )}
      </Link>
      <div className="p-3 flex flex-col gap-2 flex-1">
        <Link to={`/products/${product.id}`} className="line-clamp-2 text-sm font-medium hover:text-primary leading-snug">
          {product.name}
        </Link>
        <div className="flex items-baseline gap-1">
          <span className="text-lg font-bold text-foreground">₹{product.price.toLocaleString("en-IN")}</span>
          <span className="text-xs text-muted-foreground">/ {product.unit}</span>
        </div>
        <div className="text-xs text-muted-foreground space-y-0.5">
          <div className="flex items-center gap-1"><MapPin className="h-3 w-3" />{product.location}</div>
          <div className="truncate">By {seller?.name || "Unknown seller"}</div>
          <div className="flex items-center gap-1">
            <Star className="h-3 w-3 fill-accent text-accent" />
            <span className="font-medium text-foreground">{product.rating}</span>
            <span>({product.reviews})</span>
          </div>
        </div>
        <Button
          size="sm"
          className="mt-auto bg-accent text-accent-foreground hover:bg-accent/90 font-semibold"
          onClick={() => onContact?.(product)}
        >
          Get Best Price
        </Button>
      </div>
    </article>
  );
};

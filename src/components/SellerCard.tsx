import { Link } from "react-router-dom";
import { MapPin, ShieldCheck } from "lucide-react";
import type { Seller } from "@/data/mockData";
import { StarRating } from "@/components/StarRating";
import { ImageWithFallback } from "@/components/ImageWithFallback";

export const SellerCard = ({ seller }: { seller: Seller }) => (
  <Link to={`/sellers/${seller.id}`} className="card-product block group overflow-hidden">
    <div className="h-20 overflow-hidden bg-muted relative">
      <ImageWithFallback src={seller.cover} alt="" seed={`cov-${seller.id}`} className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-500" />
      <div className="absolute inset-0 bg-gradient-to-t from-card/90 via-card/30 to-transparent" />
    </div>
    <div className="p-3 -mt-8 relative">
      <div className="flex gap-3 items-start">
        <ImageWithFallback src={seller.logo} alt={seller.name} seed={`lg-${seller.id}`} className="w-14 h-14 rounded-lg object-cover ring-2 ring-card shadow-md shrink-0" />
        <div className="min-w-0 flex-1 pt-7">
          <div className="flex items-center gap-1">
            <h3 className="font-semibold text-sm truncate group-hover:text-primary">{seller.name}</h3>
            {seller.verified && <ShieldCheck className="h-3.5 w-3.5 text-success shrink-0" />}
          </div>
        </div>
      </div>
      <p className="text-[11px] text-muted-foreground mt-1 line-clamp-1">{seller.specialty}</p>
      <div className="flex items-center justify-between text-[11px] text-muted-foreground mt-2">
        <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{seller.location.split(",")[0]}</span>
        <span>{seller.yearsActive}y</span>
      </div>
      <div className="mt-1.5"><StarRating value={seller.rating} size="xs" /></div>
    </div>
  </Link>
);

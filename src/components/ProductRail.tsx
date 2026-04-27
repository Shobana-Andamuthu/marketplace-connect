import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { Product } from "@/data/mockData";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";

export const ProductRail = ({
  title, subtitle, products, onContact, viewAllHref = "/products",
}: { title: string; subtitle?: string; products: Product[]; onContact: (p: Product) => void; viewAllHref?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (dir: "l" | "r") => {
    if (!ref.current) return;
    const w = ref.current.clientWidth * 0.8;
    ref.current.scrollBy({ left: dir === "l" ? -w : w, behavior: "smooth" });
  };
  return (
    <section className="container-page py-6">
      <div className="flex items-end justify-between mb-3 gap-3">
        <div className="min-w-0">
          <h2 className="text-xl md:text-2xl font-bold truncate">{title}</h2>
          {subtitle && <p className="text-xs md:text-sm text-muted-foreground mt-0.5">{subtitle}</p>}
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <Link to={viewAllHref} className="text-sm text-primary hover:underline mr-2 hidden sm:inline">View all →</Link>
          <Button size="icon" variant="outline" className="h-8 w-8" onClick={() => scroll("l")} aria-label="Scroll left">
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button size="icon" variant="outline" className="h-8 w-8" onClick={() => scroll("r")} aria-label="Scroll right">
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
      <div ref={ref} className="flex gap-3 overflow-x-auto snap-x scroll-smooth pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {products.map((p) => (
          <div key={p.id} className="snap-start shrink-0 w-44 sm:w-48 md:w-52">
            <ProductCard product={p} onContact={onContact} />
          </div>
        ))}
      </div>
    </section>
  );
};

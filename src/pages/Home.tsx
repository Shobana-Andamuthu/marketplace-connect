import { Link, useNavigate } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Search, ShieldCheck, TrendingUp, Globe2, Headphones, Sparkles, Clock, Heart, Award, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ProductCard } from "@/components/ProductCard";
import { ProductRail } from "@/components/ProductRail";
import { SellerCard } from "@/components/SellerCard";
import { ProductGridSkeleton } from "@/components/ProductCardSkeleton";
import { LeadModal } from "@/components/LeadModal";
import { PostRequirementModal } from "@/components/PostRequirementModal";
import { CategoryService, ProductService, SellerService } from "@/services/api";
import type { Category, Product, Seller } from "@/data/mockData";
import { ImageWithFallback } from "@/components/ImageWithFallback";
import hero from "@/assets/hero-warehouse.jpg";
import bannerIndustrial from "@/assets/banner-industrial.jpg";
import bannerTextile from "@/assets/banner-textile.jpg";
import bannerElectronics from "@/assets/banner-electronics.jpg";

const Home = () => {
  const nav = useNavigate();
  const [cats, setCats] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [sellers, setSellers] = useState<Seller[]>([]);
  const [loading, setLoading] = useState(true);
  const [leadProduct, setLeadProduct] = useState<Product | null>(null);
  const [reqModal, setReqModal] = useState(false);
  const [q, setQ] = useState("");

  useEffect(() => {
    Promise.all([CategoryService.list(), ProductService.list(), SellerService.list()])
      .then(([c, p, s]) => { setCats(c); setProducts(p); setSellers(s); })
      .finally(() => setLoading(false));
  }, []);

  const trending = useMemo(() => Array.from(new Set([...products.filter((p) => p.badge === "Trending" || p.badge === "Bestseller"), ...products])).slice(0, 12), [products]);
  const recommended = useMemo(() => [...products].sort((a, b) => b.rating - a.rating).slice(0, 12), [products]);
  const recent = useMemo(() => [...products].reverse().slice(0, 12), [products]);
  const hotDeals = useMemo(() => Array.from(new Set([...products.filter((p) => p.badge === "Hot Deal"), ...products])).slice(0, 12), [products]);

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (q.trim()) nav(`/products?q=${encodeURIComponent(q.trim())}`);
  };

  return (
    <div className="bg-muted/20">
      {/* Hero 3-Column Layout */}
      <section className="container-page py-4 md:py-6">
        <div className="grid grid-cols-1 lg:grid-cols-[250px_1fr_280px] xl:grid-cols-[280px_1fr_320px] gap-4">
          
          {/* Left: Category Menu */}
          <div className="hidden lg:flex flex-col bg-card shadow-sm rounded-lg overflow-hidden border h-[420px]">
            <div className="bg-primary text-primary-foreground font-bold p-3.5 text-[15px] flex items-center gap-2">
              <Menu className="w-5 h-5"/> Browse Categories
            </div>
            <div className="flex flex-col text-sm overflow-y-auto">
              {cats.slice(0, 9).map(c => (
                <Link key={c.id} to={`/products?category=${c.id}`} className="py-2.5 px-4 hover:bg-muted font-medium border-b border-border/50 last:border-b-0 flex items-center justify-between group">
                  <span className="truncate">{c.name}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              ))}
            </div>
            <Link to="/products" className="mt-auto block text-center text-[13px] font-bold text-primary bg-primary/5 py-2 hover:bg-primary/10 transition-colors">
              View All Categories
            </Link>
          </div>

          {/* Center: Premium Hero Banner */}
          <div className="relative rounded-lg overflow-hidden h-[250px] md:h-[420px] shadow-md group">
            <img src={hero} alt="GoMart B2B Marketplace" className="w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-[3000ms]" />
            {/* Multi-layer gradient overlay for premium feel */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/70 to-primary/20" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute inset-0 p-6 md:p-12 flex flex-col justify-center text-white">
              <span className="inline-flex items-center gap-1.5 bg-white/15 backdrop-blur-sm w-fit px-3 py-1.5 rounded-full text-[10px] sm:text-xs font-bold mb-4 border border-white/20">
                <ShieldCheck className="h-4 w-4 text-accent" /> India's Trusted B2B Marketplace
              </span>
              <h1 className="text-3xl md:text-5xl font-extrabold leading-[1.1] mb-3 drop-shadow-lg">
                Source smarter on <span className="text-accent">GoMart</span>
              </h1>
              <p className="text-white/90 font-medium mb-6 max-w-md hidden sm:block text-base md:text-lg">
                Connect with 50,000+ verified manufacturers, wholesalers & exporters across India.
              </p>

              {/* Mobile-only inline search */}
              <form onSubmit={submitSearch} className="lg:hidden bg-card text-foreground rounded-xl p-1.5 flex items-center shadow-2xl w-full max-w-lg mb-6">
                <Search className="h-5 w-5 text-muted-foreground ml-3 shrink-0" />
                <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products..." className="border-0 focus-visible:ring-0 bg-transparent h-10 px-2 text-base" />
                <Button type="submit" className="h-10 px-5 bg-accent text-accent-foreground font-bold rounded-lg shrink-0">Search</Button>
              </form>

              <div className="flex gap-3 text-center max-w-md mt-auto">
                <div className="bg-white/10 backdrop-blur-sm rounded-md p-2.5 flex-1 border border-white/20"><div className="font-extrabold text-xl text-accent">50K+</div><div className="text-[10px] uppercase font-semibold tracking-wider">Suppliers</div></div>
                <div className="bg-white/10 backdrop-blur-sm rounded-md p-2.5 flex-1 border border-white/20"><div className="font-extrabold text-xl text-accent">1M+</div><div className="text-[10px] uppercase font-semibold tracking-wider">Products</div></div>
                <div className="bg-white/10 backdrop-blur-sm rounded-md p-2.5 flex-1 border border-white/20"><div className="font-extrabold text-xl text-accent">2L+</div><div className="text-[10px] uppercase font-semibold tracking-wider">Buyers</div></div>
              </div>
            </div>
          </div>

          {/* Right: Post Requirement Box */}
          <div className="bg-card border shadow-sm rounded-lg p-5 h-[420px] hidden lg:flex flex-col">
            <h3 className="font-extrabold text-[17px] mb-0.5 text-primary leading-tight">Tell us what you need</h3>
            <p className="text-[12px] text-muted-foreground mb-4 font-medium">Get multiple quotes within 24 hours!</p>
            
            <form onSubmit={(e) => { e.preventDefault(); setReqModal(true); }} className="space-y-4 flex-1 flex flex-col">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-foreground/80 uppercase tracking-widest block">I am looking for</label>
                <Input placeholder="e.g. Cotton T-Shirts, Lathe Machine" required className="h-10 bg-muted/40 font-medium" />
              </div>
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-foreground/80 uppercase tracking-widest block">Estimated Quantity</label>
                <Input placeholder="e.g. 100" required className="h-10 bg-muted/40 font-medium" />
              </div>
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-foreground/80 uppercase tracking-widest block">Mobile Number</label>
                <div className="flex rounded-md overflow-hidden border bg-muted/40 focus-within:ring-1 focus-within:ring-ring">
                  <div className="bg-transparent px-2.5 flex items-center font-bold text-xs border-r text-foreground/70">+91</div>
                  <Input placeholder="10-digit number" required maxLength={10} className="h-10 border-0 rounded-none focus-visible:ring-0 px-2 bg-transparent font-medium" />
                </div>
              </div>
              <Button type="submit" className="w-full mt-auto h-12 text-base font-extrabold bg-accent text-accent-foreground hover:bg-accent/90 shadow-md">
                Post Requirement
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="bg-card border-b border-border">
        <div className="container-page py-4 grid grid-cols-2 md:grid-cols-4 gap-3 text-xs md:text-sm">
          {[
            { icon: ShieldCheck, t: "Verified Suppliers" },
            { icon: TrendingUp, t: "Best Bulk Prices" },
            { icon: Globe2, t: "Pan-India Reach" },
            { icon: Headphones, t: "24×7 Support" },
          ].map((f) => (
            <div key={f.t} className="flex items-center gap-2 text-foreground">
              <div className="w-8 h-8 rounded-md bg-accent-soft text-accent grid place-items-center shrink-0">
                <f.icon className="h-4 w-4" />
              </div>
              <span className="font-medium">{f.t}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Top Categories - image grid */}
      <section className="container-page py-8">
        <div className="flex items-end justify-between mb-4">
          <div>
            <h2 className="text-xl md:text-2xl font-bold flex items-center gap-2"><Award className="h-5 w-5 text-accent" /> Top Categories</h2>
            <p className="text-xs md:text-sm text-muted-foreground mt-0.5">Explore products from top industries</p>
          </div>
          <Link to="/products" className="text-sm text-primary hover:underline">View all →</Link>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-12 gap-2">
          {cats.map((c) => (
            <Link
              key={c.id}
              to={`/products?category=${c.id}`}
              className="group bg-card border border-border rounded-lg overflow-hidden hover:border-accent hover:shadow-md transition-all"
            >
              <div className="aspect-square overflow-hidden bg-muted">
                <ImageWithFallback src={c.image} alt={c.name} seed={`cat-${c.id}`} category={c.id} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="p-2 text-center">
                <div className="font-semibold text-xs truncate group-hover:text-primary">{c.name}</div>
                <div className="text-[10px] text-muted-foreground">{c.count.toLocaleString()} products</div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Promo banners trio */}
      <section className="container-page pb-2">
        <div className="grid md:grid-cols-3 gap-3">
          {[
            { img: bannerIndustrial, title: "Industrial Machinery", sub: "Up to 30% off CNC & lathes", cat: "industrial", tone: "from-primary/80" },
            { img: bannerTextile, title: "Textile Bulk Deals", sub: "Premium fabrics in 50+ designs", cat: "apparel", tone: "from-warning/80" },
            { img: bannerElectronics, title: "Electronics & IoT", sub: "Sensors, PCBs, and more", cat: "electronics", tone: "from-primary-glow/80" },
          ].map((b) => (
            <Link key={b.cat} to={`/products?category=${b.cat}`} className="relative aspect-[16/7] rounded-lg overflow-hidden group">
              <img src={b.img} alt={b.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className={`absolute inset-0 bg-gradient-to-r ${b.tone} to-transparent`} />
              <div className="absolute inset-0 p-4 flex flex-col justify-center text-primary-foreground">
                <div className="text-lg font-bold leading-tight">{b.title}</div>
                <div className="text-xs opacity-90 mt-0.5">{b.sub}</div>
                <div className="mt-2 inline-flex items-center text-xs font-semibold w-fit bg-accent text-accent-foreground px-2.5 py-1 rounded">
                  Shop now <ArrowRight className="h-3 w-3 ml-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Trending Products rail */}
      <ProductRail
        title="🔥 Trending Products"
        subtitle="What buyers are sourcing this week"
        products={trending}
        onContact={setLeadProduct}
      />

      {/* Wide promo banner */}
      <section className="container-page py-2">
        <Link to="/sell" className="block relative overflow-hidden rounded-xl group">
          <div className="aspect-[4/1] gradient-hero relative">
            <img src={bannerIndustrial} alt="Sell on GoMart" loading="lazy" className="w-full h-full object-cover opacity-30" />
            <div className="absolute inset-0 flex items-center justify-between px-6 md:px-12 text-primary-foreground">
              <div>
                <div className="text-lg md:text-3xl font-bold">Sell to 2 Lakh+ Verified Buyers</div>
                <div className="text-xs md:text-sm opacity-90 mt-1">Free seller registration • Lead-based pricing</div>
              </div>
              <div className="bg-accent text-accent-foreground font-semibold px-4 md:px-6 py-2 md:py-3 rounded-md text-xs md:text-sm group-hover:scale-105 transition-transform">
                Start Selling →
              </div>
            </div>
          </div>
        </Link>
      </section>

      {/* Recommended */}
      <ProductRail
        title="💡 Recommended for You"
        subtitle="Curated based on top-rated products"
        products={recommended}
        onContact={setLeadProduct}
      />

      {/* Featured Suppliers */}
      <section className="container-page py-6">
        <div className="flex items-end justify-between mb-3">
          <div>
            <h2 className="text-xl md:text-2xl font-bold">⭐ Featured Suppliers</h2>
            <p className="text-xs md:text-sm text-muted-foreground mt-0.5">Verified manufacturers with proven track record</p>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3">
          {sellers.slice(0, 12).map((s) => <SellerCard key={s.id} seller={s} />)}
        </div>
      </section>

      {/* Hot Deals rail */}
      <ProductRail
        title="🏷️ Hot Deals & Offers"
        subtitle="Best bulk pricing — limited time"
        products={hotDeals}
        onContact={setLeadProduct}
      />

      {/* Recently Viewed (uses recent slice for demo) */}
      <ProductRail
        title="🕒 Recently Viewed"
        subtitle="Pick up where you left off"
        products={recent}
        onContact={setLeadProduct}
      />

      {/* All products dense grid */}
      <section className="container-page py-8">
        <div className="flex items-end justify-between mb-4">
          <div>
            <h2 className="text-xl md:text-2xl font-bold">Browse All Products</h2>
            <p className="text-xs md:text-sm text-muted-foreground mt-0.5">{products.length}+ listings from verified sellers</p>
          </div>
          <Link to="/products" className="text-sm text-primary hover:underline">View all →</Link>
        </div>
        {loading ? <ProductGridSkeleton count={12} /> : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7 gap-2.5">
            {products.slice(0, 24).map((p) => (
              <ProductCard key={p.id} product={p} onContact={setLeadProduct} />
            ))}
          </div>
        )}
      </section>

      {/* CTA */}
      <section className="container-page pb-12">
        <div className="rounded-xl gradient-hero text-primary-foreground p-8 md:p-12 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-2">Grow your business with GoMart</h2>
          <p className="text-primary-foreground/80 max-w-xl mx-auto mb-5 text-sm md:text-base">
            Join thousands of manufacturers reaching qualified buyers every day.
          </p>
          <Button size="lg" asChild className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold">
            <Link to="/register">Start Selling Free</Link>
          </Button>
        </div>
      </section>

      {/* Lead Modals */}
      <LeadModal product={leadProduct} open={!!leadProduct} onClose={() => setLeadProduct(null)} />
      <PostRequirementModal open={reqModal} onClose={() => setReqModal(false)} />
    </div>
  );
};

export default Home;

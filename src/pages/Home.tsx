import { Link, useNavigate } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Search, ShieldCheck, TrendingUp, Globe2, Headphones, Sparkles, Clock, Heart, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ProductCard } from "@/components/ProductCard";
import { ProductRail } from "@/components/ProductRail";
import { SellerCard } from "@/components/SellerCard";
import { ProductGridSkeleton } from "@/components/ProductCardSkeleton";
import { LeadModal } from "@/components/LeadModal";
import { CategoryService, ProductService, SellerService } from "@/services/api";
import type { Category, Product, Seller } from "@/data/mockData";
import { ImageWithFallback } from "@/components/ImageWithFallback";
import hero from "@/assets/hero-marketplace.jpg";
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
  const [q, setQ] = useState("");

  useEffect(() => {
    Promise.all([CategoryService.list(), ProductService.list(), SellerService.list()])
      .then(([c, p, s]) => { setCats(c); setProducts(p); setSellers(s); })
      .finally(() => setLoading(false));
  }, []);

  const trending = useMemo(() => products.filter((p) => p.badge === "Trending" || p.badge === "Bestseller").concat(products).slice(0, 12), [products]);
  const recommended = useMemo(() => [...products].sort((a, b) => b.rating - a.rating).slice(0, 12), [products]);
  const recent = useMemo(() => [...products].reverse().slice(0, 12), [products]);
  const hotDeals = useMemo(() => products.filter((p) => p.badge === "Hot Deal").concat(products).slice(0, 12), [products]);

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (q.trim()) nav(`/products?q=${encodeURIComponent(q.trim())}`);
  };

  return (
    <div className="bg-muted/20">
      {/* Hero */}
      <section className="relative overflow-hidden text-primary-foreground">
        {/* Blue gradient background */}
        <div className="absolute inset-0 gradient-hero" />
        {/* Decorative radial glows */}
        <div className="absolute -top-24 -left-20 w-[480px] h-[480px] rounded-full bg-primary-glow/30 blur-3xl" />
        <div className="absolute -bottom-32 right-0 w-[520px] h-[520px] rounded-full bg-accent/20 blur-3xl" />
        {/* Subtle dot pattern */}
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
        />

        <div className="container-page relative py-12 md:py-20 grid lg:grid-cols-[1.15fr_1fr] gap-10 items-center">
          <div className="animate-fade-in">
            <span className="inline-flex items-center gap-1.5 bg-white/10 text-white border border-white/20 backdrop-blur px-3 py-1.5 rounded-full text-xs font-semibold mb-4">
              <Sparkles className="h-3.5 w-3.5 text-accent" /> India's Trusted B2B Marketplace
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-[1.05] mb-4 tracking-tight">
              Source smarter on <br className="hidden md:block" />
              <span className="text-gradient-accent">GoMart</span>
            </h1>
            <p className="text-base md:text-xl text-white/85 mb-7 max-w-xl">
              Connect with 50,000+ verified manufacturers, wholesalers & exporters across India — all in one place.
            </p>

            <form
              onSubmit={submitSearch}
              className="bg-card text-foreground rounded-2xl p-2 flex items-center gap-2 shadow-2xl ring-1 ring-white/30 max-w-2xl"
            >
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-primary" />
                <Input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search for products, suppliers, services..."
                  className="pl-12 border-0 h-12 md:h-14 text-base focus-visible:ring-0 bg-transparent"
                />
              </div>
              <Button
                type="submit"
                className="h-12 md:h-14 px-6 md:px-8 bg-accent text-accent-foreground hover:bg-accent/90 font-bold rounded-xl shadow-lg shadow-accent/30"
              >
                Search
              </Button>
            </form>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-4 text-xs md:text-sm text-white/75">
              <span className="font-semibold text-white/90">Popular:</span>
              {["CNC Machine", "Cotton Fabric", "Solar Inverter", "Basmati Rice", "TMT Bars"].map((t) => (
                <button
                  key={t}
                  onClick={() => nav(`/products?q=${encodeURIComponent(t)}`)}
                  className="hover:text-accent transition-colors underline-offset-2 hover:underline"
                >
                  {t}
                </button>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-4 gap-4 max-w-lg">
              {[
                { n: "50K+", l: "Suppliers" },
                { n: "1M+", l: "Products" },
                { n: "200+", l: "Cities" },
                { n: "2L+", l: "Buyers" },
              ].map((s) => (
                <div key={s.l}>
                  <div className="text-xl md:text-3xl font-extrabold text-accent">{s.n}</div>
                  <div className="text-[10px] md:text-xs text-white/70 uppercase tracking-wider">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="hidden lg:block animate-fade-in relative">
            <div className="absolute -inset-4 bg-gradient-to-br from-accent/30 to-primary-glow/30 blur-2xl rounded-3xl" />
            <img
              src={hero}
              alt="B2B trade marketplace"
              width={1600}
              height={900}
              className="relative rounded-2xl shadow-2xl ring-1 ring-white/20"
            />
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
                <ImageWithFallback src={c.image} alt={c.name} seed={`cat-${c.id}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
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

      <LeadModal product={leadProduct} open={!!leadProduct} onClose={() => setLeadProduct(null)} />
    </div>
  );
};

export default Home;

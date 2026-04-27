import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import * as Icons from "lucide-react";
import { ArrowRight, ShieldCheck, TrendingUp, Globe2, Headphones } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/ProductCard";
import { LeadModal } from "@/components/LeadModal";
import { Loader } from "@/components/Loader";
import { CategoryService, ProductService } from "@/services/api";
import type { Category, Product } from "@/data/mockData";
import hero from "@/assets/hero-marketplace.jpg";

const Home = () => {
  const [cats, setCats] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [leadProduct, setLeadProduct] = useState<Product | null>(null);

  useEffect(() => {
    Promise.all([CategoryService.list(), ProductService.list()])
      .then(([c, p]) => { setCats(c); setProducts(p); })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="relative gradient-hero text-primary-foreground overflow-hidden">
        <div className="container-page py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
          <div className="animate-fade-in">
            <span className="badge-soft mb-4">India's #1 B2B Marketplace</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4">
              Connect with <span className="text-gradient-accent">verified suppliers</span> across India
            </h1>
            <p className="text-lg text-primary-foreground/80 mb-8 max-w-xl">
              Source quality products at the best prices from over 50,000 manufacturers, wholesalers and exporters.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button size="lg" asChild className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold">
                <Link to="/products">Browse Products <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                <Link to="/sell">Become a Seller</Link>
              </Button>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-6 max-w-md">
              {[
                { n: "50K+", l: "Suppliers" },
                { n: "1M+", l: "Products" },
                { n: "200+", l: "Cities" },
              ].map((s) => (
                <div key={s.l}>
                  <div className="text-2xl font-bold text-accent">{s.n}</div>
                  <div className="text-xs text-primary-foreground/70 uppercase tracking-wider">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="hidden md:block animate-fade-in">
            <img src={hero} alt="Global B2B trade marketplace" width={1600} height={900} className="rounded-xl shadow-lg" />
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="container-page py-14">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">Explore Categories</h2>
            <p className="text-muted-foreground text-sm mt-1">Browse top industries on BharatTrade</p>
          </div>
          <Link to="/products" className="text-sm text-primary hover:underline hidden sm:inline">View all →</Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {cats.map((c) => {
            const Icon = (Icons as any)[c.icon] || Icons.Package;
            return (
              <Link
                key={c.id}
                to={`/products?category=${c.id}`}
                className="group bg-card border border-border rounded-lg p-5 hover:border-accent hover:shadow-md transition-all flex flex-col gap-3"
              >
                <div className="w-12 h-12 rounded-lg gradient-accent grid place-items-center text-accent-foreground group-hover:scale-110 transition-transform">
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <div className="font-semibold text-sm">{c.name}</div>
                  <div className="text-xs text-muted-foreground">{c.count.toLocaleString()} products</div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Trending Products */}
      <section className="bg-muted/40 py-14">
        <div className="container-page">
          <div className="flex items-end justify-between mb-6">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold">Trending Products</h2>
              <p className="text-muted-foreground text-sm mt-1">Bestsellers from verified manufacturers</p>
            </div>
            <Link to="/products" className="text-sm text-primary hover:underline">View all →</Link>
          </div>
          {loading ? <Loader /> : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {products.slice(0, 8).map((p) => (
                <ProductCard key={p.id} product={p} onContact={setLeadProduct} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Trust */}
      <section className="container-page py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: ShieldCheck, t: "Verified Suppliers", d: "Every seller is verified for authenticity." },
            { icon: TrendingUp, t: "Best Prices", d: "Compare quotes from multiple sellers instantly." },
            { icon: Globe2, t: "Pan-India Reach", d: "Find suppliers in 200+ cities." },
            { icon: Headphones, t: "24×7 Support", d: "Dedicated assistance for buyers & sellers." },
          ].map((f) => (
            <div key={f.t} className="text-center p-6 bg-card border border-border rounded-lg hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-full gradient-accent grid place-items-center text-accent-foreground mx-auto mb-3">
                <f.icon className="h-6 w-6" />
              </div>
              <h3 className="font-semibold mb-1">{f.t}</h3>
              <p className="text-sm text-muted-foreground">{f.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container-page pb-16">
        <div className="rounded-2xl gradient-hero text-primary-foreground p-10 md:p-14 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">Grow your business with BharatTrade</h2>
          <p className="text-primary-foreground/80 max-w-xl mx-auto mb-6">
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

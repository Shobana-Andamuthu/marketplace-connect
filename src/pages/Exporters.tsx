import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, ShieldCheck, BadgeCheck, Globe2, Truck, Award, Send, ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ImageWithFallback } from "@/components/ImageWithFallback";
import { CategoryService, ProductService } from "@/services/api";
import type { Category, Product } from "@/data/mockData";
import { ProductCard } from "@/components/ProductCard";
import { LeadModal } from "@/components/LeadModal";
import { toast } from "@/hooks/use-toast";

const Exporters = () => {
  const nav = useNavigate();
  const [cats, setCats] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [q, setQ] = useState("");
  const [leadProduct, setLeadProduct] = useState<Product | null>(null);

  // form
  const [pname, setPname] = useState("");
  const [mobile, setMobile] = useState("");
  const [details, setDetails] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    Promise.all([CategoryService.list(), ProductService.list()]).then(([c, p]) => {
      setCats(c); setProducts(p);
    });
  }, []);

  const exporterPicks = useMemo(
    () => [...products].sort((a, b) => b.rating - a.rating).slice(0, 12),
    [products],
  );

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (q.trim()) nav(`/products?q=${encodeURIComponent(q.trim())}`);
  };

  const submitReq = (e: React.FormEvent) => {
    e.preventDefault();
    if (mobile.length !== 10) {
      toast({ title: "Invalid mobile", description: "Enter a 10-digit number.", variant: "destructive" });
      return;
    }
    setBusy(true);
    setTimeout(() => {
      toast({ title: "Requirement submitted ✓", description: "Verified exporters will contact you shortly." });
      setBusy(false); setPname(""); setMobile(""); setDetails("");
    }, 800);
  };

  const trustBadges = [
    { icon: ShieldCheck, label: "Verified Exporters" },
    { icon: BadgeCheck, label: "GST Verified" },
    { icon: Globe2, label: "Global Reach 120+" },
    { icon: Truck, label: "Export-Ready Suppliers" },
    { icon: Award, label: "ISO Certified" },
  ];

  return (
    <div className="bg-white">
      {/* Top thin search bar */}
      <section className="border-b bg-white">
        <div className="container-page py-4">
          <form onSubmit={submitSearch} className="flex items-center gap-2 max-w-3xl mx-auto rounded-full border-2 border-primary/20 hover:border-primary/40 bg-white shadow-sm p-1.5 transition-colors">
            <Search className="h-5 w-5 text-muted-foreground ml-3 shrink-0" />
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search export products, e.g. Basmati Rice, Cotton Yarn, Handicrafts..."
              className="border-0 focus-visible:ring-0 bg-transparent h-10 text-sm md:text-base"
            />
            <Button type="submit" className="rounded-full h-10 px-6 bg-primary text-primary-foreground font-semibold shrink-0">
              Search
            </Button>
          </form>
        </div>
      </section>

      {/* Hero + centered Tell us what you need */}
      <section className="container-page py-10 md:py-14">
        <div className="text-center max-w-3xl mx-auto mb-8">
          <span className="inline-flex items-center gap-1.5 bg-primary/5 text-primary px-3 py-1.5 rounded-full text-[11px] font-bold border border-primary/10">
            <Globe2 className="h-3.5 w-3.5" /> GOMART EXPORT
          </span>
          <h1 className="mt-3 text-3xl md:text-5xl font-extrabold tracking-tight text-foreground">
            Sourcing made simple for <span className="text-primary">global buyers</span>
          </h1>
          <p className="mt-3 text-muted-foreground text-sm md:text-base">
            Connect with India's verified exporters across 100+ industries. Get competitive quotes within hours.
          </p>
        </div>

        <div className="max-w-xl mx-auto bg-white border border-border rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-xl md:text-2xl font-bold text-center">Tell us what you need</h2>
          <p className="text-center text-xs md:text-sm text-muted-foreground mt-1">
            Get free quotes from verified exporters
          </p>

          <form onSubmit={submitReq} className="mt-5 space-y-3.5">
            <div className="grid gap-1.5">
              <Label className="text-xs font-semibold">Product / Service Name</Label>
              <Input
                required
                placeholder="e.g. Basmati Rice, Cotton Yarn"
                value={pname}
                onChange={(e) => setPname(e.target.value)}
                className="h-11"
              />
            </div>
            <div className="grid gap-1.5">
              <Label className="text-xs font-semibold">Mobile Number</Label>
              <div className="flex rounded-md overflow-hidden border focus-within:ring-1 focus-within:ring-ring">
                <div className="bg-muted px-3 flex items-center text-sm font-bold border-r">+91</div>
                <Input
                  required
                  maxLength={10}
                  placeholder="10-digit number"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value.replace(/\D/g, ""))}
                  className="h-11 border-0 rounded-none focus-visible:ring-0"
                />
              </div>
            </div>
            <div className="grid gap-1.5">
              <Label className="text-xs font-semibold">Additional Details (optional)</Label>
              <Textarea
                rows={3}
                placeholder="Quantity, destination country, certifications..."
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                className="resize-none"
              />
            </div>

            <Button type="submit" disabled={busy} className="w-full h-12 text-base font-bold bg-primary text-primary-foreground hover:bg-primary/90">
              {busy ? "Submitting..." : (<>Submit Requirement <Send className="h-4 w-4 ml-2" /></>)}
            </Button>
            <p className="text-[10px] text-muted-foreground text-center">
              By submitting, you agree to our Terms and Privacy Policy.
            </p>
          </form>
        </div>

        {/* Trust badges */}
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 max-w-5xl mx-auto">
          {trustBadges.map((b) => (
            <div key={b.label} className="flex items-center gap-2.5 p-3 rounded-lg border bg-white hover:shadow-sm transition-shadow">
              <div className="w-9 h-9 rounded-md bg-primary/5 text-primary grid place-items-center shrink-0">
                <b.icon className="h-5 w-5" />
              </div>
              <span className="text-xs md:text-sm font-semibold text-foreground">{b.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Top Product Categories */}
      <section className="container-page py-8 border-t">
        <div className="flex items-end justify-between mb-5">
          <div>
            <h2 className="text-xl md:text-2xl font-bold">Top Product Categories</h2>
            <p className="text-xs md:text-sm text-muted-foreground mt-0.5">Explore export-ready industries</p>
          </div>
          <Link to="/products" className="text-sm text-primary hover:underline">View all →</Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {cats.slice(0, 12).map((c) => (
            <Link
              key={c.id}
              to={`/products?category=${c.id}`}
              className="group bg-white border rounded-xl overflow-hidden hover:border-primary hover:shadow-md transition-all"
            >
              <div className="aspect-[4/3] overflow-hidden bg-muted">
                <ImageWithFallback
                  src={c.image}
                  alt={c.name}
                  seed={`exp-cat-${c.id}`}
                  category={c.id}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-3">
                <div className="font-semibold text-sm group-hover:text-primary truncate">{c.name}</div>
                <div className="text-[11px] text-muted-foreground flex items-center justify-between mt-0.5">
                  <span>{c.count.toLocaleString()} products</span>
                  <ArrowRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured exporter products */}
      <section className="container-page py-10 border-t">
        <div className="flex items-end justify-between mb-5">
          <div>
            <h2 className="text-xl md:text-2xl font-bold">Featured Exporter Products</h2>
            <p className="text-xs md:text-sm text-muted-foreground mt-0.5">Top-rated picks from verified exporters</p>
          </div>
          <Link to="/products" className="text-sm text-primary hover:underline">Browse all →</Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {exporterPicks.map((p) => (
            <ProductCard key={p.id} product={p} onContact={setLeadProduct} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container-page pb-14">
        <div className="rounded-2xl bg-primary/5 border border-primary/10 p-8 md:p-12 text-center">
          <h2 className="text-xl md:text-3xl font-bold text-foreground">Are you an exporter?</h2>
          <p className="text-muted-foreground max-w-xl mx-auto mt-2 text-sm md:text-base">
            List your business on GoMart Export and reach buyers from 120+ countries.
          </p>
          <Button asChild size="lg" className="mt-5 bg-primary text-primary-foreground hover:bg-primary/90 font-semibold">
            <Link to="/sell">Start Exporting →</Link>
          </Button>
        </div>
      </section>

      <LeadModal product={leadProduct} open={!!leadProduct} onClose={() => setLeadProduct(null)} />
    </div>
  );
};

export default Exporters;

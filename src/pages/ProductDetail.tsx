import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ProductService, SellerService } from "@/services/api";
import { products as allProducts, type Product, type Seller } from "@/data/mockData";
import { Loader } from "@/components/Loader";
import { EmptyState } from "@/components/EmptyState";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { LeadModal } from "@/components/LeadModal";
import { ProductCard } from "@/components/ProductCard";
import { StarRating } from "@/components/StarRating";
import { ImageWithFallback } from "@/components/ImageWithFallback";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";
import {
  CheckCircle2, MapPin, MessageSquare, Phone, ShieldCheck, Award, Clock, Truck, FileCheck, Building2,
  ImagePlus, Video, X, Star,
} from "lucide-react";

type ReviewMedia = { id: string; url: string; type: "image" | "video" };
type UserReview = {
  id: string; user: string; company?: string; rating: number; date: string; comment: string; media: ReviewMedia[];
};

const RECENT_KEY = "gomart_recent_products";
const recentlyViewed = (): string[] => {
  try { return JSON.parse(localStorage.getItem(RECENT_KEY) || "[]"); } catch { return []; }
};
const pushRecent = (id: string) => {
  try {
    const cur = recentlyViewed().filter((x) => x !== id);
    cur.unshift(id);
    localStorage.setItem(RECENT_KEY, JSON.stringify(cur.slice(0, 12)));
  } catch {}
};

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [seller, setSeller] = useState<Seller | null>(null);
  const [loading, setLoading] = useState(true);
  const [leadOpen, setLeadOpen] = useState(false);
  const [activeImg, setActiveImg] = useState(0);

  // ---- User-submitted reviews with media ----
  const [userReviews, setUserReviews] = useState<UserReview[]>([]);
  const [draftRating, setDraftRating] = useState(5);
  const [draftComment, setDraftComment] = useState("");
  const [draftMedia, setDraftMedia] = useState<ReviewMedia[]>([]);

  const handleMediaPick = (e: React.ChangeEvent<HTMLInputElement>, type: "image" | "video") => {
    const files = Array.from(e.target.files || []);
    const max = type === "image" ? 5 : 2;
    const next: ReviewMedia[] = [];
    for (const f of files.slice(0, max)) {
      next.push({ id: `${Date.now()}-${Math.random()}`, url: URL.createObjectURL(f), type });
    }
    setDraftMedia((cur) => [...cur, ...next].slice(0, 6));
    e.target.value = "";
  };
  const removeDraftMedia = (mid: string) => setDraftMedia((cur) => cur.filter((m) => m.id !== mid));

  const submitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftComment.trim()) {
      toast({ title: "Please add a comment", variant: "destructive" });
      return;
    }
    setUserReviews((cur) => [{
      id: `u-${Date.now()}`,
      user: "You",
      company: "Verified Buyer",
      rating: draftRating,
      date: new Date().toISOString().slice(0, 10),
      comment: draftComment.trim(),
      media: draftMedia,
    }, ...cur]);
    setDraftComment("");
    setDraftRating(5);
    setDraftMedia([]);
    toast({ title: "Review posted", description: "Thanks for sharing your feedback!" });
  };

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    setActiveImg(0);
    window.scrollTo({ top: 0, behavior: "smooth" });
    ProductService.get(id).then(async (p) => {
      setProduct(p);
      if (p) {
        setSeller(await SellerService.get(p.sellerId));
        pushRecent(p.id);
      }
      setLoading(false);
    });
  }, [id]);

  const similar = useMemo(() => {
    if (!product) return [];
    return allProducts.filter((p) => p.categoryId === product.categoryId && p.id !== product.id).slice(0, 6);
  }, [product]);

  const recent = useMemo(() => {
    if (!product) return [];
    return recentlyViewed()
      .filter((x) => x !== product.id)
      .map((x) => allProducts.find((p) => p.id === x))
      .filter(Boolean)
      .slice(0, 6) as Product[];
  }, [product]);

  if (loading) return <Loader label="Fetching product…" />;
  if (!product) return <div className="container-page py-10"><EmptyState title="Product not found" /></div>;

  const gallery = product.images && product.images.length > 0 ? product.images : [product.image];
  const reviews = product.reviewsList || [];

  return (
    <div className="bg-muted/20 min-h-screen pb-12">
      {/* Breadcrumb */}
      <div className="bg-card border-b">
        <nav className="container-page text-xs text-muted-foreground py-3 truncate">
          <Link to="/" className="hover:text-primary">Home</Link>
          <span className="mx-1.5">/</span>
          <Link to="/products" className="hover:text-primary">Products</Link>
          <span className="mx-1.5">/</span>
          <Link to={`/products?category=${product.categoryId}`} className="hover:text-primary capitalize">{product.categoryId}</Link>
          <span className="mx-1.5">/</span>
          <span className="text-foreground font-medium">{product.name}</span>
        </nav>
      </div>

      <div className="container-page py-6 grid lg:grid-cols-[1.05fr_1fr_320px] gap-6">
        {/* Gallery */}
        <div>
          <div className="rounded-xl border border-border overflow-hidden bg-white shadow-sm">
            <ImageWithFallback
              src={gallery[activeImg]}
              alt={product.name}
              seed={`${product.id}-${activeImg}`}
              category={product.categoryId}
              className="w-full aspect-square object-cover"
            />
          </div>
          <div className="grid grid-cols-5 gap-2 mt-3">
            {gallery.map((g, i) => (
              <button
                key={i}
                onClick={() => setActiveImg(i)}
                className={`aspect-square rounded-md border-2 overflow-hidden bg-muted transition-all ${activeImg === i ? "border-accent shadow-md" : "border-border opacity-70 hover:opacity-100 hover:border-primary"}`}
              >
                <ImageWithFallback src={g} alt={`${product.name} view ${i + 1}`} seed={`${product.id}-thumb-${i}`} category={product.categoryId} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>

          {/* Trust signals strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-5">
            {[
              { icon: ShieldCheck, t: "Verified Supplier" },
              { icon: Truck, t: "Pan-India Delivery" },
              { icon: FileCheck, t: "ISO Certified" },
              { icon: Award, t: "Quality Assured" },
            ].map((f) => (
              <div key={f.t} className="bg-card border border-border rounded-md p-2.5 flex items-center gap-2">
                <div className="w-8 h-8 rounded bg-accent/10 text-accent grid place-items-center shrink-0">
                  <f.icon className="h-4 w-4" />
                </div>
                <span className="text-[11px] font-semibold leading-tight">{f.t}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Title + Specs */}
        <div>
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            {product.badge && <Badge className="bg-accent text-accent-foreground font-bold uppercase">{product.badge}</Badge>}
            {seller?.verified && <Badge className="bg-success text-success-foreground"><ShieldCheck className="h-3 w-3 mr-1" />Verified Seller</Badge>}
            {product.inStock ? <Badge variant="outline" className="border-success text-success">In Stock</Badge> : <Badge variant="destructive">Out of Stock</Badge>}
          </div>
          <h1 className="text-2xl md:text-3xl font-bold mb-2 leading-tight">{product.name}</h1>
          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4 flex-wrap">
            <StarRating value={product.rating} count={product.reviews} size="md" />
            <span className="flex items-center gap-1"><MapPin className="h-4 w-4" />{product.location}</span>
            <span className="flex items-center gap-1"><Building2 className="h-4 w-4" />Brand: <span className="text-foreground font-semibold">{product.brand}</span></span>
          </div>

          <div className="bg-gradient-to-r from-primary/5 to-accent/5 border border-primary/10 rounded-lg p-5 mb-5">
            <div className="text-xs text-muted-foreground uppercase tracking-wider font-bold">Approx Price</div>
            <div className="text-3xl font-extrabold mt-1 text-primary">
              ₹{product.price.toLocaleString("en-IN")}
              <span className="text-base font-normal text-muted-foreground"> / {product.unit}</span>
            </div>
            <div className="text-xs text-muted-foreground mt-1">
              Minimum Order Quantity: <span className="font-semibold text-foreground">{product.moq} {product.unit}</span>
            </div>
          </div>

          <h3 className="font-bold mb-2 text-base">Product Description</h3>
          <p className="text-sm text-muted-foreground leading-relaxed mb-5">{product.description}</p>

          {/* Specifications Table */}
          <h3 className="font-bold mb-2 text-base flex items-center gap-2">
            <FileCheck className="h-4 w-4 text-primary" /> Product Specifications
          </h3>
          <div className="border border-border rounded-lg overflow-hidden bg-card mb-5">
            <table className="w-full text-sm">
              <tbody>
                {(product.specs || []).map((s, i) => (
                  <tr key={s.name} className={i % 2 === 0 ? "bg-muted/30" : ""}>
                    <td className="py-2.5 px-4 font-semibold text-foreground/80 w-2/5 border-r border-border">{s.name}</td>
                    <td className="py-2.5 px-4 text-foreground">{s.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className="font-bold mb-2 text-base">Key Features</h3>
          <ul className="grid sm:grid-cols-2 gap-1.5 text-sm">
            {[
              "ISO 9001:2015 certified manufacturing",
              "Customisation available on bulk orders",
              "Pan-India delivery in 7–14 days",
              "Comprehensive warranty support",
              "Dedicated account manager",
              "Sample available before bulk order",
            ].map((f) => (
              <li key={f} className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-success mt-0.5 shrink-0" />{f}
              </li>
            ))}
          </ul>
        </div>

        {/* Sidebar: Seller + CTAs */}
        <aside className="lg:sticky lg:top-32 h-fit space-y-4">
          {seller && (
            <div className="bg-card border border-border rounded-lg p-5 shadow-sm">
              <Link to={`/sellers/${seller.id}`} className="flex items-center gap-3 group">
                <ImageWithFallback src={seller.logo} alt={seller.name} seed={seller.id} className="w-14 h-14 rounded-full object-cover ring-2 ring-primary/10" />
                <div className="min-w-0">
                  <div className="font-bold group-hover:text-primary truncate flex items-center gap-1.5">
                    {seller.name}
                    {seller.verified && <ShieldCheck className="h-4 w-4 text-success shrink-0" />}
                  </div>
                  <div className="text-xs text-muted-foreground flex items-center gap-1"><MapPin className="h-3 w-3" />{seller.location}</div>
                </div>
              </Link>
              <div className="grid grid-cols-3 gap-2 mt-4 text-center text-xs">
                <div className="bg-muted/40 rounded p-2"><div className="font-bold text-sm">{seller.yearsActive}+</div><div className="text-muted-foreground text-[10px]">Years</div></div>
                <div className="bg-muted/40 rounded p-2"><div className="font-bold text-sm">{seller.rating}★</div><div className="text-muted-foreground text-[10px]">Rating</div></div>
                <div className="bg-muted/40 rounded p-2"><div className="font-bold text-sm">{seller.responseRate}%</div><div className="text-muted-foreground text-[10px]">Response</div></div>
              </div>
              <p className="text-xs text-muted-foreground mt-3 line-clamp-3">{seller.about}</p>
            </div>
          )}

          <div className="bg-card border border-border rounded-lg p-5 space-y-2 shadow-sm">
            <Button onClick={() => setLeadOpen(true)} size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-bold shadow-md">
              Get Best Price
            </Button>
            <Button size="lg" variant="outline" className="w-full font-semibold" onClick={() => setLeadOpen(true)}>
              <MessageSquare className="h-4 w-4 mr-2" />Send Inquiry
            </Button>
            <Button size="lg" variant="ghost" className="w-full font-semibold">
              <Phone className="h-4 w-4 mr-2" />View Number
            </Button>
            <div className="text-[11px] text-muted-foreground text-center pt-2 border-t flex items-center justify-center gap-1">
              <Clock className="h-3 w-3" /> Responds within 2 hours
            </div>
          </div>
        </aside>
      </div>

      {/* Reviews Section */}
      <div className="container-page mt-2">
        <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
          <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
            <div>
              <h2 className="text-xl font-bold">Buyer Reviews & Ratings</h2>
              <p className="text-sm text-muted-foreground mt-0.5">Real feedback from verified GoMart buyers</p>
            </div>
            <div className="flex items-center gap-4 bg-muted/40 px-4 py-2 rounded-lg">
              <div className="text-center">
                <div className="text-3xl font-extrabold text-primary leading-none">{product.rating.toFixed(1)}</div>
                <div className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider mt-1">out of 5</div>
              </div>
              <div>
                <StarRating value={product.rating} size="md" />
                <div className="text-xs text-muted-foreground mt-1">Based on {product.reviews} reviews</div>
              </div>
            </div>
          </div>

          {/* Write a review with media upload */}
          <form onSubmit={submitReview} className="border border-dashed border-border rounded-lg p-4 bg-muted/10 mb-6">
            <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
              <h3 className="font-bold text-sm flex items-center gap-2"><Star className="h-4 w-4 text-warning" /> Write a Review</h3>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button type="button" key={n} onClick={() => setDraftRating(n)} aria-label={`Rate ${n}`}>
                    <Star className={`h-5 w-5 ${n <= draftRating ? "fill-warning text-warning" : "text-muted-foreground"}`} />
                  </button>
                ))}
              </div>
            </div>
            <Textarea
              value={draftComment}
              onChange={(e) => setDraftComment(e.target.value)}
              placeholder="Share your experience with this product…"
              rows={3}
              className="bg-card mb-3"
            />
            {draftMedia.length > 0 && (
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mb-3">
                {draftMedia.map((m) => (
                  <div key={m.id} className="relative aspect-square rounded-md overflow-hidden border border-border bg-muted group">
                    {m.type === "image" ? (
                      <img src={m.url} alt="upload" className="w-full h-full object-cover" />
                    ) : (
                      <video src={m.url} className="w-full h-full object-cover" muted />
                    )}
                    <button
                      type="button"
                      onClick={() => removeDraftMedia(m.id)}
                      className="absolute top-1 right-1 bg-black/70 text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                      aria-label="Remove"
                    >
                      <X className="h-3 w-3" />
                    </button>
                    {m.type === "video" && (
                      <div className="absolute bottom-1 left-1 bg-black/70 text-white rounded px-1.5 py-0.5 text-[9px] font-bold uppercase">Video</div>
                    )}
                  </div>
                ))}
              </div>
            )}
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex gap-2">
                <label className="cursor-pointer inline-flex items-center gap-1.5 text-xs font-semibold border border-border rounded-md px-3 py-2 hover:bg-muted transition-colors">
                  <ImagePlus className="h-4 w-4" /> Add Photos
                  <input type="file" accept="image/*" multiple hidden onChange={(e) => handleMediaPick(e, "image")} />
                </label>
                <label className="cursor-pointer inline-flex items-center gap-1.5 text-xs font-semibold border border-border rounded-md px-3 py-2 hover:bg-muted transition-colors">
                  <Video className="h-4 w-4" /> Add Video
                  <input type="file" accept="video/*" multiple hidden onChange={(e) => handleMediaPick(e, "video")} />
                </label>
              </div>
              <Button type="submit" className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold">Post Review</Button>
            </div>
          </form>

          {reviews.length === 0 && userReviews.length === 0 ? (
            <div className="text-sm text-muted-foreground py-6 text-center">No reviews yet.</div>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {[...userReviews.map((r) => ({ ...r })), ...reviews.map((r) => ({ ...r, media: [] as ReviewMedia[] }))].map((r) => (
                <div key={r.id} className="border border-border rounded-lg p-4 bg-muted/20 hover:bg-muted/40 transition-colors">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-full bg-primary text-primary-foreground grid place-items-center font-bold text-sm">
                        {r.user[0]}
                      </div>
                      <div>
                        <div className="font-semibold text-sm leading-tight flex items-center gap-1.5">
                          {r.user}
                          {r.user === "You" && <Badge className="bg-success text-success-foreground text-[9px] px-1.5 py-0">NEW</Badge>}
                        </div>
                        <div className="text-[11px] text-muted-foreground">{r.company}</div>
                      </div>
                    </div>
                    <div className="text-[11px] text-muted-foreground">{r.date}</div>
                  </div>
                  <StarRating value={r.rating} size="xs" />
                  <p className="text-sm text-foreground/80 mt-2 leading-relaxed">{r.comment}</p>
                  {r.media && r.media.length > 0 && (
                    <div className="grid grid-cols-4 gap-1.5 mt-3">
                      {r.media.map((m) => (
                        <a key={m.id} href={m.url} target="_blank" rel="noreferrer" className="relative aspect-square rounded-md overflow-hidden border border-border bg-muted block">
                          {m.type === "image" ? (
                            <img src={m.url} alt="review media" className="w-full h-full object-cover hover:scale-105 transition-transform" loading="lazy" />
                          ) : (
                            <>
                              <video src={m.url} className="w-full h-full object-cover" muted />
                              <div className="absolute inset-0 grid place-items-center bg-black/30">
                                <Video className="h-5 w-5 text-white drop-shadow" />
                              </div>
                            </>
                          )}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Similar Products */}
      {similar.length > 0 && (
        <div className="container-page mt-6">
          <div className="flex items-end justify-between mb-3">
            <div>
              <h2 className="text-xl font-bold">Similar Products</h2>
              <p className="text-sm text-muted-foreground mt-0.5">Other products in this category</p>
            </div>
            <Link to={`/products?category=${product.categoryId}`} className="text-sm text-primary hover:underline font-semibold">View all →</Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {similar.map((p) => <ProductCard key={p.id} product={p} onContact={() => setLeadOpen(true)} />)}
          </div>
        </div>
      )}

      {/* Recently Viewed */}
      {recent.length > 0 && (
        <div className="container-page mt-6">
          <div className="flex items-end justify-between mb-3">
            <h2 className="text-xl font-bold">🕒 Recently Viewed</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {recent.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      )}

      <LeadModal product={product} open={leadOpen} onClose={() => setLeadOpen(false)} />
    </div>
  );
};

export default ProductDetail;

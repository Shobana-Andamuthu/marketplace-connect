import { useEffect, useState } from "react";
import { MobileLoginModal } from "@/components/MobileLoginModal";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";
import { LeadService } from "@/services/api";
import type { Product } from "@/data/mockData";
import { sellers } from "@/data/mockData";
import { useAuth } from "@/context/AuthContext";
import { useNotifications } from "@/context/NotificationContext";
import { ImageWithFallback } from "@/components/ImageWithFallback";
import { StarRating } from "@/components/StarRating";
import { MapPin, ShieldCheck, Send, Phone } from "lucide-react";

export const LeadModal = ({ product, open, onClose }: { product: Product | null; open: boolean; onClose: () => void }) => {
  const { user } = useAuth();
  const { push } = useNotifications();
  const [productName, setProductName] = useState("");
  const [qty, setQty] = useState<number>(1);
  const [mobile, setMobile] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Reset/prefill whenever a NEW product is selected — guarantees dynamic content per click.
  useEffect(() => {
    if (product) {
      setProductName(product.name);
      setQty(product.moq || 1);
      setMessage("");
      setMobile("");
    }
  }, [product?.id]);

  // Auth gate: if not logged in, show login modal instead of inquiry form
  if (product && !user) {
    return (
      <MobileLoginModal
        open={open}
        onClose={onClose}
        title="Sign in to contact seller"
        description="Enter your mobile number to send an inquiry"
      />
    );
  }
  if (!product) return null;
  const seller = sellers.find((s) => s.id === product.sellerId);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (mobile.length !== 10) {
      toast({ title: "Invalid mobile", description: "Enter a valid 10-digit number.", variant: "destructive" });
      return;
    }
    setSubmitting(true);
    try {
      await LeadService.create({
        productId: product.id, qty, message,
        buyerName: user?.name || "Guest", buyerCompany: user?.company || "—",
      });
      push({ title: "Inquiry sent", message: `Your inquiry for ${product.name} was sent.`, kind: "lead" });
      toast({ title: "Inquiry sent ✓", description: "The seller will get back to you within 24 hours." });
      onClose();
    } catch {
      toast({ title: "Could not send inquiry", description: "Please try again.", variant: "destructive" });
    } finally { setSubmitting(false); }
  };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-2xl p-0 overflow-hidden border-t-4 border-t-accent">
        <DialogHeader className="px-5 pt-5 pb-3 border-b">
          <DialogTitle className="text-lg font-bold">Get Best Price</DialogTitle>
          <p className="text-xs text-muted-foreground">Send inquiry directly to verified seller</p>
        </DialogHeader>

        <div className="grid md:grid-cols-[200px_1fr] gap-5 p-5">
          {/* Product context — dynamic per product */}
          <div className="space-y-3">
            <div className="aspect-square rounded-lg overflow-hidden border bg-muted">
              <ImageWithFallback
                src={product.image}
                alt={product.name}
                seed={product.id}
                category={product.categoryId}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h3 className="text-sm font-bold leading-tight line-clamp-2">{product.name}</h3>
              <div className="mt-1 flex items-baseline gap-1">
                <span className="text-lg font-extrabold text-primary">₹{product.price.toLocaleString("en-IN")}</span>
                <span className="text-[11px] text-muted-foreground">/ {product.unit}</span>
              </div>
              <StarRating value={product.rating} count={product.reviews} size="xs" />
              <div className="mt-1.5 text-[11px] text-muted-foreground flex items-center gap-1">
                <MapPin className="h-3 w-3" /> {product.location}
              </div>
              <div className="mt-2 rounded-md border bg-muted/40 px-2 py-1.5 text-[11px]">
                <div className="font-semibold truncate flex items-center gap-1">
                  {seller?.name || "Seller"}
                  {seller?.verified && <ShieldCheck className="h-3 w-3 text-success" />}
                </div>
                <div className="text-muted-foreground">MOQ: {product.moq} {product.unit}</div>
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={submit} className="space-y-3">
            <div className="grid gap-1.5">
              <Label className="text-xs font-bold uppercase tracking-wide">Product</Label>
              <Input value={productName} onChange={(e) => setProductName(e.target.value)} className="h-10 font-medium" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="grid gap-1.5">
                <Label className="text-xs font-bold uppercase tracking-wide">Quantity ({product.unit})</Label>
                <Input type="number" min={product.moq} value={qty} onChange={(e) => setQty(Number(e.target.value))} className="h-10" />
              </div>
              <div className="grid gap-1.5">
                <Label className="text-xs font-bold uppercase tracking-wide">Mobile</Label>
                <div className="flex rounded-md overflow-hidden border focus-within:ring-1 focus-within:ring-ring">
                  <div className="bg-muted px-2.5 flex items-center text-xs font-bold border-r">+91</div>
                  <Input
                    required
                    maxLength={10}
                    placeholder="10-digit number"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value.replace(/\D/g, ""))}
                    className="h-10 border-0 rounded-none focus-visible:ring-0"
                  />
                </div>
              </div>
            </div>
            <div className="grid gap-1.5">
              <Label className="text-xs font-bold uppercase tracking-wide">Message to seller</Label>
              <Textarea
                rows={3}
                placeholder={`I'm interested in "${product.name}". Please share best quote, delivery time and payment terms.`}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="resize-none"
              />
            </div>

            <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2 pt-1">
              <Button type="button" variant="outline" onClick={onClose} className="sm:w-auto">
                <Phone className="h-4 w-4 mr-1.5" /> Call later
              </Button>
              <Button type="submit" disabled={submitting} className="bg-accent text-accent-foreground hover:bg-accent/90 font-bold">
                {submitting ? "Sending…" : (<>Send Inquiry <Send className="h-4 w-4 ml-1.5" /></>)}
              </Button>
            </div>
            <p className="text-[10px] text-muted-foreground text-center">
              By submitting, you agree to GoMart Terms of Use and Privacy Policy.
            </p>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
};

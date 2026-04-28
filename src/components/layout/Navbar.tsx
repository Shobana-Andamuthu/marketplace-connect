import { Link, useNavigate } from "react-router-dom";
import { Bell, Search, ShoppingBag, User as UserIcon, Menu, MessageSquare, LogOut, MapPin, Store, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { MobileLoginModal } from "@/components/MobileLoginModal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ImageWithFallback } from "@/components/ImageWithFallback";
import { useAuth } from "@/context/AuthContext";
import { useNotifications } from "@/context/NotificationContext";
import { ProductService } from "@/services/api";
import type { Product } from "@/data/mockData";
import { NotificationsPanel } from "@/components/NotificationsPanel";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export const Navbar = () => {
  const { user, logout } = useAuth();
  const { unread } = useNotifications();
  const nav = useNavigate();
  const [q, setQ] = useState("");
  const [suggest, setSuggest] = useState<Product[]>([]);
  const [open, setOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [loginRedirect, setLoginRedirect] = useState<string | undefined>(undefined);
  const wrapRef = useRef<HTMLFormElement>(null);

  const requireAuth = (redirect: string) => {
    if (user) { nav(redirect); return; }
    setLoginRedirect(redirect);
    setLoginOpen(true);
  };

  useEffect(() => {
    if (!q) { setSuggest([]); return; }
    let cancel = false;
    ProductService.search(q).then((r) => { if (!cancel) setSuggest(r.slice(0, 5)); });
    return () => { cancel = true; };
  }, [q]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("click", onClick);
    return () => window.removeEventListener("click", onClick);
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (q.trim()) nav(`/products?q=${encodeURIComponent(q.trim())}`);
    setOpen(false);
  };

  const dashboardPath =
    user?.role === "admin" ? "/admin" : user?.role === "seller" ? "/seller" : "/buyer";

  return (
    <header className="sticky top-0 z-40 bg-background/95 backdrop-blur border-b border-border shadow-sm">
      <div className="container-page flex items-center gap-3 h-16">
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <div className="w-9 h-9 rounded-md bg-primary grid place-items-center text-primary-foreground font-extrabold text-lg">G</div>
          <span className="font-extrabold text-xl hidden sm:block text-primary">Go<span className="text-accent">Mart</span></span>
        </Link>

        <button className="hidden lg:flex items-center gap-1 text-xs text-foreground/80 hover:text-primary border border-border rounded-md px-2 h-9 shrink-0">
          <MapPin className="h-3.5 w-3.5 text-primary" />
          <span className="font-medium">All India</span>
          <ChevronDown className="h-3 w-3" />
        </button>

        <form onSubmit={submit} className="relative flex-1 max-w-3xl" ref={wrapRef}>
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            value={q}
            onChange={(e) => { setQ(e.target.value); setOpen(true); }}
            onFocus={() => setOpen(true)}
            placeholder="Search products, suppliers, services..."
            className="pl-10 h-11 bg-muted/40 border-border focus-visible:ring-primary"
          />
          {open && suggest.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-popover border border-border rounded-md shadow-lg overflow-hidden animate-fade-in z-50">
              {suggest.map((p) => (
                <Link
                  key={p.id}
                  to={`/products/${p.id}`}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 px-3 py-2 hover:bg-muted transition-colors"
                >
                  <ImageWithFallback src={p.image} alt={p.name} seed={p.id} className="w-10 h-10 rounded object-cover" />
                  <div className="min-w-0">
                    <div className="text-sm font-medium truncate">{p.name}</div>
                    <div className="text-xs text-muted-foreground">{p.location} • ₹{p.price.toLocaleString("en-IN")}</div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </form>

        <nav className="hidden md:flex items-center gap-1">
          <Button variant="ghost" size="sm" asChild><Link to="/products">Products</Link></Button>
          <Button size="sm" asChild className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold gap-1">
            <Link to="/sell-onboarding"><Store className="h-4 w-4" />Sell on GoMart</Link>
          </Button>
        </nav>

        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="relative" onClick={() => setNotifOpen(true)} aria-label="Notifications">
            <Bell className="h-5 w-5" />
            {unread > 0 && (
              <span className="absolute top-1 right-1 min-w-4 h-4 px-1 grid place-items-center rounded-full bg-accent text-accent-foreground text-[10px] font-bold animate-pulse-glow">
                {unread}
              </span>
            )}
          </Button>
          <Button variant="ghost" size="icon" aria-label="Messages" onClick={() => requireAuth("/chat")}>
            <MessageSquare className="h-5 w-5" />
          </Button>

          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="gap-2">
                  <div className="w-7 h-7 rounded-full bg-primary text-primary-foreground grid place-items-center text-xs font-semibold">
                    {user.name[0]?.toUpperCase()}
                  </div>
                  <span className="hidden sm:inline">{user.name.split(" ")[0]}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-52">
                <DropdownMenuLabel>
                  <div className="text-sm">{user.name}</div>
                  <div className="text-xs text-muted-foreground capitalize">{user.role}</div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild><Link to={dashboardPath}><ShoppingBag className="h-4 w-4 mr-2" />Dashboard</Link></DropdownMenuItem>
                <DropdownMenuItem onClick={() => { logout(); nav("/"); }}><LogOut className="h-4 w-4 mr-2" />Logout</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Button variant="ghost" size="sm" asChild><Link to="/login"><UserIcon className="h-4 w-4 mr-1" />Login</Link></Button>
              <Button variant="default" size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90" asChild>
                <Link to="/register">Join Free</Link>
              </Button>
            </>
          )}
          <Button variant="ghost" size="icon" className="md:hidden" aria-label="Menu"><Menu className="h-5 w-5" /></Button>
        </div>
      </div>

      <NotificationsPanel open={notifOpen} onClose={() => setNotifOpen(false)} />
      <MobileLoginModal
        open={loginOpen}
        onClose={() => setLoginOpen(false)}
        onSuccessRedirect={loginRedirect}
        title="Sign In to Continue"
        description="Enter your mobile number to access messages and your GoMart account"
      />
    </header>
  );
};

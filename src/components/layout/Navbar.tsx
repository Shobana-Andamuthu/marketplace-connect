import { Link, useLocation, useNavigate } from "react-router-dom";
import { Bell, Search, ShoppingBag, User as UserIcon, Menu, MessageSquare, LogOut, MapPin, Store, ChevronDown, Globe2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { MobileLoginModal } from "@/components/MobileLoginModal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ImageWithFallback } from "@/components/ImageWithFallback";
import { useAuth } from "@/context/AuthContext";
import { useNotifications } from "@/context/NotificationContext";
import { ProductService, CategoryService } from "@/services/api";
import type { Category, Product } from "@/data/mockData";
import { NotificationsPanel } from "@/components/NotificationsPanel";
import { PostRequirementModal } from "@/components/PostRequirementModal";
import { locations } from "@/data/mockData";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export const Navbar = () => {
  const { user, logout } = useAuth();
  const { unread } = useNotifications();
  const nav = useNavigate();
  const loc = useLocation();
  const [q, setQ] = useState("");
  const [suggest, setSuggest] = useState<Product[]>([]);
  const [open, setOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [reqOpen, setReqOpen] = useState(false);
  const [locValue, setLocValue] = useState("All India");
  const [loginRedirect, setLoginRedirect] = useState<string | undefined>(undefined);
  const [cats, setCats] = useState<Category[]>([]);
  const [catMenuOpen, setCatMenuOpen] = useState(false);
  const wrapRef = useRef<HTMLFormElement>(null);
  const catMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => { CategoryService.list().then(setCats); }, []);

  // Close dropdowns on route change
  useEffect(() => { setCatMenuOpen(false); setOpen(false); }, [loc.pathname, loc.search]);

  const activeCat = new URLSearchParams(loc.search).get("category") || "";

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
      const t = e.target as Node;
      if (wrapRef.current && !wrapRef.current.contains(t)) setOpen(false);
      if (catMenuRef.current && !catMenuRef.current.contains(t)) setCatMenuOpen(false);
    };
    window.addEventListener("click", onClick);
    return () => window.removeEventListener("click", onClick);
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (q.trim()) {
      const locQuery = locValue !== "All India" ? `&location=${encodeURIComponent(locValue)}` : "";
      nav(`/products?q=${encodeURIComponent(q.trim())}${locQuery}`);
    }
    setOpen(false);
  };

  const dashboardPath =
    user?.role === "admin" ? "/admin" : user?.role === "seller" ? "/seller" : "/buyer";

  return (
    <header className="sticky top-0 z-40 bg-primary text-primary-foreground shadow-md flex flex-col">
      <div className="container-page flex items-center gap-3 h-[72px]">
        <Link to="/" className="flex items-center gap-2 shrink-0 mr-2 md:mr-6">
          <div className="w-10 h-10 rounded-md bg-white grid place-items-center text-primary font-extrabold text-xl shadow-inner">G</div>
          <span className="font-extrabold text-2xl hidden lg:block text-white">Go<span className="text-accent">Mart</span></span>
        </Link>

        {/* Integrated Search Form */}
        <form onSubmit={submit} className="relative flex-1 max-w-4xl flex items-center shadow-lg rounded-md bg-white text-foreground" ref={wrapRef}>
          {/* Location Dropdown */}
          <div className="hidden sm:flex items-center border-r border-border h-11 px-1 shrink-0 relative w-36 hover:bg-muted/50 rounded-l-md cursor-pointer">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <select 
              value={locValue} 
              onChange={e => setLocValue(e.target.value)}
              className="w-full h-full pl-9 pr-8 bg-transparent text-sm font-medium appearance-none outline-none cursor-pointer text-foreground/80"
            >
              <option value="All India">All India</option>
              {locations.map(l => <option key={l} value={l}>{l}</option>)}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 opacity-50 pointer-events-none" />
          </div>

          <div className="flex-1 relative h-11 flex items-center">
            <Input
              value={q}
              onChange={(e) => { setQ(e.target.value); setOpen(true); }}
              onFocus={() => setOpen(true)}
              placeholder="Search for Products, Manufacturers, Suppliers..."
              className="w-full h-full border-0 focus-visible:ring-0 bg-transparent text-base pl-3 pr-10"
            />
            {q && (
              <button type="button" onClick={() => setQ('')} className="absolute right-3 text-muted-foreground hover:text-foreground">
                <span className="text-xl leading-none">&times;</span>
              </button>
            )}
          </div>

          <Button type="submit" className="h-11 px-4 sm:px-8 bg-accent text-accent-foreground hover:bg-accent/90 rounded-l-none font-bold shadow-none text-base">
            <Search className="h-5 w-5 sm:mr-2" />
            <span className="hidden sm:inline">Search</span>
          </Button>

          {open && suggest.length > 0 && (
            <div className="absolute top-12 left-0 right-0 lg:left-36 mt-1 bg-card border border-border rounded-md shadow-xl overflow-hidden animate-fade-in z-50">
              {suggest.map((p) => (
                <Link
                  key={p.id}
                  to={`/products/${p.id}`}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 px-3 py-2.5 hover:bg-muted transition-colors border-b border-border/50 last:border-b-0"
                >
                  <ImageWithFallback src={p.image} alt={p.name} seed={p.id} category={p.categoryId} className="w-12 h-12 rounded object-cover" />
                  <div className="min-w-0">
                    <div className="text-sm font-semibold truncate text-foreground">{p.name}</div>
                    <div className="text-xs text-muted-foreground">{p.location} • <span className="font-bold text-foreground">₹{p.price.toLocaleString("en-IN")}</span></div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </form>

        <nav className="hidden xl:flex items-center gap-1 shrink-0 ml-4">
          <Button variant="ghost" size="sm" asChild className="text-primary-foreground/90 hover:text-white hover:bg-white/10 font-semibold text-[13px]"><Link to="/products"><ShoppingBag className="w-4 h-4 mr-1" /> Buy</Link></Button>
          <Button variant="ghost" size="sm" asChild className="text-primary-foreground/90 hover:text-white hover:bg-white/10 font-semibold text-[13px]"><Link to="/sell-onboarding"><Store className="w-4 h-4 mr-1" /> Sell</Link></Button>
        </nav>

        <div className="flex items-center gap-1 md:gap-3 shrink-0 ml-auto xl:ml-0">
          {/* Post Requirement Button Desktop */}
          <Button onClick={() => setReqOpen(true)} className="hidden md:flex bg-success text-success-foreground hover:bg-success/90 font-bold items-center gap-1 shadow-md animate-pulse-glow" size="sm">
            Post Requirement
          </Button>

          <Button variant="ghost" size="icon" className="relative hover:bg-white/10 text-white" onClick={() => setNotifOpen(true)} aria-label="Notifications">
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
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="gap-1.5 font-bold hover:bg-white/10 hover:text-white px-2">
                  <UserIcon className="h-5 w-5 opacity-90" />
                  <div className="hidden sm:flex flex-col items-start leading-[1.1] text-left">
                    <span className="text-[10px] uppercase font-bold opacity-75 tracking-wider">Sign In</span>
                    <span className="text-sm font-semibold flex items-center gap-1">Join Free <ChevronDown className="h-3 w-3" /></span>
                  </div>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 p-2">
                <div className="flex flex-col gap-2 p-2 mb-2">
                  <p className="text-sm font-medium text-center">Welcome to GoMart</p>
                  <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90" asChild>
                    <Link to="/login">Sign In</Link>
                  </Button>
                  <div className="text-center text-xs text-muted-foreground mt-1">
                    New user? <Link to="/register" className="text-primary hover:underline">Join Free</Link>
                  </div>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild><Link to="/login" className="cursor-pointer py-2"><UserIcon className="h-4 w-4 mr-2" />My Profile</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link to="/login" className="cursor-pointer py-2"><ShoppingBag className="h-4 w-4 mr-2" />Orders</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link to="/login" className="cursor-pointer py-2"><MessageSquare className="h-4 w-4 mr-2" />Messages</Link></DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
          <Button variant="ghost" size="icon" className="md:hidden hover:bg-white/10 text-white" aria-label="Menu"><Menu className="h-6 w-6" /></Button>
        </div>
      </div>
      
      {/* Secondary Header — Dynamic categories */}
      <div className="hidden md:block bg-background text-foreground border-b shadow-sm w-full relative">
        <div className="container-page flex items-center h-11 gap-1 text-sm font-medium">
          {/* All Categories trigger */}
          <div ref={catMenuRef} className="relative">
            <button
              onClick={() => setCatMenuOpen((v) => !v)}
              className={`h-11 px-3 flex items-center gap-1.5 font-bold border-b-2 transition-colors ${catMenuOpen ? "border-accent text-accent" : "border-transparent hover:text-accent"}`}
            >
              <Menu className="h-4 w-4" /> All Categories <ChevronDown className={`h-3.5 w-3.5 transition-transform ${catMenuOpen ? "rotate-180" : ""}`} />
            </button>

            {catMenuOpen && (
              <div className="absolute left-0 top-full z-50 w-[720px] max-w-[92vw] bg-card border border-border shadow-2xl rounded-b-lg p-4 animate-fade-in">
                <div className="grid grid-cols-3 gap-2">
                  {cats.map((c) => (
                    <Link
                      key={c.id}
                      to={`/products?category=${c.id}`}
                      onClick={() => setCatMenuOpen(false)}
                      className={`flex items-center gap-3 p-2 rounded hover:bg-muted transition-colors group ${activeCat === c.id ? "bg-accent/10" : ""}`}
                    >
                      <ImageWithFallback src={c.image} alt={c.name} seed={`cat-${c.id}`} category={c.id} className="w-10 h-10 rounded object-cover shrink-0" />
                      <div className="min-w-0">
                        <div className={`text-[13px] font-semibold truncate group-hover:text-primary ${activeCat === c.id ? "text-primary" : ""}`}>{c.name}</div>
                        <div className="text-[11px] text-muted-foreground">{c.count.toLocaleString()} products</div>
                      </div>
                    </Link>
                  ))}
                </div>
                <div className="mt-3 pt-3 border-t flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Browse {cats.length}+ industries on GoMart</span>
                  <Link to="/products" onClick={() => setCatMenuOpen(false)} className="text-primary font-bold hover:underline">View all products →</Link>
                </div>
              </div>
            )}
          </div>

          <div className="w-px h-4 bg-border mx-2"></div>

          {/* Featured category quick links — driven by data */}
          {cats.slice(0, 5).map((c) => (
            <Link
              key={c.id}
              to={`/products?category=${c.id}`}
              className={`px-2.5 h-11 flex items-center border-b-2 transition-colors text-[13px] ${activeCat === c.id ? "border-accent text-accent font-bold" : "border-transparent hover:text-accent text-foreground/80"}`}
            >
              {c.name}
            </Link>
          ))}

          <div className="ml-auto flex items-center gap-4 text-[13px]">
            <Link to="/exporters" className="hover:text-primary flex items-center gap-1.5 font-semibold"><Globe2 className="h-4 w-4 text-primary"/> GoMart Export</Link>
            <Link to="/sell-onboarding" className="hover:text-primary flex items-center gap-1.5 font-semibold"><Store className="h-4 w-4 text-accent"/> Sell on GoMart</Link>
            <Link to="/contact" className="hover:text-primary">Help</Link>
          </div>
        </div>
      </div>

      <NotificationsPanel open={notifOpen} onClose={() => setNotifOpen(false)} />
      <PostRequirementModal open={reqOpen} onClose={() => setReqOpen(false)} />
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

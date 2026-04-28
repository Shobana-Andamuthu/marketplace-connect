import { Building2, Users, Globe2, Target } from "lucide-react";

const About = () => (
  <div className="bg-muted/20">
    <section className="gradient-hero text-primary-foreground py-16">
      <div className="container-page">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-3">About GoMart</h1>
        <p className="text-lg text-white/85 max-w-2xl">
          India's most trusted B2B marketplace — connecting verified buyers and sellers across 100+ industries.
        </p>
      </div>
    </section>
    <section className="container-page py-12 grid md:grid-cols-2 gap-10">
      <div>
        <h2 className="text-2xl font-bold mb-3">Our Mission</h2>
        <p className="text-muted-foreground leading-relaxed">
          To empower Indian MSMEs by providing a trusted platform to discover, connect, and transact with
          verified businesses across the country. We believe commerce should be simple, transparent, and fair.
        </p>
        <h2 className="text-2xl font-bold mt-8 mb-3">Our Story</h2>
        <p className="text-muted-foreground leading-relaxed">
          Founded in 2024, GoMart has grown into a thriving marketplace with over 50,000 suppliers and
          2 lakh+ active buyers. From raw materials to finished goods, machinery to services — we bring
          India's businesses together.
        </p>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {[
          { icon: Building2, n: "50K+", l: "Verified Suppliers" },
          { icon: Users, n: "2L+", l: "Active Buyers" },
          { icon: Globe2, n: "200+", l: "Cities Covered" },
          { icon: Target, n: "1M+", l: "Products Listed" },
        ].map((s) => (
          <div key={s.l} className="bg-card border border-border rounded-xl p-6 text-center shadow-sm">
            <div className="w-12 h-12 mx-auto rounded-lg bg-accent-soft text-accent grid place-items-center mb-3">
              <s.icon className="h-6 w-6" />
            </div>
            <div className="text-2xl font-extrabold text-primary">{s.n}</div>
            <div className="text-sm text-muted-foreground">{s.l}</div>
          </div>
        ))}
      </div>
    </section>
  </div>
);

export default About;

import { Heart } from "lucide-react";

const Footer = () => {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-card py-16">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-display font-bold text-lg">L</span>
              </div>
              <span className="font-display font-bold text-xl text-primary">
                LafiyaLink
              </span>
            </div>
            <p className="text-muted-foreground text-sm max-w-sm leading-relaxed">
              Connecting Africa's healthcare ecosystem through technology — 
              ensuring every mother and child receives continuous, quality care.
            </p>
          </div>

          <div>
            <h4 className="font-display font-semibold text-foreground mb-4 text-sm">Quick Links</h4>
            <ul className="space-y-2">
              {["What We Do", "Products", "Who We Serve", "Impact", "About"].map((l) => (
                <li key={l}>
                  <button
                    onClick={() => scrollTo(`#${l.toLowerCase().replace(/ /g, "-")}`)}
                    className="text-muted-foreground text-sm hover:text-primary transition-colors"
                  >
                    {l}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-foreground mb-4 text-sm">Products</h4>
            <ul className="space-y-2">
              {["MamaCare", "Digital Health Records", "Provider Dashboard"].map((p) => (
                <li key={p}>
                  <button
                    onClick={() => scrollTo("#products")}
                    className="text-muted-foreground text-sm hover:text-primary transition-colors"
                  >
                    {p}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} LafiyaLink Africa. All rights reserved.
          </p>
          <p className="text-muted-foreground text-sm flex items-center gap-1">
            Built with <Heart className="w-3 h-3 text-primary" /> for Africa
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

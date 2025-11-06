import { Facebook, Instagram, Youtube } from "lucide-react";
import logo from "@/assets/logo.webp";

const Footer = () => {
  const footerLinks = {
    institucional: [
      { label: "Sobre Nós", href: "#" },
      { label: "Contato", href: "#" },
      { label: "Trabalhe Conosco", href: "#" },
      { label: "Blog", href: "#" },
    ],
    ajuda: [
      { label: "Como Comprar", href: "#" },
      { label: "Formas de Pagamento", href: "#" },
      { label: "Política de Privacidade", href: "#" },
      { label: "Trocas e Devoluções", href: "#" },
    ],
    categorias: [
      { label: "Chás Verdes", href: "#" },
      { label: "Chás Pretos", href: "#" },
      { label: "Chás Brancos", href: "#" },
      { label: "Acessórios", href: "#" },
    ],
  };

  return (
    <footer className="bg-card border-t border-border mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={logo} alt="Bule de Chá" className="h-12 w-12" />
              <h3 className="text-xl font-bold text-primary">Bule de Chá</h3>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Os melhores chás e acessórios para momentos especiais.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors"
              >
                <Facebook className="h-5 w-5 text-primary" />
              </a>
              <a
                href="#"
                className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors"
              >
                <Instagram className="h-5 w-5 text-primary" />
              </a>
              <a
                href="#"
                className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors"
              >
                <Youtube className="h-5 w-5 text-primary" />
              </a>
            </div>
          </div>

          {/* Links sections */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Institucional</h4>
            <ul className="space-y-2">
              {footerLinks.institucional.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Ajuda</h4>
            <ul className="space-y-2">
              {footerLinks.ajuda.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Categorias</h4>
            <ul className="space-y-2">
              {footerLinks.categorias.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            © 2024 Bule de Chá. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import collectionBanner from "@/assets/collection-banner.jpg";

const NewsletterPopup = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      const hasSeenPopup = sessionStorage.getItem("newsletter-popup-seen");
      if (!hasSeenPopup) {
        setIsOpen(true);
      }
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sessionStorage.setItem("newsletter-popup-seen", "true");
    setIsOpen(false);
    // Handle newsletter signup
  };

  const handleClose = () => {
    sessionStorage.setItem("newsletter-popup-seen", "true");
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[600px] p-0 overflow-hidden">
        <button
          onClick={handleClose}
          className="absolute right-4 top-4 z-10 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground"
        >
          <X className="h-4 w-4" />
          <span className="sr-only">Fechar</span>
        </button>
        
        <div className="grid md:grid-cols-2">
          {/* Image side */}
          <div className="hidden md:block relative h-full min-h-[400px]">
            <img
              src={collectionBanner}
              alt="Newsletter"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-background/20" />
          </div>

          {/* Form side */}
          <div className="p-8 flex flex-col justify-center">
            <DialogHeader className="text-left mb-6">
              <DialogTitle className="text-2xl font-bold text-primary mb-2">
                Cadastre-se em nossa newsletter
              </DialogTitle>
              <DialogDescription className="text-base">
                e ganhe <strong className="text-accent font-bold">10% OFF</strong> em sua primeira compra.
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Input
                  type="email"
                  placeholder="Seu e-mail"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full"
                />
              </div>
              <Button type="submit" className="w-full" size="lg">
                eu quero!
              </Button>
            </form>

            <p className="text-xs text-muted-foreground mt-4">
              Ao se cadastrar, você concorda com nossa Política de Privacidade
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default NewsletterPopup;

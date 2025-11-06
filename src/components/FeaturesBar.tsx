import { Truck, CreditCard, MessageCircle, Gift } from "lucide-react";

const FeaturesBar = () => {
  const features = [
    {
      icon: Truck,
      title: "Frete Grátis",
      description: "Para todo o Brasil acima de R$ 199",
    },
    {
      icon: CreditCard,
      title: "Pagamento",
      description: "em até 4x sem juros no cartão",
    },
    {
      icon: MessageCircle,
      title: "Dúvidas?",
      description: "Fale conosco pelo WhatsApp",
    },
    {
      icon: Gift,
      title: "Cashback",
      description: "em todas as compras",
    },
  ];

  return (
    <section className="border-y border-border bg-card py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="flex items-start gap-4">
              <div className="shrink-0">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesBar;

import { Button } from "@/components/ui/button";
import collectionBanner from "@/assets/collection-banner.jpg";
import giftSet from "@/assets/gift-set.jpg";
import accessories from "@/assets/accessories.jpg";

const CollectionsGrid = () => {
  const collections = [
    {
      title: "Coleção Vapt Vupt",
      subtitle: "Os favoritos prontos para você",
      image: collectionBanner,
      size: "large",
    },
    {
      title: "Kits Presente",
      subtitle: "O presente perfeito",
      image: giftSet,
      size: "medium",
    },
    {
      title: "Acessórios",
      subtitle: "Tudo para seu chá",
      image: accessories,
      size: "medium",
    },
  ];

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Large featured collection */}
          <div className="lg:row-span-2 relative group overflow-hidden rounded-lg shadow-lg">
            <div className="aspect-[4/5] lg:aspect-auto lg:h-full relative">
              <img
                src={collections[0].image}
                alt={collections[0].title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/50 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8 text-primary-foreground">
                <h3 className="text-3xl font-bold mb-2">{collections[0].title}</h3>
                <p className="text-lg mb-4 opacity-90">{collections[0].subtitle}</p>
                <Button variant="secondary" size="lg">
                  COMPRAR AGORA ▶
                </Button>
              </div>
            </div>
          </div>

          {/* Smaller collections */}
          {collections.slice(1).map((collection, index) => (
            <div
              key={index}
              className="relative group overflow-hidden rounded-lg shadow-lg"
            >
              <div className="aspect-[16/10] relative">
                <img
                  src={collection.image}
                  alt={collection.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/50 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-primary-foreground">
                  <h3 className="text-2xl font-bold mb-2">{collection.title}</h3>
                  <p className="text-sm mb-4 opacity-90">{collection.subtitle}</p>
                  <Button variant="secondary">COMPRAR AGORA ▶</Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CollectionsGrid;

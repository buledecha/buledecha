import Header from "@/components/Header";
import Hero from "@/components/Hero";
import FeaturesBar from "@/components/FeaturesBar";
import CollectionsGrid from "@/components/CollectionsGrid";
import NewsletterPopup from "@/components/NewsletterPopup";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <FeaturesBar />
        <CollectionsGrid />
      </main>
      <Footer />
      <NewsletterPopup />
    </div>
  );
};

export default Index;

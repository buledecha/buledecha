import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import heroImage from "@/assets/hero-tea.jpg";

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "BLACK FRIDAY",
      subtitle: "DESCONTOS ASSIM NEM NA BLACK FRIDAY!",
      discount: "até 30% OFF",
      description: "EM BENDS QUE NÃO VOLTAM MAIS",
      image: heroImage,
    },
  ];

  return (
    <section className="relative w-full h-[500px] lg:h-[600px] overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-700 ${
            currentSlide === index ? "opacity-100" : "opacity-0"
          }`}
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/50" />
          </div>
          
          <div className="relative container mx-auto px-4 h-full flex items-center">
            <div className="max-w-2xl text-primary-foreground">
              <div className="inline-block px-4 py-2 bg-accent text-accent-foreground font-bold text-sm mb-4 rounded">
                {slide.title}
              </div>
              <h2 className="text-4xl lg:text-6xl font-bold mb-4 leading-tight">
                {slide.subtitle}
              </h2>
              <p className="text-5xl lg:text-7xl font-bold mb-2">
                {slide.discount}
              </p>
              <p className="text-lg lg:text-xl mb-8 opacity-90">
                {slide.description}
              </p>
              <Button size="lg" variant="secondary" className="font-semibold">
                APROVEITE
              </Button>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation arrows */}
      <Button
        variant="ghost"
        size="icon"
        className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-foreground hover:bg-primary-foreground/20"
        onClick={() => setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1))}
      >
        <ChevronLeft className="h-8 w-8" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className="absolute right-4 top-1/2 -translate-y-1/2 text-primary-foreground hover:bg-primary-foreground/20"
        onClick={() => setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1))}
      >
        <ChevronRight className="h-8 w-8" />
      </Button>

      {/* Dots indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-2 rounded-full transition-all ${
              currentSlide === index
                ? "w-8 bg-primary-foreground"
                : "w-2 bg-primary-foreground/50"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;

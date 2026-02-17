import { ArrowRight, Download, MessageSquare } from 'lucide-react';
import { PRODUCT } from '../../constants/product';
import Reveal from '../motion/Reveal';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export default function HeroSection() {
  const prefersReducedMotion = usePrefersReducedMotion();

  const handleRequestQuote = () => {
    window.open(PRODUCT.sourceUrl, '_blank', 'noopener,noreferrer');
  };

  const handleDownloadSpecs = () => {
    const element = document.getElementById('specs');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 md:pt-20"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(/assets/generated/hero-bg.dim_2400x1350.png)',
            filter: 'brightness(0.4)'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <Reveal>
            <div className="mb-6">
              <span className="inline-block px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-sm font-medium text-primary mb-4">
                {PRODUCT.description}
              </span>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              {PRODUCT.name}
              <span className="block text-primary mt-2">Mini Excavator</span>
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto">
              {PRODUCT.tagline}
            </p>
          </Reveal>

          <Reveal delay={300}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleRequestQuote}
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold text-lg hover:bg-primary/90 transition-all duration-200 hover:scale-105 hover:shadow-xl hover:shadow-primary/20"
              >
                Request a Quote
                <ArrowRight
                  size={20}
                  className={`${!prefersReducedMotion ? 'group-hover:translate-x-1 transition-transform' : ''}`}
                />
              </button>

              <button
                onClick={handleDownloadSpecs}
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-card border-2 border-border text-foreground rounded-lg font-semibold text-lg hover:border-primary hover:bg-accent transition-all duration-200 hover:scale-105"
              >
                View Specifications
                <Download
                  size={20}
                  className={`${!prefersReducedMotion ? 'group-hover:translate-y-1 transition-transform' : ''}`}
                />
              </button>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <div className={`w-6 h-10 border-2 border-primary/50 rounded-full flex items-start justify-center p-2 ${!prefersReducedMotion ? 'animate-bounce' : ''}`}>
          <div className="w-1.5 h-1.5 bg-primary rounded-full" />
        </div>
      </div>
    </section>
  );
}

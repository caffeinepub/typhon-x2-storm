import { ArrowRight, Download } from 'lucide-react';
import { PRODUCT } from '../../constants/product';
import Reveal from '../motion/Reveal';
import StickyCTA from '../cta/StickyCTA';

export default function CTASection() {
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
    <>
      <section id="cta" className="py-20 md:py-32 bg-card relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: 'url(/assets/generated/excavator-icons.dim_512x512.png)' }}
          />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <Reveal>
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">
                Ready to <span className="text-primary">Dominate</span> Your Next Project?
              </h2>
              <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
                Experience the power and precision of the Typhon Terror X2 Storm. Contact us today for a quote or to schedule a demonstration.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={handleRequestQuote}
                  className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold text-lg hover:bg-primary/90 transition-all duration-200 hover:scale-105 hover:shadow-xl hover:shadow-primary/20"
                >
                  Request a Quote
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={handleDownloadSpecs}
                  className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-background border-2 border-border text-foreground rounded-lg font-semibold text-lg hover:border-primary hover:bg-accent transition-all duration-200 hover:scale-105"
                >
                  View Specifications
                  <Download size={20} className="group-hover:translate-y-1 transition-transform" />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <StickyCTA onRequestQuote={handleRequestQuote} />
    </>
  );
}

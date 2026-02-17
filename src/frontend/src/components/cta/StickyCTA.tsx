import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface StickyCtaProps {
  onRequestQuote: () => void;
}

export default function StickyCTA({ onRequestQuote }: StickyCtaProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const heroSection = document.getElementById('hero');
      const ctaSection = document.getElementById('cta');
      
      if (heroSection && ctaSection) {
        const heroBottom = heroSection.offsetTop + heroSection.offsetHeight;
        const ctaTop = ctaSection.offsetTop;
        const scrollPosition = window.scrollY + window.innerHeight;

        setIsVisible(scrollPosition > heroBottom && window.scrollY < ctaTop - window.innerHeight);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden">
      <div className="bg-background/95 backdrop-blur-md border-t border-border p-4 shadow-lg">
        <button
          onClick={onRequestQuote}
          className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all duration-200"
        >
          Request a Quote
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}

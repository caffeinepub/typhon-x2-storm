import { Zap, Weight, RotateCw, MapPin } from 'lucide-react';
import { PRODUCT } from '../../constants/product';
import Reveal from '../motion/Reveal';

const ICON_MAP = {
  engine: Zap,
  weight: Weight,
  rotation: RotateCw,
  location: MapPin
};

export default function HighlightsSection() {
  return (
    <section id="highlights" className="py-20 md:py-32 bg-card relative">
      <div
        className="absolute top-0 left-0 right-0 h-24 bg-cover bg-center opacity-20"
        style={{ backgroundImage: 'url(/assets/generated/divider-texture.dim_2400x300.png)' }}
      />

      <div className="container mx-auto px-4">
        <Reveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Built for <span className="text-primary">Excellence</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Engineered with precision and designed for performance
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRODUCT.highlights.map((highlight, index) => {
            const Icon = ICON_MAP[highlight.icon as keyof typeof ICON_MAP];
            return (
              <Reveal key={index} delay={index * 100}>
                <div className="group bg-background border border-border rounded-xl p-6 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-1">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <Icon className="text-primary" size={24} />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{highlight.title}</h3>
                  <p className="text-muted-foreground">{highlight.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

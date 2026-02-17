import { PRODUCT } from '../../constants/product';
import Reveal from '../motion/Reveal';

export default function SpecsSection() {
  const specCategories = [
    { title: 'Engine', specs: PRODUCT.specifications.engine },
    { title: 'Dimensions', specs: PRODUCT.specifications.dimensions },
    { title: 'Performance', specs: PRODUCT.specifications.performance },
    { title: 'Features', specs: PRODUCT.specifications.features }
  ];

  return (
    <section id="specs" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <Reveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Technical <span className="text-primary">Specifications</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Precision engineering meets uncompromising performance
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {specCategories.map((category, categoryIndex) => (
            <Reveal key={categoryIndex} delay={categoryIndex * 100}>
              <div className="bg-card border border-border rounded-xl p-6 hover:border-primary/30 transition-all duration-300">
                <h3 className="text-2xl font-bold mb-6 text-primary">{category.title}</h3>
                <div className="space-y-4">
                  {category.specs.map((spec, specIndex) => (
                    <div
                      key={specIndex}
                      className="flex justify-between items-center py-3 border-b border-border last:border-0"
                    >
                      <span className="text-muted-foreground font-medium">{spec.label}</span>
                      <span className="font-semibold text-foreground">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

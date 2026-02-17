import { PRODUCT } from '../../constants/product';
import Reveal from '../motion/Reveal';

export default function FeaturesSection() {
  return (
    <section id="features" className="py-20 md:py-32 bg-card relative">
      <div
        className="absolute bottom-0 left-0 right-0 h-24 bg-cover bg-center opacity-20 rotate-180"
        style={{ backgroundImage: 'url(/assets/generated/divider-texture.dim_2400x300.png)' }}
      />

      <div className="container mx-auto px-4">
        <Reveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Premium <span className="text-primary">Features</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Every detail engineered for superior performance and reliability
            </p>
          </div>
        </Reveal>

        <div className="max-w-5xl mx-auto space-y-8">
          {PRODUCT.features.map((feature, index) => (
            <Reveal key={index} delay={index * 50}>
              <div className="bg-background border border-border rounded-xl p-8 hover:border-primary/50 hover:shadow-lg transition-all duration-300">
                <h3 className="text-2xl font-bold mb-4 text-primary">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  {feature.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

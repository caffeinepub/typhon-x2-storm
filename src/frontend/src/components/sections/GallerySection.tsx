import { useState } from 'react';
import { GALLERY_IMAGES } from '../../constants/media';
import Reveal from '../motion/Reveal';
import LightboxDialog from '../gallery/LightboxDialog';

export default function GallerySection() {
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

  return (
    <section id="gallery" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <Reveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Visual <span className="text-primary">Gallery</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore the Terror X2 Storm in detail
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {GALLERY_IMAGES.map((image, index) => (
            <Reveal key={index} delay={index * 100}>
              <button
                onClick={() => setSelectedImageIndex(index)}
                className="group relative aspect-video overflow-hidden rounded-xl border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <p className="text-sm font-medium text-foreground">{image.caption}</p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <LightboxDialog
        images={GALLERY_IMAGES}
        selectedIndex={selectedImageIndex}
        onClose={() => setSelectedImageIndex(null)}
        onNavigate={setSelectedImageIndex}
      />
    </section>
  );
}

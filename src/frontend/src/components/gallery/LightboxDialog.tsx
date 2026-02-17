import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
}

interface LightboxDialogProps {
  images: GalleryImage[];
  selectedIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export default function LightboxDialog({
  images,
  selectedIndex,
  onClose,
  onNavigate
}: LightboxDialogProps) {
  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        handlePrevious();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, onClose]);

  useEffect(() => {
    if (selectedIndex !== null) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedIndex]);

  if (selectedIndex === null) return null;

  const currentImage = images[selectedIndex];

  const handlePrevious = () => {
    onNavigate(selectedIndex > 0 ? selectedIndex - 1 : images.length - 1);
  };

  const handleNext = () => {
    onNavigate(selectedIndex < images.length - 1 ? selectedIndex + 1 : 0);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-background/95 backdrop-blur-md flex items-center justify-center"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        className="absolute top-4 right-4 p-2 bg-card border border-border rounded-lg hover:bg-accent transition-colors z-10"
        aria-label="Close lightbox"
      >
        <X size={24} />
      </button>

      <button
        onClick={(e) => {
          e.stopPropagation();
          handlePrevious();
        }}
        className="absolute left-4 p-3 bg-card border border-border rounded-lg hover:bg-accent transition-colors z-10"
        aria-label="Previous image"
      >
        <ChevronLeft size={24} />
      </button>

      <button
        onClick={(e) => {
          e.stopPropagation();
          handleNext();
        }}
        className="absolute right-4 p-3 bg-card border border-border rounded-lg hover:bg-accent transition-colors z-10"
        aria-label="Next image"
      >
        <ChevronRight size={24} />
      </button>

      <div
        className="max-w-7xl max-h-[90vh] mx-4"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={currentImage.src}
          alt={currentImage.alt}
          className="max-w-full max-h-[80vh] object-contain rounded-lg"
        />
        <div className="mt-4 text-center">
          <p className="text-lg font-medium">{currentImage.caption}</p>
          <p className="text-sm text-muted-foreground mt-1">
            {selectedIndex + 1} / {images.length}
          </p>
        </div>
      </div>
    </div>
  );
}

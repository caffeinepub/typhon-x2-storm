import PageLayout from './components/layout/PageLayout';
import HeroSection from './components/sections/HeroSection';
import HighlightsSection from './components/sections/HighlightsSection';
import SpecsSection from './components/sections/SpecsSection';
import FeaturesSection from './components/sections/FeaturesSection';
import GallerySection from './components/sections/GallerySection';
import CTASection from './components/sections/CTASection';
import { useDocumentMeta } from './hooks/useDocumentMeta';

function App() {
  useDocumentMeta();

  return (
    <PageLayout>
      <HeroSection />
      <HighlightsSection />
      <SpecsSection />
      <FeaturesSection />
      <GallerySection />
      <CTASection />
    </PageLayout>
  );
}

export default App;

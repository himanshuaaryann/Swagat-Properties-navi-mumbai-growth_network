import { useState, useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useInView } from '../hooks/useInView';

const categories = ['Events', 'All', 'Interior', 'Exterior', 'Aerial'] as const;
type Category = (typeof categories)[number];

const galleryImages = [
  { src: '/ChatGPT Image Jun 28, 2026, 01_54_21 PM.png', category: 'Events', alt: 'Elegant event setup at the property' },
  { src: '/ChatGPT Image Jun 28, 2026, 01_56_41 PM.png', category: 'Events', alt: 'Luxury event celebration under the stars' },
  { src: '/ChatGPT Image Jun 29, 2026, 01_14_07 PM.png', category: 'Events', alt: 'Grand event décor and ambiance' },
  { src: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80', category: 'Interior', alt: 'Luxury living room' },
  { src: 'https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800&q=80', category: 'Interior', alt: 'Modern kitchen' },
  { src: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80', category: 'Interior', alt: 'Master bedroom' },
  { src: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80', category: 'Exterior', alt: 'Modern building exterior' },
  { src: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80', category: 'Exterior', alt: 'Luxury villa exterior' },
  { src: 'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=800&q=80', category: 'Interior', alt: 'Decorated bedroom' },
  { src: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&q=80', category: 'Interior', alt: 'Sea view balcony interior' },
  { src: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80', category: 'Aerial', alt: 'Aerial view of city' },
  { src: 'https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?w=800&q=80', category: 'Exterior', alt: 'Modern apartment complex' },
  { src: 'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?w=800&q=80', category: 'Interior', alt: 'Living room with view' },
  { src: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80', category: 'Interior', alt: 'Elegant dining area' },
  { src: 'https://images.unsplash.com/photo-1600566752229-250ed79470f8?w=800&q=80', category: 'Aerial', alt: 'Aerial cityscape' },
];

const getVisibleImages = (activeCategory: Category) => {
  if (activeCategory === 'All') {
    return galleryImages;
  }

  return galleryImages.filter((img) => img.category === activeCategory);
};

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<Category>('Events');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const { ref, isInView } = useInView<HTMLDivElement>();

  const visibleImages = getVisibleImages(activeCategory);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const goPrev = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev === 0 ? visibleImages.length - 1 : (prev ?? 1) - 1));
  }, [lightboxIndex, visibleImages.length]);

  const goNext = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev === visibleImages.length - 1 ? 0 : (prev ?? 0) + 1));
  }, [lightboxIndex, visibleImages.length]);

  useEffect(() => {
    if (lightboxIndex !== null && lightboxIndex >= visibleImages.length) {
      setLightboxIndex(0);
    }
  }, [lightboxIndex, visibleImages.length]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, closeLightbox, goPrev, goNext]);

  return (
    <section id="gallery" className="py-20 sm:py-28" style={{ backgroundColor: '#F9F7F4' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className={`text-center mb-14 transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-4" style={{ backgroundColor: 'rgba(107,45,139,0.1)', color: '#6B2D8B' }}>
            Portfolio
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4"
            style={{ color: '#1C1C1C', fontFamily: "'Playfair Display', serif" }}
          >
            A Glimpse of Our Properties
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Explore stunning interiors, exteriors, and aerial views of properties across Navi Mumbai
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeCategory === cat
                  ? 'text-white shadow-lg'
                  : 'bg-white text-gray-600 hover:text-[#6B2D8B] border border-gray-200'
              }`}
              style={activeCategory === cat ? { backgroundColor: '#6B2D8B' } : {}}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {visibleImages.map((img, index) => (
            <div
              key={`${img.src}-${index}`}
              className={`group relative overflow-hidden rounded-2xl cursor-pointer transition-all duration-500 aspect-[16/9] w-full ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
              onClick={() => openLightbox(index)}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                <span className="text-white font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-center px-4">
                  {img.alt}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && visibleImages[lightboxIndex] && (
        <div className="fixed inset-0 z-[100] lightbox-overlay flex items-center justify-center px-4 py-6" onClick={closeLightbox}>
          <button
            className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors z-10"
            onClick={closeLightbox}
          >
            <X className="w-6 h-6" />
          </button>

          <button
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors z-10"
            onClick={(e) => { e.stopPropagation(); goPrev(); }}
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors z-10"
            onClick={(e) => { e.stopPropagation(); goNext(); }}
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="relative w-full max-w-5xl overflow-hidden rounded-2xl bg-black/80 shadow-2xl">
            <img
              src={visibleImages[lightboxIndex].src}
              alt={visibleImages[lightboxIndex].alt}
              className="max-h-[85vh] w-full object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </div>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white text-sm font-medium bg-black/60 px-4 py-2 rounded-full shadow-lg">
            {lightboxIndex + 1} / {visibleImages.length} — {visibleImages[lightboxIndex].alt}
          </div>
        </div>
      )}
    </section>
  );
}

import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  MessageCircle,
  Play,
  Search,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  GEMSTONE_PRODUCTS,
  buildWhatsAppConsultUrl,
  buildWhatsAppProductUrl,
} from '../data/defaultData';
import type {
  ProductCategory,
  ProductItem,
  SiteProfile,
} from '../types/portfolio';

interface ProductsPageProps {
  profile: SiteProfile;
  onBackHome: () => void;
}

const CATEGORIES: Array<{ id: ProductCategory; label: string }> = [
  { id: 'All Products', label: 'All' },
  { id: 'Gemstones', label: 'Gemstones' },
  { id: 'Malais & Beads', label: 'Malais & Beads' },
  { id: 'Karungali', label: 'Karungali' },
  { id: 'Sacred Idols', label: 'Sacred Idols' },
];

function ProductDetailModal({
  product,
  profile,
  onClose,
}: {
  product: ProductItem;
  profile: SiteProfile;
  onClose: () => void;
}) {
  const buyUrl = buildWhatsAppProductUrl(
    profile.phone,
    product.name,
    product.tamilName
  );
  const askUrl = buildWhatsAppConsultUrl(
    profile.phone,
    `${product.name} Horoscope Check`
  );

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 12, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 8, scale: 0.98 }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[820px] bg-white rounded-md shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12 my-auto"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center cursor-pointer transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left: Media Frame */}
        <div className="md:col-span-6 bg-[#111111] relative flex items-center justify-center aspect-square md:aspect-auto md:min-h-[460px] overflow-hidden">
          {product.videoSrc ? (
            <video
              src={product.videoSrc}
              poster={product.posterSrc}
              controls
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-contain bg-[#111111]"
            />
          ) : (
            <img
              src={product.posterSrc}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain bg-[#F8F9FA]"
            />
          )}
        </div>

        {/* Right: Clean Purchase Panel */}
        <div className="md:col-span-6 p-5 sm:p-6 flex flex-col justify-between gap-5">
          <div>
            <p className="text-[12px] font-medium text-[#757575]">
              {product.category}
              <span aria-hidden="true" className="mx-1.5 text-[#D1D5DB]">
                /
              </span>
              {product.planet}
            </p>

            <h2 className="mt-1 text-[20px] sm:text-[22px] font-semibold text-[#212121] leading-snug">
              {product.name}
            </h2>
            <p className="mt-0.5 text-[13.5px] text-[#666666]">
              {product.tamilName}
              <span aria-hidden="true" className="mx-1.5 text-[#D1D5DB]">
                ·
              </span>
              {product.vedicName}
            </p>

            <div className="mt-4 py-3 border-y border-[#F0F0F0] flex items-center justify-between">
              <span className="text-[13px] text-[#666666]">Price</span>
              <span className="text-[14px] font-semibold text-[#212121]">
                Ask on WhatsApp
              </span>
            </div>

            <div className="mt-4">
              <p className="text-[12px] font-semibold text-[#757575] uppercase tracking-wider mb-2.5">
                Highlights
              </p>
              <ul className="space-y-2">
                {product.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-[13.5px] text-[#212121]"
                  >
                    <Check className="w-4 h-4 text-[#6A1B29] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-2.5 pt-3 border-t border-[#F0F0F0]">
            <a
              href={buyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-sm bg-[#6A1B29] hover:bg-[#4E121D] text-white text-[14px] font-semibold transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Buy on WhatsApp</span>
            </a>

            <a
              href={askUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center py-2.5 px-4 rounded-sm border border-[#E0E0E0] hover:bg-[#F8F9FA] text-[#212121] text-[13px] font-medium transition-colors whitespace-nowrap"
            >
              Check Suitability
            </a>

            <p className="text-center text-[12px] text-[#757575] tabular-nums">
              WhatsApp: {profile.phone}
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function ProductCardMedia({
  product,
  onOpen,
}: {
  product: ProductItem;
  onOpen: () => void;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = React.useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || !product.videoSrc) return;
    if (isHovered) {
      vid.currentTime = 0;
      const playPromise = vid.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Silently keep poster if browser blocks autoplay
        });
      }
    } else {
      vid.pause();
      vid.currentTime = 0;
      setIsPlaying(false);
    }
  }, [isHovered, product.videoSrc]);

  return (
    <button
      type="button"
      onClick={onOpen}
      onMouseEnter={() => {
        if (product.videoSrc) setIsHovered(true);
      }}
      onMouseLeave={() => {
        if (product.videoSrc) setIsHovered(false);
      }}
      onFocus={() => {
        if (product.videoSrc) setIsHovered(true);
      }}
      onBlur={() => {
        if (product.videoSrc) setIsHovered(false);
      }}
      aria-label={product.name}
      className="relative block w-full aspect-square bg-[#F8F9FA] overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#6A1B29]"
    >
      <img
        src={product.posterSrc}
        alt={product.name}
        referrerPolicy="no-referrer"
        loading="lazy"
        className={`w-full h-full object-cover object-center transition-transform duration-300 ${
          isPlaying ? 'scale-100' : 'group-hover:scale-[1.04]'
        }`}
      />

      {product.videoSrc && isHovered && (
        <video
          ref={videoRef}
          src={product.videoSrc}
          poster={product.posterSrc}
          muted
          loop
          playsInline
          preload="auto"
          onPlaying={() => setIsPlaying(true)}
          className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-200 pointer-events-none ${
            isPlaying ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {product.videoSrc && (
        <span className="absolute bottom-2 left-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-sm bg-black/70 text-white text-[11px] font-medium tabular-nums pointer-events-none">
          {isPlaying ? (
            <span>Playing</span>
          ) : (
            <>
              <Play className="w-3 h-3 fill-white" />
              <span>{product.duration}</span>
            </>
          )}
        </span>
      )}
    </button>
  );
}

export function ProductsPage({ profile, onBackHome }: ProductsPageProps) {
  const [activeCategory, setActiveCategory] =
    useState<ProductCategory>('All Products');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(
    null
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return GEMSTONE_PRODUCTS.filter((p) => {
      const matchesCategory =
        activeCategory === 'All Products' || p.category === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.tamilName.toLowerCase().includes(q) ||
        p.vedicName.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.planet.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="min-h-screen w-full bg-[#F1F3F6] text-[#212121] pb-20">
      {/* Compact Storefront Search & Category Strip */}
      <div className="bg-white border-b border-[#E5E7EB]">
        <div className="max-w-[1320px] mx-auto px-3 sm:px-6 lg:px-8">
          {/* Row 1: Back + Search + Count */}
          <div className="py-3 flex items-center gap-3 sm:gap-5 border-b border-[#F0F0F0]">
            <button
              type="button"
              onClick={onBackHome}
              aria-label="Back to Home"
              className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#212121] hover:text-[#6A1B29] shrink-0 whitespace-nowrap cursor-pointer transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Home</span>
            </button>

            <div className="relative flex-1 max-w-[560px]">
              <Search className="w-4 h-4 text-[#757575] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search gemstones, malais, karungali..."
                aria-label="Search products"
                className="w-full h-9 sm:h-10 pl-9 pr-3 rounded-sm bg-[#F1F3F6] border border-transparent focus:border-[#6A1B29]/40 focus:bg-white text-[13.5px] text-[#212121] placeholder:text-[#757575] outline-none transition-colors"
              />
            </div>

            <span className="ml-auto text-[12.5px] text-[#757575] whitespace-nowrap tabular-nums shrink-0">
              {filteredProducts.length} items
            </span>
          </div>

          {/* Row 2: Horizontal Category Filter Bar */}
          <div
            role="tablist"
            aria-label="Categories"
            className="flex items-center gap-1 sm:gap-2 overflow-x-auto no-scrollbar py-2"
          >
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3.5 py-1.5 rounded-sm text-[13px] font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    isActive
                      ? 'bg-[#6A1B29] text-white'
                      : 'text-[#212121] hover:bg-[#F1F3F6]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <section
        aria-label="Products catalog"
        className="max-w-[1320px] mx-auto px-2.5 sm:px-6 lg:px-8 pt-3.5 sm:pt-5"
      >
        {filteredProducts.length === 0 ? (
          <div className="bg-white rounded-sm border border-[#E5E7EB] py-16 px-4 text-center">
            <p className="text-[15px] font-medium text-[#212121]">
              No matching products found
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All Products');
                setSearchQuery('');
              }}
              className="mt-3 px-4 py-2 rounded-sm bg-[#6A1B29] text-white text-[13px] font-medium cursor-pointer"
            >
              Show All
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-4">
            {filteredProducts.map((product) => {
              const buyUrl = buildWhatsAppProductUrl(
                profile.phone,
                product.name,
                product.tamilName
              );

              return (
                <article
                  key={product.id}
                  className="bg-white rounded-sm border border-[#E5E7EB] hover:shadow-[0_4px_16px_rgba(0,0,0,0.09)] transition-shadow duration-150 flex flex-col justify-between overflow-hidden group"
                >
                  <div>
                    {/* Uniform Square Media Frame with Hover Video Preview */}
                    <ProductCardMedia
                      product={product}
                      onOpen={() => setSelectedProduct(product)}
                    />

                    {/* Minimal Title + Subtitle */}
                    <button
                      type="button"
                      onClick={() => setSelectedProduct(product)}
                      className="block w-full text-left px-2.5 sm:px-3.5 pt-2.5 pb-1 cursor-pointer"
                    >
                      <h2 className="text-[13px] sm:text-[14px] font-medium text-[#212121] group-hover:text-[#6A1B29] transition-colors line-clamp-1">
                        {product.name}
                      </h2>
                      <p className="mt-0.5 text-[11.5px] sm:text-[12px] text-[#757575] truncate">
                        {product.tamilName}
                      </p>
                    </button>
                  </div>

                  {/* Single Direct Buy Action */}
                  <div className="px-2.5 sm:px-3.5 pb-2.5 sm:pb-3.5 pt-2">
                    <a
                      href={buyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-2 rounded-sm bg-[#6A1B29] hover:bg-[#4E121D] text-white text-[12px] sm:text-[13px] font-semibold transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>Buy on WhatsApp</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <ProductDetailModal
            product={selectedProduct}
            profile={profile}
            onClose={() => setSelectedProduct(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

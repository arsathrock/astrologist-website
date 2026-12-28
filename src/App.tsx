/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AboutTimelineSection } from './components/AboutTimelineSection';
import {
  MediaRecognitionSection,
  SignatureOfferingsSection,
} from './components/AwardsAndBooks';
import { HeroBanner } from './components/HeroBanner';
import { LifeTimelineSection } from './components/LifeTimelineSection';
import { MediaAndQuickAccess } from './components/MediaAndQuickAccess';
import {
  AreasOfExpertiseSection,
  ConsultAndServicesSection,
} from './components/MetricsAndServices';
import { Navbar } from './components/Navbar';
import {
  FaqSection,
  SiteFooter,
  YouTubeDiscussionsSection,
} from './components/PodcastsAndFaq';
import { ProductsPage } from './components/ProductsPage';
import {
  MediaGallerySection,
  UserReviewsSection,
} from './components/ReviewsAndCelebrities';
import { ScrollProgressBar } from './components/ScrollReveal';
import { StickyConversionBar } from './components/StickyConversionBar';
import { DEFAULT_ASSETS, DEFAULT_PROFILE } from './data/defaultData';
import type { ServiceCategory } from './types/portfolio';

export default function App() {
  const profile = DEFAULT_PROFILE;
  const assets = DEFAULT_ASSETS;

  const [currentPage, setCurrentPage] = useState<'home' | 'products'>(() =>
    window.location.hash === '#/products' ? 'products' : 'home'
  );
  const [activeServiceTab, setActiveServiceTab] =
    useState<ServiceCategory>('All Services');

  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === '#/products') {
        setCurrentPage('products');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        setCurrentPage('home');
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleOpenProducts = () => {
    setCurrentPage('products');
    if (window.location.hash !== '#/products') {
      window.location.hash = '#/products';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateService = (sectionId: string, tab?: ServiceCategory) => {
    if (tab) {
      setActiveServiceTab(tab);
    }
    const scrollToTarget = () => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else if (sectionId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    if (currentPage !== 'home') {
      setCurrentPage('home');
      window.location.hash = `#${sectionId}`;
      window.setTimeout(scrollToTarget, 80);
      return;
    }

    scrollToTarget();
  };

  const noop = () => {};

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full bg-[#FDF9F5] text-[#241816]">
        {/* Section 1: Sticky Top Navigation Bar */}
        <Navbar
          profile={profile}
          brandLogo={assets.brand_logo}
          currentPage={currentPage}
          onNavigateService={handleNavigateService}
          onOpenProducts={handleOpenProducts}
        />
        <ScrollProgressBar />

        <main>
          {currentPage === 'products' ? (
            <ProductsPage
              profile={profile}
              onBackHome={() => handleNavigateService('home')}
            />
          ) : (
            <>
              {/* Section 2: Full-Bleed Cosmic Hero Banner */}
              <HeroBanner
                profile={profile}
                heroPortrait={assets.hero_cutout_portrait}
                editMode={false}
                onReplaceHeroPhoto={noop}
                onBookNow={noop}
              />

              {/* Section 3: Media Spotlight & Quick-Access Icon Strip */}
              <MediaAndQuickAccess
                mediaLogos={assets.media_logos}
                editMode={false}
                onReplaceMediaLogo={noop}
                onQuickAccess={({ sectionId, tab }) => {
                  handleNavigateService(sectionId, tab);
                }}
              />

              {/* Section 4: About The Astrologer */}
              <AboutTimelineSection
                profile={profile}
                mandalaPortrait={assets.about_mandala_portrait}
                editMode={false}
                onReplaceMandalaPortrait={noop}
              />

              {/* Areas of Expertise */}
              <AreasOfExpertiseSection />

              {/* Online Media & Television — Television & YouTube Discussions */}
              <YouTubeDiscussionsSection
                fallbackPortrait={assets.about_mandala_portrait}
              />

              {/* Media, Social Service & Spiritual Recognition */}
              <MediaRecognitionSection />

              {/* Chronological Life, Music, Social Service & Spiritual Timeline */}
              <LifeTimelineSection profile={profile} />

              {/* Auto-Gliding Media Gallery Carousel */}
              <MediaGallerySection
                profile={profile}
                celebrityPhotos={assets.celebrity_gallery}
                editMode={false}
                onReplaceCelebrityPhoto={noop}
              />

              {/* Why People Consult Sirumugai Sreepathi + Our Services */}
              <ConsultAndServicesSection
                profile={profile}
                activeCategory={activeServiceTab}
                onSelectCategory={setActiveServiceTab}
              />

              {/* User Reviews */}
              <UserReviewsSection profile={profile} />

              {/* FAQ Accordion */}
              <FaqSection />

              {/* Sirumugai Sreepathi Signature Offerings */}
              <SignatureOfferingsSection
                profile={profile}
                bookCovers={assets.book_covers}
                authorPortrait={assets.about_mandala_portrait}
                editMode={false}
                onReplaceBookCover={noop}
                onOrderBook={noop}
              />
            </>
          )}

          {/* Site Footer */}
          <SiteFooter
            profile={profile}
            brandLogo={assets.brand_logo}
            onNavigateService={handleNavigateService}
            onOpenProducts={handleOpenProducts}
          />
        </main>

        {/* Persistent Conversion Footer Bar */}
        <StickyConversionBar profile={profile} />
      </div>
    </MotionConfig>
  );
}


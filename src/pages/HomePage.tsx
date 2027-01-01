import React from 'react';
import { HeaderMain } from '../components/home/HeaderMain';
import { HeroInstitutional } from '../components/home/HeroInstitutional';
import { CategoriesAndMenuSection } from '../components/home/CategoriesAndMenuSection';
import { InstallAppCard } from '../components/home/InstallAppCard';
import { SocialGallerySection } from '../components/home/SocialGallerySection';
import { AboutAndTestimonialsSection } from '../components/home/AboutAndTestimonialsSection';
import { LocationAndFooterSection } from '../components/home/LocationAndFooterSection';

export const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <HeaderMain />
      <main className="flex-1">
        <HeroInstitutional />
        <CategoriesAndMenuSection />
        <InstallAppCard />
        <SocialGallerySection />
        <AboutAndTestimonialsSection />
        <LocationAndFooterSection />
      </main>
    </div>
  );
};

import React from 'react';
import { motion } from 'framer-motion';
import { HeaderMain } from '../components/home/HeaderMain';
import { HeroInstitutional } from '../components/home/HeroInstitutional';
import { CategoriesAndMenuSection } from '../components/home/CategoriesAndMenuSection';
import { SocialGallerySection } from '../components/home/SocialGallerySection';
import { AboutAndTestimonialsSection } from '../components/home/AboutAndTestimonialsSection';
import { LocationAndFooterSection } from '../components/home/LocationAndFooterSection';

export const HomePage: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="min-h-screen flex flex-col bg-cream"
    >
      <HeaderMain />
      <main className="flex-1">
        <HeroInstitutional />
        <CategoriesAndMenuSection />
        <SocialGallerySection />
        <AboutAndTestimonialsSection />
        <LocationAndFooterSection />
      </main>
    </motion.div>
  );
};

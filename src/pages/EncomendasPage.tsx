import React from 'react';
import { motion } from 'framer-motion';
import { ConversionTopBar } from '../components/encomendas/ConversionTopBar';
import { EncomendasHeroAndPillars } from '../components/encomendas/EncomendasHeroAndPillars';
import { SpecialKitsShowcase } from '../components/encomendas/SpecialKitsShowcase';
import { SocialProofFaqAndFooter } from '../components/encomendas/SocialProofFaqAndFooter';

export const EncomendasPage: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="min-h-screen flex flex-col bg-cream"
    >
      <ConversionTopBar />
      <main className="flex-1">
        <EncomendasHeroAndPillars />
        <SpecialKitsShowcase />
        <SocialProofFaqAndFooter />
      </main>
    </motion.div>
  );
};

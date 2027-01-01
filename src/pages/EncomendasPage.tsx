import React from 'react';
import { ConversionTopBar } from '../components/encomendas/ConversionTopBar';
import { EncomendasHeroAndPillars } from '../components/encomendas/EncomendasHeroAndPillars';
import { SpecialKitsShowcase } from '../components/encomendas/SpecialKitsShowcase';
import { SocialProofFaqAndFooter } from '../components/encomendas/SocialProofFaqAndFooter';

export const EncomendasPage: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <ConversionTopBar />
      <main className="flex-1">
        <EncomendasHeroAndPillars />
        <SpecialKitsShowcase />
        <SocialProofFaqAndFooter />
      </main>
    </div>
  );
};

import React from 'react';
import { Wheat } from 'lucide-react';
import { useSiteStore } from '../../store/useSiteStore';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  subtitle?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  subtitle = 'Panificadora & Confeitaria',
}) => {
  const isLight = variant === 'light';
  const shortName = useSiteStore((s) => s.business.shortName);

  return (
    <div className="flex items-center gap-2.5 select-none group">
      <div className="w-10 h-10 rounded-2xl bg-coffee flex items-center justify-center shadow-sm border border-wheat/30 group-hover:scale-105 transition-transform">
        <Wheat className="w-5 h-5 text-wheat" />
      </div>
      <div className="leading-tight">
        <span
          className={`block font-display font-bold text-lg sm:text-xl tracking-tight whitespace-nowrap ${
            isLight ? 'text-cream' : 'text-coffee'
          }`}
        >
          {shortName}
        </span>
        <span
          className={`hidden sm:block text-[11px] font-medium tracking-wide uppercase ${
            isLight ? 'text-wheat-light/90' : 'text-terracotta'
          }`}
        >
          {subtitle}
        </span>
      </div>
    </div>
  );
};

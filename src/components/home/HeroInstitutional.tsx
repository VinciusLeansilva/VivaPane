import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Clock, Flame, MapPin, Sparkles, Star } from 'lucide-react';
import { useSiteStore } from '../../store/useSiteStore';

export const HeroInstitutional: React.FC = () => {
  const business = useSiteStore((s) => s.business);
  const heroImages = useSiteStore((s) => s.heroImages);
  return (
    <section
      id="inicio"
      className="relative overflow-hidden pt-4 pb-10 sm:pt-14 sm:pb-24 bg-gradient-to-b from-cream-warm/70 via-cream to-cream"
    >
      {/* Elementos decorativos suaves */}
      <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-wheat/15 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 -left-24 w-80 h-80 rounded-full bg-terracotta/10 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-12 items-center">
        {/* Texto e CTAs */}
        <motion.div
          initial={{ y: 24 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-7 space-y-4 sm:space-y-6"
        >
          <div className="hidden sm:inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-wheat/40 shadow-xs">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-terracotta">
              <MapPin className="w-3.5 h-3.5" />
              {business.shortLocationBadge}
            </span>
            <span className="text-wheat">•</span>
            <span className="text-xs font-medium text-ink-muted">{business.cityState}</span>
          </div>

          <h1 className="font-display font-bold text-[2rem] sm:text-5xl lg:text-[56px] text-coffee leading-[1.08] tracking-tight">
            Pão quentinho toda hora e o sabor artesanal que abraça o{' '}
            <span className="text-terracotta italic">Itinga</span>.
          </h1>

          <p className="text-[15px] sm:text-lg text-ink-muted max-w-2xl leading-relaxed">
            Da fornada crocante da manhã ao bolo confeitado que celebra sua família: na{' '}
            <strong className="text-coffee font-semibold">Viva Pane Panificadora</strong> tudo é preparado com ingredientes selecionados, carinho de bairro e praticidade pelo WhatsApp.
          </p>

          <div className="grid grid-cols-2 sm:flex sm:items-center gap-3 pt-1">
            <a
              href="#cardapio"
              className="inline-flex items-center justify-center gap-2 px-4 sm:px-7 py-3.5 sm:py-4 rounded-full bg-coffee hover:bg-coffee-light text-cream font-bold text-[15px] sm:text-base shadow-warm transition-all hover:-translate-y-0.5"
            >
              Ver Cardápio
              <ArrowRight className="w-4 h-4 text-wheat" />
            </a>

            <Link
              to="/encomendas"
              className="inline-flex items-center justify-center gap-2 px-4 sm:px-7 py-3.5 sm:py-4 rounded-full bg-terracotta hover:bg-terracotta-hover text-white font-bold text-[15px] sm:text-base shadow-artisan transition-all hover:-translate-y-0.5"
            >
              <Sparkles className="w-4 h-4" />
              Encomendar
            </Link>
          </div>

          {/* Destaques rápidos */}
          <div className="pt-4 hidden sm:grid grid-cols-3 gap-3 max-w-2xl">
            <div className="flex items-center gap-2.5 bg-white/80 px-3.5 py-2.5 rounded-2xl border border-wheat/25">
              <Flame className="w-5 h-5 text-terracotta shrink-0" />
              <div className="text-xs">
                <strong className="block text-coffee">Fornadas Frescas</strong>
                <span className="text-ink-muted">Manhã e tarde</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5 bg-white/80 px-3.5 py-2.5 rounded-2xl border border-wheat/25">
              <Star className="w-5 h-5 text-wheat-dark fill-wheat shrink-0" />
              <div className="text-xs">
                <strong className="block text-coffee">Queridinha do Bairro</strong>
                <span className="text-ink-muted">Próx. ao Mercado Albino</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5 bg-white/80 px-3.5 py-2.5 rounded-2xl border border-wheat/25">
              <Clock className="w-5 h-5 text-terracotta shrink-0" />
              <div className="text-xs">
                <strong className="block text-coffee">Retirada Rápida</strong>
                <span className="text-ink-muted">Peça antes no WhatsApp</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Composição Visual Artesanal */}
        <motion.div
          initial={{ scale: 0.96 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="order-first lg:order-none lg:col-span-5 relative"
        >
          <div className="relative rounded-3xl sm:rounded-[2rem] overflow-hidden shadow-warm sm:border-4 border-white aspect-[16/9] lg:aspect-[4/4.4]">
            <img
              src={heroImages.homeHeroMain}
              alt="Fornada artesanal de pães fresquinhos na Viva Pane Panificadora em Araquari"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-coffee/65 via-transparent to-transparent" />

            <div className="hidden sm:flex absolute bottom-5 left-5 right-5 bg-cream/95 backdrop-blur-md p-4 rounded-2xl border border-wheat/30 shadow-lg items-center gap-3.5">
              <img
                src={heroImages.homeHeroFloating}
                alt="Croissants e confeitaria fresca"
                className="w-14 h-14 rounded-xl object-cover shrink-0 border border-wheat/40"
              />
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-terracotta block">
                  Encomendas Abertas
                </span>
                <p className="text-xs sm:text-sm font-bold text-coffee leading-snug">
                  Bolos confeitados, centos de salgados e kits de café sob medida!
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

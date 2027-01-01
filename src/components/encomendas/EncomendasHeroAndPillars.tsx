import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  Award,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Star,
  Users,
} from 'lucide-react';
import { useSiteStore } from '../../store/useSiteStore';
import { buildDirectWhatsAppUrl, formatCurrencyBRL } from '../../utils/whatsapp';

const TRUST_PILLARS = [
  {
    icon: Clock,
    title: 'Fornada fresca no horário combinado',
    text: 'Preparamos tudo próximo ao horário escolhido para você levar salgados crocantes, pães macios e doces impecáveis.',
  },
  {
    icon: Award,
    title: 'Receitas 100% artesanais',
    text: 'Massas leves, recheios generosos feitos na nossa confeitaria e ingredientes de primeira qualidade.',
  },
  {
    icon: Users,
    title: 'Kits sob medida p/ festas e empresas',
    text: 'Opções pensadas para aniversários em família, cafés corporativos, reuniões escolares e confraternizações.',
  },
  {
    icon: MapPin,
    title: 'Retirada fácil próximo ao Albino',
    text: 'Chegue, retire seu pedido já embalado sem enfrentar fila no balcão ou consulte entrega em Araquari/Itinga.',
  },
];

export const EncomendasHeroAndPillars: React.FC = () => {
  const heroImages = useSiteStore((s) => s.heroImages);
  const specialKits = useSiteStore((s) => s.specialKits);
  const business = useSiteStore((s) => s.business);

  const activeKits = specialKits.filter((k) => k.active !== false);
  const minKitPrice =
    activeKits.length > 0 ? Math.min(...activeKits.map((k) => k.price)) : null;

  return (
    <>
      {/* HERO DE CONVERSÃO (ATENÇÃO) */}
      <section className="relative overflow-hidden bg-gradient-to-br from-coffee via-coffee-dark to-[#221411] text-cream py-12 sm:py-20">
        <div className="pointer-events-none absolute -top-20 right-0 w-96 h-96 rounded-full bg-wheat/15 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-0 w-80 h-80 rounded-full bg-terracotta/20 blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Prova social rápida */}
            <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-wheat/30 text-xs">
              <span className="inline-flex items-center gap-0.5 text-wheat">
                <Star className="w-3.5 h-3.5 fill-wheat" />
                <Star className="w-3.5 h-3.5 fill-wheat" />
                <Star className="w-3.5 h-3.5 fill-wheat" />
                <Star className="w-3.5 h-3.5 fill-wheat" />
                <Star className="w-3.5 h-3.5 fill-wheat" />
              </span>
              <span className="font-bold text-wheat-light">5 Estrelas no Itinga</span>
              <span className="text-cream/50">•</span>
              <span className="text-cream/85">Encomendas para Famílias e Empresas</span>
            </div>

            <h1 className="font-display font-bold text-3xl sm:text-5xl lg:text-[52px] leading-[1.1] tracking-tight">
              Transforme seu café ou comemoração com os{' '}
              <span className="text-wheat italic">kits e bolos artesanais</span> da Viva Pane
            </h1>

            <p className="text-base sm:text-lg text-cream/85 max-w-2xl leading-relaxed">
              Esqueça a correria na cozinha ou filas de última hora. Monte sua encomenda em menos de 2 minutos, escolha o horário e receba tudo fresquinho aqui no Itinga — pertinho do Mercado Albino!
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <a
                href="#kits-especiais"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl bg-terracotta hover:bg-terracotta-hover text-white font-extrabold text-base shadow-xl transition-all hover:-translate-y-0.5"
              >
                Escolher Meu Kit Agora
                <ArrowDown className="w-4 h-4" />
              </a>

              <a
                href={buildDirectWhatsAppUrl(
                  'Olá, equipe Viva Pane! Quero fazer um orçamento personalizado de encomenda para festa/evento.',
                  business.whatsappNumber
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-white/10 hover:bg-white/15 border border-wheat/35 text-cream font-bold text-sm sm:text-base transition-colors"
              >
                <MessageCircle className="w-5 h-5 text-[#25D366]" />
                Orçamento Personalizado
              </a>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-cream/80">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-wheat" />
                Sem taxa p/ retirar no balcão
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-wheat" />
                Pix, Cartão ou Dinheiro
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-wheat" />
                Atendimento rápido no WhatsApp
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-[2rem] overflow-hidden border-4 border-wheat/40 shadow-2xl aspect-[4/4.2]">
              <img
                src={heroImages.encomendasHero}
                alt="Bolos confeitados e kits de festa sob encomenda na Viva Pane Panificadora"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-coffee/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 bg-cream text-coffee p-4 rounded-2xl shadow-lg flex items-center justify-between gap-3">
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-terracotta block">
                    Praticidade Total
                  </span>
                  <strong className="text-sm sm:text-base font-display">
                    Aniversários • Cafés • Eventos
                  </strong>
                </div>
                {minKitPrice !== null && (
                  <span className="px-3 py-1.5 rounded-xl bg-coffee text-wheat text-xs font-extrabold shrink-0">
                    A partir de {formatCurrencyBRL(minKitPrice)}
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* PILARES DE CONFIANÇA (INTERESSE) */}
      <section className="py-12 sm:py-16 bg-cream-warm border-b border-wheat/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TRUST_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  className="bg-white p-5 rounded-3xl border border-wheat/25 shadow-artisan"
                >
                  <div className="w-11 h-11 rounded-2xl bg-terracotta-light text-terracotta flex items-center justify-center mb-3.5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h2 className="font-display font-bold text-lg text-coffee leading-snug">
                    {pillar.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-ink-muted mt-2 leading-relaxed">
                    {pillar.text}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};

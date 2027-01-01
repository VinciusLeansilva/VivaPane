import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  ChevronDown,
  Instagram,
  Lock,
  MessageCircle,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { A11y, Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

import { useCart } from '../../hooks/useCart';
import { useCartStore } from '../../store/useCartStore';
import { useSiteStore } from '../../store/useSiteStore';
import { CAROUSEL_A11Y, prefersReducedMotion } from '../../utils/carousel';
import { buildDirectWhatsAppUrl } from '../../utils/whatsapp';
import { BrandLogo } from '../global/BrandLogo';

export const SocialProofFaqAndFooter: React.FC = () => {
  const faqs = useSiteStore((s) => s.faqs);
  const testimonials = useSiteStore((s) => s.testimonials);
  const business = useSiteStore((s) => s.business);
  const [openFaqId, setOpenFaqId] = useState<string | null>(faqs[0]?.id ?? null);
  const openDrawer = useCartStore((s) => s.openDrawer);
  const { totalCount } = useCart();

  const encomendaTestimonials = testimonials.filter((t) => t.focus === 'encomendas');
  const displayTestimonials =
    encomendaTestimonials.length > 0 ? encomendaTestimonials : testimonials;

  return (
    <>
      {/* PROVA SOCIAL & URGÊNCIA PARA FIM DE SEMANA */}
      <section className="py-16 sm:py-20 bg-cream-warm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Alerta de Urgência de Fim de Semana */}
          <div className="bg-gradient-to-r from-terracotta to-[#9A4628] text-white rounded-3xl p-6 sm:p-8 shadow-warm flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-6 h-6 text-wheat-light" />
              </div>
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-white">
                  Aviso Importante • Agenda de Sexta e Sábado
                </span>
                <h3 className="font-display font-bold text-2xl sm:text-3xl mt-1">
                  Vai comemorar neste fim de semana? Garanta seu horário com antecedência!
                </h3>
                <p className="text-sm text-white/90 mt-1.5 max-w-2xl">
                  Como produzimos cada bolo e cento de salgados de forma artesanal e fresquinha, nossas vagas de sexta e sábado costumam esgotar rápido no Itinga.
                </p>
              </div>
            </div>

            <a
              href="#kits-especiais"
              className="shrink-0 px-6 py-3.5 rounded-2xl bg-cream text-coffee font-extrabold text-sm shadow-md hover:bg-wheat-light transition-colors"
            >
              Reservar Minha Data →
            </a>
          </div>

          {/* Depoimentos focados em Encomendas */}
          <div>
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-xs font-extrabold uppercase tracking-widest text-terracotta">
                Festas & Reuniões Reais em Araquari
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-coffee mt-2">
                Quem já encomendou com a Viva Pane aprova
              </h2>
            </div>

            <Swiper
              modules={[A11y, Pagination, Autoplay]}
              spaceBetween={24}
              slidesPerView={1}
              pagination={{ clickable: true }}
              autoplay={prefersReducedMotion() ? false : { delay: 5500, pauseOnMouseEnter: true }}
              a11y={CAROUSEL_A11Y}
              breakpoints={{
                768: { slidesPerView: 3 },
              }}
              className="pb-12"
            >
              {displayTestimonials.map((dep) => (
                <SwiperSlide key={dep.id} className="h-auto">
                  <div className="h-full bg-white p-6 rounded-3xl border border-wheat/30 shadow-artisan flex flex-col justify-between">
                    <div>
                      <div
                        role="img"
                        aria-label={`Avaliação: ${dep.rating} de 5 estrelas`}
                        className="flex items-center gap-1 text-wheat-dark mb-3"
                      >
                        {Array.from({ length: dep.rating }).map((_, i) => (
                          <span key={i} className="text-lg leading-none">
                            ★
                          </span>
                        ))}
                      </div>
                      <p className="text-sm text-ink leading-relaxed italic">
                        “{dep.text}”
                      </p>
                    </div>

                    <div className="pt-4 mt-5 border-t border-wheat/20">
                      <strong className="block font-display text-base text-coffee">
                        {dep.name}
                      </strong>
                      <span className="block text-xs text-ink-muted">{dep.neighborhood}</span>
                      <span className="inline-block mt-2 px-3 py-1 rounded-full bg-terracotta-light text-terracotta text-[11px] font-bold">
                        {dep.orderHighlight}
                      </span>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </section>

      {/* FAQ EM ACORDEÃO */}
      <section className="py-16 sm:py-20 bg-cream">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-xs font-extrabold uppercase tracking-widest text-terracotta">
              Tire Suas Dúvidas
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-coffee mt-2">
              Perguntas Frequentes sobre Encomendas
            </h2>
          </div>

          <div className="space-y-3.5">
            {faqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="bg-white rounded-2xl border border-wheat/30 shadow-xs overflow-hidden"
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-${faq.id}`}
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-coffee hover:text-terracotta transition-colors"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-terracotta shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-${faq.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 pt-1 text-sm text-ink-muted leading-relaxed border-t border-wheat/15">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA FINAL + RODAPÉ ENXUTO */}
      <section className="py-16 bg-coffee text-cream border-t border-wheat/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 text-wheat text-xs font-bold">
            <Sparkles className="w-4 h-4" />
            Pronto para deixar sua mesa inesquecível?
          </span>

          <h2 className="font-display font-bold text-3xl sm:text-5xl leading-tight">
            Feche sua encomenda agora direto no WhatsApp da Viva Pane
          </h2>

          <p className="text-sm sm:text-base text-cream/80 max-w-2xl mx-auto">
            Retirada prática no Bairro Itinga (próximo ao Mercado Delcídio Albino) ou consulta rápida de entrega para sua rua em Araquari.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 pt-2">
            {totalCount > 0 ? (
              <button
                type="button"
                onClick={openDrawer}
                className="px-8 py-4 rounded-2xl bg-[#0F7A3B] hover:bg-[#0C6431] text-white font-extrabold text-base shadow-xl inline-flex items-center justify-center gap-2.5 transition-transform hover:-translate-y-0.5"
              >
                <ShoppingBag className="w-5 h-5" />
                Finalizar Meu Pedido ({totalCount} {totalCount === 1 ? 'item' : 'itens'})
              </button>
            ) : (
              <a
                href="#kits-especiais"
                className="px-8 py-4 rounded-2xl bg-terracotta hover:bg-terracotta-hover text-white font-extrabold text-base shadow-xl inline-flex items-center justify-center gap-2 transition-transform hover:-translate-y-0.5"
              >
                Escolher Kit Acima
              </a>
            )}

            <a
              href={buildDirectWhatsAppUrl(
                'Olá, Viva Pane! Gostaria de fazer uma encomenda pelo WhatsApp.',
                business.whatsappNumber
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-4 rounded-2xl bg-white/10 hover:bg-white/20 border border-wheat/35 text-cream font-bold text-base inline-flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-5 h-5 text-[#25D366]" />
              Falar com Atendente no WhatsApp
            </a>
          </div>
        </div>
      </section>

      <footer className="bg-coffee-dark text-cream/75 py-8 pb-24 sm:pb-8 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <BrandLogo variant="light" subtitle="Itinga • Araquari - SC" />

          <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-semibold">
            <a
              href={business.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-wheat-light hover:underline"
            >
              <Instagram className="w-4 h-4" />
              {business.instagramHandle}
            </a>
            <Link to="/" className="hover:text-cream transition-colors">
              Voltar ao Site Principal & Cardápio
            </Link>
            <Link
              to="/admin"
              className="inline-flex items-center gap-1 text-cream/55 hover:text-wheat transition-colors"
            >
              <Lock className="w-3 h-3" />
              Admin
            </Link>
          </div>

          <p className="text-xs text-cream/55">
            © {new Date().getFullYear()} {business.name}
          </p>
        </div>
      </footer>
    </>
  );
};

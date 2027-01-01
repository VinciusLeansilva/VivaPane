import React from 'react';
import { Award, Flame, HeartHandshake, Wheat } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { A11y, Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

import { CAROUSEL_A11Y, prefersReducedMotion } from '../../utils/carousel';
import { useSiteStore } from '../../store/useSiteStore';

const PILLARS = [
  {
    icon: Flame,
    title: 'Fornadas Frescas Diárias',
    description:
      'Pães assados ao longo do dia para que você sempre leve crocância e aroma fresco para a mesa.',
  },
  {
    icon: Wheat,
    title: 'Ingredientes Selecionados',
    description:
      'Farinhas nobres, laticínios de qualidade, frutas frescas e recheios preparados artesanalmente na nossa cozinha.',
  },
  {
    icon: HeartHandshake,
    title: 'Atendimento Familiar no Itinga',
    description:
      'Conhecemos nossos vizinhos pelo nome. Uma padaria acolhedora feita para a rotina das famílias de Araquari.',
  },
  {
    icon: Award,
    title: 'Encomendas Sob Medida',
    description:
      'Bolos confeitados, kits de café e centos de salgados entregues pontualmente para aniversários e empresas.',
  },
];

export const AboutAndTestimonialsSection: React.FC = () => {
  const heroImages = useSiteStore((s) => s.heroImages);
  const testimonials = useSiteStore((s) => s.testimonials);

  return (
    <>
      {/* SEÇÃO 6: Sobre a Viva Pane & Diferenciais */}
      <section id="sobre" className="py-16 sm:py-24 bg-cream-warm/70 border-t border-wheat/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <div className="relative rounded-[2rem] overflow-hidden shadow-warm border-4 border-white">
              <img
                src={heroImages.aboutBakery}
                alt="Preparo artesanal na Viva Pane Panificadora no bairro Itinga"
                loading="lazy"
                className="w-full h-[400px] sm:h-[460px] object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-coffee/95 text-cream p-4 rounded-2xl border border-wheat/30">
                <p className="font-display italic text-sm sm:text-base text-wheat-light">
                  “Nosso maior orgulho é fazer parte do bom dia e das comemorações de cada família aqui do Itinga.”
                </p>
                <span className="block text-xs text-cream/75 mt-1">
                  — Equipe Viva Pane Panificadora • Araquari, SC
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs font-extrabold uppercase tracking-widest text-terracotta">
              Sobre a Viva Pane
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-coffee leading-tight">
              Tradição de padaria de bairro com cuidado em cada detalhe
            </h2>
            <p className="text-base text-ink-muted leading-relaxed">
              Localizada no coração do <strong className="text-coffee">Bairro Itinga, em Araquari</strong>, pertinho do Mercado Delcídio Albino, a Viva Pane nasceu com um propósito simples e verdadeiro: oferecer pães sempre fresquinhos, confeitaria generosa e aquele atendimento próximo que faz você se sentir em casa.
            </p>
            <p className="text-base text-ink-muted leading-relaxed">
              Seja para o pão francês estalando antes do trabalho, o lanche caprichado da tarde ou o bolo que vai reunir toda a família no fim de semana, nossa equipe trabalha cedo todos os dias para entregar sabor e confiança.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="bg-white p-4 rounded-2xl border border-wheat/25 shadow-xs flex items-start gap-3.5"
                  >
                    <div className="w-10 h-10 rounded-xl bg-terracotta-light text-terracotta flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-sm text-coffee">{pillar.title}</h3>
                      <p className="text-xs text-ink-muted mt-1 leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO 7: Depoimentos de Clientes (Swiper.js) */}
      <section className="py-16 sm:py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-extrabold uppercase tracking-widest text-terracotta">
              Quem Prova, Recomenda
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-coffee mt-2">
              O carinho dos nossos vizinhos de Araquari
            </h2>
          </div>

          <Swiper
            modules={[A11y, Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            pagination={{ clickable: true }}
            autoplay={prefersReducedMotion() ? false : { delay: 5000, pauseOnMouseEnter: true }}
            a11y={CAROUSEL_A11Y}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="pb-12"
          >
            {testimonials.map((dep) => (
              <SwiperSlide key={dep.id} className="h-auto">
                <div className="h-full bg-white p-6 rounded-3xl border border-wheat/25 shadow-artisan flex flex-col justify-between">
                  <div>
                    <div
                      role="img"
                      aria-label={`Avaliação: ${dep.rating} de 5 estrelas`}
                      className="flex items-center gap-1 text-wheat-dark mb-3"
                    >
                      {Array.from({ length: dep.rating }).map((_, idx) => (
                        <span key={idx} className="text-lg leading-none">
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
                    <span className="inline-block mt-2 px-2.5 py-1 rounded-full bg-cream-warm text-terracotta text-[11px] font-bold">
                      {dep.orderHighlight}
                    </span>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>
    </>
  );
};

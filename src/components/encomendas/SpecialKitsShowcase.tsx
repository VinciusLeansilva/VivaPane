import React from 'react';
import { motion } from 'framer-motion';
import { Check, Clock, Plus, ShoppingBag, Users } from 'lucide-react';
import { useCartStore } from '../../store/useCartStore';
import { useSiteStore } from '../../store/useSiteStore';
import { formatCurrencyBRL } from '../../utils/whatsapp';

export const SpecialKitsShowcase: React.FC = () => {
  const items = useCartStore((s) => s.items);
  const addItem = useCartStore((s) => s.addItem);
  const specialKits = useSiteStore((s) => s.specialKits);
  const visibleKits = specialKits.filter((k) => k.active !== false);

  const getBadgeClasses = (tone: 'terracotta' | 'wheat' | 'coffee') => {
    if (tone === 'terracotta') return 'bg-terracotta text-white';
    if (tone === 'wheat') return 'bg-wheat text-coffee';
    return 'bg-coffee text-wheat-light';
  };

  const STEPS = [
    {
      step: '01',
      title: 'Escolha os kits ou itens',
      description:
        'Selecione abaixo os combos, bolos ou centos de salgados ideais para o tamanho da sua comemoração.',
    },
    {
      step: '02',
      title: 'Defina data e horário no carrinho',
      description:
        'Informe seu nome, dia, horário desejado e anote sabores ou preferências nas observações.',
    },
    {
      step: '03',
      title: 'Confirme no WhatsApp e retire fresquinho',
      description:
        'Seu pedido chega pronto no nosso WhatsApp. Confirmamos rapidinho e deixamos separado no Itinga!',
    },
  ];

  return (
    <>
      {/* VITRINE DE KITS E COMBOS ESPECIAIS (DESEJO) */}
      <section id="kits-especiais" className="py-10 sm:py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="sm:text-center max-w-3xl mx-auto mb-6 sm:mb-14">
            <span className="text-xs font-extrabold uppercase tracking-widest text-terracotta">
              Vitrine Oficial de Encomendas
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-5xl text-coffee mt-1.5 sm:mt-2">
              Kits, Bolos e Salgados prontos para encantar seus convidados
            </h2>
            <p className="text-sm sm:text-base text-ink-muted mt-3">
              Adicione um ou mais kits ao seu pedido. Você também pode complementar com itens avulsos ou personalizar sabores no carrinho!
            </p>
          </div>

          {visibleKits.length === 0 && (
            <p className="text-center text-base text-ink-muted">
              No momento não há kits disponíveis. Chame a equipe no WhatsApp para uma encomenda
              personalizada.
            </p>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-8">
            {visibleKits.map((kit, idx) => {
              const qtyInCart = items.find((i) => i.id === kit.id)?.quantity ?? 0;

              return (
                <motion.article
                  key={kit.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="bg-white rounded-3xl sm:rounded-[2rem] overflow-hidden border border-wheat/30 shadow-warm flex flex-col"
                >
                  <div className="relative h-44 sm:h-72 overflow-hidden bg-cream-warm">
                    <img
                      src={kit.image}
                      alt={kit.name}
                      loading="lazy"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-coffee/70 via-transparent to-transparent" />

                    <span
                      className={`absolute top-4 left-4 px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wide shadow-md ${getBadgeClasses(
                        kit.badgeTone
                      )}`}
                    >
                      ★ {kit.badge}
                    </span>

                    {qtyInCart > 0 && (
                      <span className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-[#0F7A3B] text-white text-xs font-extrabold shadow flex items-center gap-1">
                        <ShoppingBag className="w-3.5 h-3.5" />
                        {qtyInCart} no pedido
                      </span>
                    )}

                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-cream">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold bg-coffee/80 backdrop-blur-xs px-3 py-1.5 rounded-full border border-wheat/30">
                        <Users className="w-3.5 h-3.5 text-wheat" />
                        {kit.serves}
                      </span>
                    </div>
                  </div>

                  <div className="p-4 sm:p-8 flex-1 flex flex-col justify-between space-y-4 sm:space-y-6">
                    <div className="space-y-4">
                      <div>
                        <span className="text-xs font-bold text-terracotta uppercase tracking-wider">
                          {kit.tagline}
                        </span>
                        <h3 className="font-display font-bold text-xl sm:text-3xl text-coffee mt-1">
                          {kit.name}
                        </h3>
                        <p className="text-sm text-ink-muted mt-2 leading-relaxed">
                          {kit.description}
                        </p>
                      </div>

                      <div className="bg-cream/80 p-4 rounded-2xl border border-wheat/25">
                        <span className="block text-xs font-extrabold uppercase tracking-wider text-coffee mb-2.5">
                          O que está incluso:
                        </span>
                        <ul className="space-y-2">
                          {kit.includes.map((line) => (
                            <li
                              key={line}
                              className="flex items-start gap-2 text-xs sm:text-sm text-ink"
                            >
                              <Check className="w-4 h-4 text-terracotta shrink-0 mt-0.5" />
                              <span>{line}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <p className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted">
                        <Clock className="w-3.5 h-3.5 text-terracotta shrink-0" />
                        {kit.advanceNotice}
                      </p>
                    </div>

                    <div className="pt-4 sm:pt-5 border-t border-wheat/25 flex items-center justify-between gap-3 sm:gap-4">
                      <div>
                        <span className="block text-xs text-ink-muted">{kit.unitLabel}</span>
                        <span className="font-extrabold text-xl sm:text-3xl text-coffee tabular-nums whitespace-nowrap">
                          {formatCurrencyBRL(kit.price)}
                        </span>
                      </div>

                      <button
                        type="button"
                        aria-label={`Adicionar ${kit.name} ao pedido`}
                        onClick={() =>
                          addItem({ id: kit.id, name: kit.name }, true)
                        }
                        className="shrink-0 px-5 sm:px-6 py-3.5 sm:py-4 rounded-full bg-terracotta hover:bg-terracotta-hover text-white font-extrabold text-sm sm:text-base shadow-md flex items-center justify-center gap-2 transition-all hover:-translate-y-0.5 active:scale-[0.98]"
                      >
                        <Plus className="w-5 h-5" />
                        Adicionar
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* COMO FUNCIONA EM 3 PASSOS */}
      <section className="py-16 bg-coffee text-cream border-y border-wheat/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-extrabold uppercase tracking-widest text-wheat">
              Simples, Rápido e Sem Fila
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl mt-2">
              Como funciona sua encomenda em 3 passos
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-white/5 border border-wheat/25 rounded-3xl p-6 sm:p-7 relative"
              >
                <span className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-wheat text-coffee font-display font-bold text-xl mb-4">
                  {item.step}
                </span>
                <h3 className="font-display font-bold text-xl text-wheat-light">
                  {item.title}
                </h3>
                <p className="text-sm text-cream/80 mt-2 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

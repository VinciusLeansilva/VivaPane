import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Plus, Search, Sparkles, UtensilsCrossed } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MenuCategorySlug } from '../../types';
import { useCartStore } from '../../store/useCartStore';
import { useSiteStore } from '../../store/useSiteStore';
import { normalizeText } from '../../utils/text';
import { formatCurrencyBRL } from '../../utils/whatsapp';

const FILTER_TABS: { id: MenuCategorySlug; label: string }[] = [
  { id: 'todos', label: 'Todos os Itens' },
  { id: 'paes', label: 'Pães Artesanais' },
  { id: 'bolos-confeitaria', label: 'Bolos & Confeitaria' },
  { id: 'salgados', label: 'Salgados' },
  { id: 'cafeteria-lanches', label: 'Cafeteria & Lanches' },
];

export const CategoriesAndMenuSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategorySlug>('todos');
  const [searchQuery, setSearchQuery] = useState('');

  const items = useCartStore((s) => s.items);
  const addItem = useCartStore((s) => s.addItem);
  const categories = useSiteStore((s) => s.categories);
  const products = useSiteStore((s) => s.products);

  const handleCategoryCardClick = (catId: Exclude<MenuCategorySlug, 'todos'>) => {
    setSelectedCategory(catId);
    const menuEl = document.getElementById('cardapio');
    if (menuEl) {
      menuEl.scrollIntoView();
    }
  };

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      if (product.active === false) return false;
      const matchesCategory =
        selectedCategory === 'todos' || product.category === selectedCategory;
      const q = normalizeText(searchQuery);
      const matchesQuery =
        !q ||
        normalizeText(product.name).includes(q) ||
        normalizeText(product.description).includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [products, selectedCategory, searchQuery]);

  const getQuantityInCart = (id: string) => {
    return items.find((i) => i.id === id)?.quantity ?? 0;
  };

  return (
    <>
      {/* SEÇÃO 3: Categorias da Fornada */}
      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-extrabold uppercase tracking-widest text-terracotta">
              Nossas Especialidades
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-coffee mt-2">
              O que sai fresquinho da nossa fornada
            </h2>
            <p className="text-sm sm:text-base text-ink-muted mt-3">
              Toque em uma categoria para filtrar o cardápio e montar seu pedido sem sair de casa.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat, idx) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <motion.button
                  key={cat.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleCategoryCardClick(cat.id)}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.07 }}
                  className={`group text-left rounded-3xl overflow-hidden bg-white border transition-all shadow-artisan hover:shadow-warm hover:-translate-y-1 ${
                    isSelected
                      ? 'border-terracotta ring-2 ring-terracotta/40'
                      : 'border-wheat/25'
                  }`}
                >
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src={cat.image}
                      alt=""
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-coffee/70 via-coffee/15 to-transparent" />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-cream/95 text-coffee text-[11px] font-bold shadow-xs">
                      {cat.badge}
                    </span>
                  </div>

                  <div className="p-5">
                    <h3 className="font-display font-bold text-lg text-coffee group-hover:text-terracotta transition-colors">
                      {cat.title}
                    </h3>
                    <p className="text-xs text-ink-muted mt-1.5 leading-relaxed line-clamp-2">
                      {cat.subtitle}
                    </p>
                    <span className="inline-block mt-3 text-[11px] font-bold text-terracotta">
                      {cat.itemCountLabel} →
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SEÇÃO 4: Cardápio Interativo com Busca e Filtros */}
      <section id="cardapio" className="py-16 sm:py-20 bg-cream-warm/60 border-y border-wheat/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-terracotta">
                Cardápio Interativo Viva Pane
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-coffee mt-1.5">
                Escolha seus favoritos e monte seu pedido
              </h2>
              <p className="text-sm sm:text-base text-ink-muted mt-2 max-w-xl">
                Adicione pães, cucas, sonhos, salgados e cafés ao carrinho e envie tudo organizado para o nosso WhatsApp.
              </p>
            </div>

            {/* Campo de busca em tempo real */}
            <div className="w-full lg:w-80 relative">
              <Search className="w-4 h-4 text-ink-muted absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar pão de queijo, cuca, sonho..."
                aria-label="Buscar item no cardápio"
                className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white border border-wheat/40 text-sm text-ink placeholder:text-ink-muted/70 shadow-xs focus:outline-none focus:ring-2 focus:ring-terracotta"
              />
            </div>
          </div>

          {/* Abas de Filtro */}
          <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 no-scrollbar">
            {FILTER_TABS.map((tab) => {
              const active = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedCategory(tab.id)}
                  className={`shrink-0 px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all ${
                    active
                      ? 'bg-coffee text-cream shadow-sm'
                      : 'bg-white text-coffee hover:bg-wheat/25 border border-wheat/30'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <p role="status" className="sr-only">
            {filteredProducts.length === 1
              ? '1 item encontrado'
              : `${filteredProducts.length} itens encontrados`}
          </p>

          {/* Lista de Produtos */}
          {filteredProducts.length === 0 ? (
            <div className="bg-white rounded-3xl p-10 text-center border border-wheat/25 shadow-artisan">
              <UtensilsCrossed className="w-10 h-10 text-terracotta mx-auto mb-3" />
              <h3 className="font-display font-bold text-xl text-coffee">
                {searchQuery.trim()
                  ? `Nenhum item encontrado para "${searchQuery.trim()}"`
                  : 'Nenhum item disponível nesta categoria agora'}
              </h3>
              <p className="text-sm text-ink-muted mt-1 mb-5">
                Tente buscar outro termo ou limpar os filtros para ver todo o cardápio.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('todos');
                }}
                className="px-5 py-2.5 rounded-xl bg-coffee text-cream text-sm font-bold"
              >
                Mostrar Todos os Itens
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredProducts.map((product) => {
                const qty = getQuantityInCart(product.id);
                return (
                  <motion.article
                    key={product.id}
                    layout
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.25 }}
                    className="bg-white rounded-3xl overflow-hidden border border-wheat/25 shadow-artisan hover:shadow-warm transition-all flex flex-col"
                  >
                    <div className="relative h-48 overflow-hidden bg-cream-warm">
                      <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      />
                      {product.badge && (
                        <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-terracotta text-white text-[11px] font-bold shadow">
                          {product.badge}
                        </span>
                      )}
                      {qty > 0 && (
                        <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-coffee text-wheat-light text-[11px] font-extrabold shadow flex items-center gap-1">
                          <Check className="w-3 h-3" />
                          {qty} na cesta
                        </span>
                      )}
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-display font-bold text-lg text-coffee leading-snug">
                          {product.name}
                        </h3>
                        <p className="text-xs text-ink-muted mt-2 leading-relaxed">
                          {product.description}
                        </p>
                      </div>

                      <div className="pt-4 mt-4 border-t border-wheat/20 space-y-3">
                        <div className="flex items-baseline justify-between">
                          <span className="font-display font-bold text-xl text-coffee">
                            {formatCurrencyBRL(product.price)}
                          </span>
                          {product.unitLabel && (
                            <span className="text-[11px] font-medium text-ink-muted">
                              {product.unitLabel}
                            </span>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            addItem({ id: product.id, name: product.name })
                          }
                          className="w-full py-2.5 px-4 rounded-xl bg-coffee hover:bg-terracotta text-cream font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-colors active:scale-[0.98]"
                        >
                          <Plus className="w-4 h-4 text-wheat" />
                          Adicionar ao Pedido
                        </button>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          )}

          {/* Banner de chamada para Encomendas Grandes */}
          <div className="mt-12 bg-coffee rounded-3xl p-6 sm:p-8 text-cream flex flex-col md:flex-row items-center justify-between gap-6 shadow-warm border border-wheat/30">
            <div className="space-y-1.5 text-center md:text-left">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-wheat">
                <Sparkles className="w-4 h-4" />
                Vai comemorar aniversário ou reunir a equipe?
              </span>
              <h3 className="font-display font-bold text-2xl sm:text-3xl">
                Conheça nossos Kits de Café, Bolos Festivos e Centos de Salgados!
              </h3>
              <p className="text-sm text-cream/80 max-w-2xl">
                Preparamos uma página exclusiva com combos prontos sob encomenda para festas, cafés em família e empresas em Araquari.
              </p>
            </div>
            <Link
              to="/encomendas"
              className="shrink-0 px-6 py-4 rounded-2xl bg-wheat hover:bg-wheat-light text-coffee font-extrabold text-sm sm:text-base shadow-md transition-transform hover:-translate-y-0.5"
            >
              Ver Kits & Encomendas →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

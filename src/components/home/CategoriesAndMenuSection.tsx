import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Sparkles, UtensilsCrossed } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MenuCategorySlug } from '../../types';
import { useCartStore } from '../../store/useCartStore';
import { useSiteStore } from '../../store/useSiteStore';
import { normalizeText } from '../../utils/text';
import { QuantityStepper } from '../global/QuantityStepper';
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
  const categories = useSiteStore((s) => s.categories);
  const products = useSiteStore((s) => s.products);

  const handleSelectCategory = (category: MenuCategorySlug) => {
    setSelectedCategory(category);
    // Uma lista menor deixaria a pessoa parada depois do fim do cardápio
    document.getElementById('cardapio')?.scrollIntoView();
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
      <section className="pt-2 pb-8 sm:py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="sm:text-center max-w-2xl mx-auto mb-4 sm:mb-12">
            <span className="hidden sm:inline text-xs font-extrabold uppercase tracking-widest text-terracotta">
              Nossas Especialidades
            </span>
            <h2 className="font-display font-bold text-xl sm:text-4xl text-coffee sm:mt-2">
              O que sai fresquinho da nossa fornada
            </h2>
            <p className="hidden sm:block text-base text-ink-muted mt-3">
              Toque em uma categoria para filtrar o cardápio e montar seu pedido sem sair de casa.
            </p>
          </div>

          <div className="no-scrollbar -mx-4 px-4 pb-2 flex gap-3 overflow-x-auto snap-x scroll-px-4 sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-6 sm:overflow-visible">
            {categories.map((cat, idx) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <motion.button
                  key={cat.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleSelectCategory(cat.id)}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.07 }}
                  className={`group shrink-0 w-36 sm:w-auto snap-start text-left rounded-2xl sm:rounded-3xl overflow-hidden bg-white border transition-all shadow-artisan hover:shadow-warm hover:-translate-y-1 ${
                    isSelected
                      ? 'border-terracotta ring-2 ring-terracotta/40'
                      : 'border-wheat/25'
                  }`}
                >
                  <div className="relative h-24 sm:h-44 overflow-hidden">
                    <img
                      src={cat.image}
                      alt=""
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-coffee/70 via-coffee/15 to-transparent" />
                    <span className="hidden sm:inline absolute top-3 left-3 px-3 py-1 rounded-full bg-cream/95 text-coffee text-[11px] font-bold shadow-xs">
                      {cat.badge}
                    </span>
                  </div>

                  <div className="p-3 sm:p-5">
                    <h3 className="font-bold text-sm leading-snug sm:font-display sm:text-lg text-coffee group-hover:text-terracotta transition-colors">
                      {cat.title}
                    </h3>
                    <p className="hidden sm:block text-xs text-ink-muted mt-1.5 leading-relaxed">
                      {cat.subtitle}
                    </p>
                    <span className="hidden sm:inline-block mt-3 text-[11px] font-bold text-terracotta">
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
      <section id="cardapio" className="pt-8 pb-10 sm:pt-12 sm:pb-20 bg-cream-warm/60 border-y border-wheat/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div>
            <div>
              <span className="hidden sm:inline text-xs font-extrabold uppercase tracking-widest text-terracotta">
                Feito aqui, todo dia
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-4xl text-coffee sm:mt-1.5">
                Cardápio
              </h2>
              <p className="text-sm sm:text-base text-ink-muted mt-1 max-w-xl">
                Escolha seus favoritos e envie o pedido pronto pelo WhatsApp.
              </p>
            </div>

          </div>

          {/* Busca e filtros acompanham a rolagem */}
          <div className="sticky top-16 lg:top-20 z-30 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8 py-3 mb-4 bg-[#F6F0E7]/95 backdrop-blur-md lg:flex lg:flex-row-reverse lg:items-center lg:justify-between lg:gap-6">
            <div className="w-full lg:w-80 shrink-0 relative">
              <Search className="w-4 h-4 text-ink-muted absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar pão de queijo, cuca, sonho..."
                aria-label="Buscar item no cardápio"
                className="w-full pl-11 pr-4 py-3 rounded-full bg-white border border-wheat/40 text-sm text-ink placeholder:text-ink-muted/70 shadow-xs focus:outline-none focus:ring-2 focus:ring-terracotta"
              />
            </div>

            <div className="no-scrollbar flex items-center gap-2 overflow-x-auto -mx-4 px-4 pt-3 sm:mx-0 sm:px-0 lg:pt-0">
            {FILTER_TABS.map((tab) => {
              const active = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleSelectCategory(tab.id)}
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
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
              {filteredProducts.map((product) => {
                const qty = getQuantityInCart(product.id);
                return (
                  <motion.article
                    key={product.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.2 }}
                    className={`bg-white rounded-2xl sm:rounded-3xl overflow-hidden border shadow-artisan sm:hover:shadow-warm transition-shadow flex sm:flex-col ${
                      qty > 0 ? 'border-terracotta/60' : 'border-wheat/25'
                    }`}
                  >
                    <div className="relative shrink-0 w-28 sm:w-full sm:h-48 overflow-hidden bg-cream-warm">
                      <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                      {product.badge && (
                        <span className="hidden sm:inline absolute top-3 left-3 px-3 py-1 rounded-full bg-terracotta text-white text-[11px] font-bold shadow">
                          {product.badge}
                        </span>
                      )}
                    </div>

                    <div className="p-3 sm:p-5 flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        {product.badge && (
                          <span className="sm:hidden block text-[11px] font-bold text-terracotta mb-0.5">
                            {product.badge}
                          </span>
                        )}
                        <h3 className="font-bold text-[15px] leading-snug text-coffee sm:font-display sm:text-lg">
                          {product.name}
                        </h3>
                        <p className="text-xs text-ink-muted mt-1 sm:mt-2 leading-relaxed line-clamp-2 sm:line-clamp-none">
                          {product.description}
                        </p>
                      </div>

                      <div className="pt-2 sm:pt-4 flex items-end justify-between gap-2">
                        <div className="min-w-0">
                          <span className="block font-extrabold text-base sm:text-lg text-coffee tabular-nums">
                            {formatCurrencyBRL(product.price)}
                          </span>
                          {product.unitLabel && (
                            <span className="block text-[11px] text-ink-muted truncate">
                              {product.unitLabel}
                            </span>
                          )}
                        </div>
                        <QuantityStepper id={product.id} name={product.name} quantity={qty} />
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

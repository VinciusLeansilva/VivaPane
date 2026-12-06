import React from 'react';
import { Image, LayoutGrid } from 'lucide-react';
import { useSiteStore } from '../../store/useSiteStore';
import { ImagePickerField } from './ImagePickerField';

interface AdminVisualsAndCategoriesTabProps {
  onNotify: (msg: string) => void;
}

export const AdminVisualsAndCategoriesTab: React.FC<
  AdminVisualsAndCategoriesTabProps
> = ({ onNotify }) => {
  const heroImages = useSiteStore((s) => s.heroImages);
  const updateHeroImages = useSiteStore((s) => s.updateHeroImages);
  const categories = useSiteStore((s) => s.categories);
  const updateCategory = useSiteStore((s) => s.updateCategory);

  return (
    <div className="space-y-8">
      {/* Fotos Principais / Capas */}
      <div className="bg-white p-6 rounded-3xl border border-wheat/30 shadow-artisan space-y-6">
        <div className="flex items-center gap-3 border-b border-wheat/20 pb-4">
          <div className="w-10 h-10 rounded-2xl bg-terracotta-light text-terracotta flex items-center justify-center">
            <Image className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-display font-bold text-2xl text-coffee">
              Fotos de Capa do Site (Hero & Sobre)
            </h2>
            <p className="text-xs sm:text-sm text-ink-muted">
              Substitua as imagens principais das páginas Inicial e Encomendas com 1 clique.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ImagePickerField
            label="1. Capa Principal — Página Inicial (/)"
            value={heroImages.homeHeroMain}
            onChange={(url) => {
              updateHeroImages({ homeHeroMain: url });
              onNotify('Foto principal da capa atualizada!');
            }}
          />

          <ImagePickerField
            label="2. Miniatura Flutuante da Capa Inicial (/)"
            value={heroImages.homeHeroFloating}
            onChange={(url) => {
              updateHeroImages({ homeHeroFloating: url });
              onNotify('Miniatura da capa inicial atualizada!');
            }}
          />

          <ImagePickerField
            label="3. Foto da Seção 'Sobre a Viva Pane'"
            value={heroImages.aboutBakery}
            onChange={(url) => {
              updateHeroImages({ aboutBakery: url });
              onNotify('Foto da seção Sobre atualizada!');
            }}
          />

          <ImagePickerField
            label="4. Capa Principal — Página de Encomendas (/encomendas)"
            value={heroImages.encomendasHero}
            onChange={(url) => {
              updateHeroImages({ encomendasHero: url });
              onNotify('Capa da página de encomendas atualizada!');
            }}
          />
        </div>
      </div>

      {/* Cards das 4 Categorias */}
      <div className="bg-white p-6 rounded-3xl border border-wheat/30 shadow-artisan space-y-6">
        <div className="flex items-center gap-3 border-b border-wheat/20 pb-4">
          <div className="w-10 h-10 rounded-2xl bg-terracotta-light text-terracotta flex items-center justify-center">
            <LayoutGrid className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-display font-bold text-2xl text-coffee">
              Cards de Categorias da Fornada
            </h2>
            <p className="text-xs sm:text-sm text-ink-muted">
              Personalize a foto, título, selo e descrição dos 4 blocos de especialidades na Home.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="p-5 rounded-2xl bg-cream/50 border border-wheat/30 space-y-4"
            >
              <ImagePickerField
                label={`Foto da Categoria: ${cat.title}`}
                value={cat.image}
                aspectClassName="h-36"
                onChange={(image) => {
                  updateCategory(cat.id, { image });
                  onNotify(`Foto de "${cat.title}" atualizada!`);
                }}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-coffee mb-1">
                    Título da Categoria
                  </label>
                  <input
                    type="text"
                    value={cat.title}
                    onChange={(e) => updateCategory(cat.id, { title: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-wheat/40 bg-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-coffee mb-1">
                    Selo Superior
                  </label>
                  <input
                    type="text"
                    value={cat.badge}
                    onChange={(e) => updateCategory(cat.id, { badge: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-wheat/40 bg-white text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-coffee mb-1">
                  Descrição Curta
                </label>
                <textarea
                  rows={2}
                  value={cat.subtitle}
                  onChange={(e) => updateCategory(cat.id, { subtitle: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-wheat/40 bg-white text-xs sm:text-sm resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-coffee mb-1">
                  Resumo de Itens (Rodapé do Card)
                </label>
                <input
                  type="text"
                  value={cat.itemCountLabel}
                  onChange={(e) =>
                    updateCategory(cat.id, { itemCountLabel: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-wheat/40 bg-white text-xs sm:text-sm"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

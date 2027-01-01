import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Check,
  Eye,
  EyeOff,
  Pencil,
  Plus,
  Search,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import { useDialog } from '../../hooks/useDialog';
import { useSiteStore } from '../../store/useSiteStore';
import { MenuCategorySlug, ProductItem } from '../../types';
import { parsePriceBRL } from '../../utils/price';
import { formatCurrencyBRL } from '../../utils/whatsapp';
import { ImagePickerField } from './ImagePickerField';

const CATEGORY_OPTIONS: { value: Exclude<MenuCategorySlug, 'todos'>; label: string }[] = [
  { value: 'paes', label: 'Pães Artesanais e Tradicionais' },
  { value: 'bolos-confeitaria', label: 'Bolos e Confeitaria' },
  { value: 'salgados', label: 'Salgados Assados e Fritos' },
  { value: 'cafeteria-lanches', label: 'Cafeteria e Lanches' },
];

interface AdminProductsTabProps {
  onNotify: (msg: string) => void;
}

const EMPTY_PRODUCT_FORM: Omit<ProductItem, 'id'> = {
  name: '',
  description: '',
  price: 12.9,
  unitLabel: 'unidade',
  category: 'paes',
  image:
    'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=700&q=80',
  badge: '',
  popular: false,
  active: true,
};

export const AdminProductsTab: React.FC<AdminProductsTabProps> = ({ onNotify }) => {
  const products = useSiteStore((s) => s.products);
  const addProduct = useSiteStore((s) => s.addProduct);
  const updateProduct = useSiteStore((s) => s.updateProduct);
  const deleteProduct = useSiteStore((s) => s.deleteProduct);
  const moveProduct = useSiteStore((s) => s.moveProduct);

  const [filterCat, setFilterCat] = useState<MenuCategorySlug>('todos');
  const [search, setSearch] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form, setForm] = useState<Omit<ProductItem, 'id'>>(EMPTY_PRODUCT_FORM);
  const [priceError, setPriceError] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  useDialog(isModalOpen, () => setIsModalOpen(false), dialogRef);
  const [priceInput, setPriceInput] = useState('12,90');

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const catOk = filterCat === 'todos' || p.category === filterCat;
      const q = search.trim().toLowerCase();
      const qOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [products, filterCat, search]);

  const openCreateModal = () => {
    setEditingId(null);
    setForm(EMPTY_PRODUCT_FORM);
    setPriceInput('12,90');
    setPriceError(null);
    setIsModalOpen(true);
  };

  const openEditModal = (product: ProductItem) => {
    setEditingId(product.id);
    setForm({
      name: product.name,
      description: product.description,
      price: product.price,
      unitLabel: product.unitLabel || '',
      category: product.category,
      image: product.image,
      badge: product.badge || '',
      popular: Boolean(product.popular),
      active: product.active !== false,
    });
    setPriceInput(product.price.toFixed(2).replace('.', ','));
    setPriceError(null);
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const numericPrice = parsePriceBRL(priceInput);
    if (!form.name.trim()) return;
    if (numericPrice === null) {
      setPriceError('Preço inválido. Use o formato 12,90.');
      return;
    }

    const payload: Omit<ProductItem, 'id'> = {
      ...form,
      name: form.name.trim(),
      description: form.description.trim(),
      price: numericPrice,
      unitLabel: form.unitLabel?.trim() || undefined,
      badge: form.badge?.trim() || undefined,
    };

    if (editingId) {
      updateProduct(editingId, payload);
      onNotify(`Produto "${payload.name}" atualizado com sucesso!`);
    } else {
      addProduct(payload);
      onNotify(`Novo produto "${payload.name}" adicionado ao cardápio!`);
    }
    setIsModalOpen(false);
  };

  const handleDelete = (product: ProductItem) => {
    if (window.confirm(`Tem certeza que deseja excluir "${product.name}" do cardápio?`)) {
      deleteProduct(product.id);
      onNotify(`Produto "${product.name}" removido.`);
    }
  };

  const getCategoryLabel = (cat: Exclude<MenuCategorySlug, 'todos'>) =>
    CATEGORY_OPTIONS.find((c) => c.value === cat)?.label || cat;

  return (
    <div className="space-y-6">
      {/* Barra de ações */}
      <div className="bg-white p-5 rounded-3xl border border-wheat/30 shadow-artisan flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="font-display font-bold text-2xl text-coffee">
            Produtos do Cardápio ({products.length})
          </h2>
          <p className="text-xs sm:text-sm text-ink-muted mt-0.5">
            Adicione novos itens, troque fotos, ajuste preços ou pause produtos esgotados no dia.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          className="px-5 py-3 rounded-2xl bg-terracotta hover:bg-terracotta-hover text-white font-bold text-sm flex items-center justify-center gap-2 shadow-sm transition-colors shrink-0"
        >
          <Plus className="w-4 h-4" />
          Novo Produto
        </button>
      </div>

      {/* Filtros e busca */}
      <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setFilterCat('todos')}
            className={`px-3.5 py-2 rounded-full text-xs font-bold shrink-0 transition-colors ${
              filterCat === 'todos'
                ? 'bg-coffee text-cream'
                : 'bg-white text-coffee border border-wheat/35 hover:bg-wheat/20'
            }`}
          >
            Todos ({products.length})
          </button>
          {CATEGORY_OPTIONS.map((c) => (
            <button
              key={c.value}
              type="button"
              onClick={() => setFilterCat(c.value)}
              className={`px-3.5 py-2 rounded-full text-xs font-bold shrink-0 transition-colors ${
                filterCat === c.value
                  ? 'bg-coffee text-cream'
                  : 'bg-white text-coffee border border-wheat/35 hover:bg-wheat/20'
              }`}
            >
              {c.label.split(' ')[0]} (
              {products.filter((p) => p.category === c.value).length})
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar produto..."
            aria-label="Buscar produto"
            className="w-full pl-10 pr-3.5 py-2.5 rounded-2xl bg-white border border-wheat/40 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-terracotta"
          />
        </div>
      </div>

      {/* Lista de Produtos */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filtered.map((product) => {
          const isActive = product.active !== false;
          return (
            <div
              key={product.id}
              className={`bg-white rounded-3xl overflow-hidden border transition-all shadow-artisan flex sm:flex-col ${
                isActive ? 'border-wheat/30' : 'border-wheat-dark border-dashed'
              }`}
            >
              <div className="relative shrink-0 w-28 sm:w-full sm:h-44 bg-cream-warm">
                <img
                  src={product.image}
                  alt={product.name}
                  className={`absolute inset-0 w-full h-full object-cover ${isActive ? '' : 'grayscale opacity-50'}`}
                />
                <div className="absolute top-3 left-3 right-24 hidden sm:flex flex-wrap gap-1.5">
                  <span className="px-2.5 py-1 rounded-full bg-coffee/90 text-wheat-light text-[11px] font-bold">
                    {getCategoryLabel(product.category)}
                  </span>
                  {product.badge && (
                    <span className="px-2.5 py-1 rounded-full bg-terracotta text-white text-[11px] font-bold">
                      {product.badge}
                    </span>
                  )}
                </div>

                {!isActive && (
                  <span className="absolute top-2 left-2 sm:top-auto sm:bottom-3 sm:left-3 px-2 sm:px-3 py-1 rounded-full bg-red-700 text-white text-[11px] font-extrabold">
                    Oculto
                  </span>
                )}

                <div className="absolute bottom-2 left-2 sm:bottom-auto sm:left-auto sm:top-3 sm:right-3 flex items-center gap-1 bg-white/90 backdrop-blur-xs rounded-xl p-1 shadow">
                  <button
                    type="button"
                    title="Mover para cima"
                    aria-label={`Mover ${product.name} para cima`}
                    onClick={() => moveProduct(product.id, 'up')}
                    className="p-1.5 rounded-lg hover:bg-cream text-coffee"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    title="Mover para baixo"
                    aria-label={`Mover ${product.name} para baixo`}
                    onClick={() => moveProduct(product.id, 'down')}
                    className="p-1.5 rounded-lg hover:bg-cream text-coffee"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="p-3.5 sm:p-5 flex-1 min-w-0 flex flex-col justify-between space-y-3 sm:space-y-4">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-bold text-[15px] sm:font-display sm:text-lg text-coffee leading-snug">
                      {product.name}
                    </h3>
                    {product.popular && (
                      <Star className="w-4 h-4 text-wheat fill-wheat shrink-0 mt-1" />
                    )}
                  </div>
                  <p className="text-xs text-ink-muted mt-1.5 line-clamp-2">
                    {product.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-wheat/20 space-y-3">
                  <div className="flex items-baseline justify-between">
                    <span className="font-display font-bold text-xl text-coffee">
                      {formatCurrencyBRL(product.price)}
                    </span>
                    <span className="text-xs text-ink-muted">
                      {product.unitLabel || 'unidade'}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => openEditModal(product)}
                      className="flex-1 py-2 px-3 rounded-xl bg-coffee hover:bg-coffee-light text-cream font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <Pencil className="w-3.5 h-3.5 text-wheat" />
                      Editar
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        updateProduct(product.id, { active: !isActive });
                        onNotify(
                          !isActive
                            ? `"${product.name}" ativado no cardápio.`
                            : `"${product.name}" ocultado temporariamente.`
                        );
                      }}
                      title={isActive ? 'Ocultar do site' : 'Mostrar no site'}
                      className="py-2 px-3 rounded-xl bg-cream-warm hover:bg-wheat/30 text-coffee font-bold text-xs flex items-center justify-center gap-1 transition-colors"
                    >
                      {isActive ? (
                        <>
                          <EyeOff className="w-3.5 h-3.5" />
                          Pausar
                        </>
                      ) : (
                        <>
                          <Eye className="w-3.5 h-3.5 text-terracotta" />
                          Ativar
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(product)}
                      title="Excluir produto"
                    aria-label={`Excluir ${product.name}`}
                      className="p-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal de Criar / Editar Produto */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-ink/70 backdrop-blur-xs p-4 overflow-y-auto flex items-center justify-center">
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="produto-modal-title"
            tabIndex={-1}
            className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-wheat/35 my-8 focus:outline-none"
          >
            <div className="px-6 py-4 bg-coffee text-cream flex items-center justify-between">
              <h3 id="produto-modal-title" className="font-display font-bold text-xl">
                {editingId ? 'Editar Produto' : 'Adicionar Novo Produto'}
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-xl hover:bg-white/10 text-cream"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-4 max-h-[82vh] overflow-y-auto">
              <ImagePickerField
                label="Foto do Produto"
                value={form.image}
                onChange={(img) => setForm((f) => ({ ...f, image: img }))}
              />

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                <div className="sm:col-span-8">
                  <label htmlFor="produto-campo-1" className="block text-xs font-bold text-coffee mb-1">
                    Nome do Produto *
                  </label>
                  <input
                    id="produto-campo-1"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="Ex.: Cuca Catarinense de Banana"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-wheat/40 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta"
                  />
                </div>

                <div className="sm:col-span-4">
                  <label htmlFor="produto-campo-2" className="block text-xs font-bold text-coffee mb-1">
                    Preço (R$) *
                  </label>
                  <input
                    id="produto-campo-2"
                    type="text"
                    required
                    inputMode="decimal"
                    aria-invalid={priceError !== null}
                    aria-describedby={priceError ? 'produto-price-error' : undefined}
                    value={priceInput}
                    onChange={(e) => setPriceInput(e.target.value)}
                    placeholder="Ex.: 26,90"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-wheat/40 text-sm font-bold text-coffee focus:outline-none focus:ring-2 focus:ring-terracotta"
                  />
                  {priceError && (
                    <p id="produto-price-error" role="alert" className="text-xs font-semibold text-red-600 mt-1">
                      {priceError}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="produto-campo-3" className="block text-xs font-bold text-coffee mb-1">
                    Categoria *
                  </label>
                  <select
                    id="produto-campo-3"
                    value={form.category}
                    onChange={(e) =>
                      setForm((f) => ({
                        ...f,
                        category: e.target.value as Exclude<MenuCategorySlug, 'todos'>,
                      }))
                    }
                    className="w-full px-3 py-2.5 rounded-xl border border-wheat/40 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-terracotta"
                  >
                    {CATEGORY_OPTIONS.map((c) => (
                      <option key={c.value} value={c.value}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="produto-campo-4" className="block text-xs font-bold text-coffee mb-1">
                    Unidade / Porção
                  </label>
                  <input
                    id="produto-campo-4"
                    type="text"
                    value={form.unitLabel || ''}
                    onChange={(e) => setForm((f) => ({ ...f, unitLabel: e.target.value }))}
                    placeholder="Ex.: unidade, fatia, pacote c/ 10"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-wheat/40 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta"
                  />
                </div>

                <div>
                  <label htmlFor="produto-campo-5" className="block text-xs font-bold text-coffee mb-1">
                    Selo de Destaque (Opcional)
                  </label>
                  <input
                    id="produto-campo-5"
                    type="text"
                    value={form.badge || ''}
                    onChange={(e) => setForm((f) => ({ ...f, badge: e.target.value }))}
                    placeholder="Ex.: Quentinho Todo Dia"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-wheat/40 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="produto-campo-6" className="block text-xs font-bold text-coffee mb-1">
                  Descrição Apetitosa *
                </label>
                <textarea
                  id="produto-campo-6"
                  rows={3}
                  required
                  value={form.description}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, description: e.target.value }))
                  }
                  placeholder="Descreva ingredientes, textura e preparo..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-wheat/40 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta resize-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-1">
                <label className="inline-flex items-center gap-2 text-sm font-semibold text-coffee cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.active !== false}
                    onChange={(e) => setForm((f) => ({ ...f, active: e.target.checked }))}
                    className="w-4 h-4 accent-[#A14F30]"
                  />
                  Visível no cardápio do site
                </label>

                <label className="inline-flex items-center gap-2 text-sm font-semibold text-coffee cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(form.popular)}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, popular: e.target.checked }))
                    }
                    className="w-4 h-4 accent-[#A14F30]"
                  />
                  Marcar como Favorito / Popular
                </label>
              </div>

              <div className="pt-4 border-t border-wheat/25 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl bg-cream-warm text-coffee font-bold text-sm"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-terracotta hover:bg-terracotta-hover text-white font-bold text-sm flex items-center gap-2 shadow-sm"
                >
                  <Check className="w-4 h-4" />
                  {editingId ? 'Salvar Alterações' : 'Cadastrar Produto'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

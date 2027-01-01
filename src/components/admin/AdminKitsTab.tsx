import React, { useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Check,
  Eye,
  EyeOff,
  Pencil,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import { useDialog } from '../../hooks/useDialog';
import { useSiteStore } from '../../store/useSiteStore';
import { SpecialKitItem } from '../../types';
import { parsePriceBRL } from '../../utils/price';
import { formatCurrencyBRL } from '../../utils/whatsapp';
import { ImagePickerField } from './ImagePickerField';

interface AdminKitsTabProps {
  onNotify: (msg: string) => void;
}

const EMPTY_KIT: Omit<SpecialKitItem, 'id'> = {
  name: '',
  tagline: 'Perfeito para festas, cafés e reuniões',
  description: '',
  includes: ['1 Bolo confeitado ou cuca artesanal', '30 Mini salgados sortidos'],
  serves: 'Serve de 6 a 8 pessoas',
  price: 99.9,
  unitLabel: 'kit completo',
  badge: 'Destaque',
  badgeTone: 'terracotta',
  image:
    'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=900&q=85',
  advanceNotice: 'Encomende com 24h de antecedência',
  active: true,
};

export const AdminKitsTab: React.FC<AdminKitsTabProps> = ({ onNotify }) => {
  const specialKits = useSiteStore((s) => s.specialKits);
  const addKit = useSiteStore((s) => s.addKit);
  const updateKit = useSiteStore((s) => s.updateKit);
  const deleteKit = useSiteStore((s) => s.deleteKit);
  const moveKit = useSiteStore((s) => s.moveKit);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form, setForm] = useState<Omit<SpecialKitItem, 'id'>>(EMPTY_KIT);
  const [priceError, setPriceError] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  useDialog(isModalOpen, () => setIsModalOpen(false), dialogRef);
  const [priceInput, setPriceInput] = useState('99,90');
  const [includesText, setIncludesText] = useState('');

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_KIT);
    setPriceInput('99,90');
    setIncludesText(EMPTY_KIT.includes.join('\n'));
    setPriceError(null);
    setIsModalOpen(true);
  };

  const openEdit = (kit: SpecialKitItem) => {
    setEditingId(kit.id);
    setForm({
      name: kit.name,
      tagline: kit.tagline,
      description: kit.description,
      includes: kit.includes,
      serves: kit.serves,
      price: kit.price,
      unitLabel: kit.unitLabel,
      badge: kit.badge,
      badgeTone: kit.badgeTone,
      image: kit.image,
      advanceNotice: kit.advanceNotice,
      active: kit.active !== false,
    });
    setPriceInput(kit.price.toFixed(2).replace('.', ','));
    setIncludesText(kit.includes.join('\n'));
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

    const parsedIncludes = includesText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    const payload: Omit<SpecialKitItem, 'id'> = {
      ...form,
      name: form.name.trim(),
      tagline: form.tagline.trim(),
      description: form.description.trim(),
      price: numericPrice,
      includes: parsedIncludes.length > 0 ? parsedIncludes : ['Kit personalizado Viva Pane'],
    };

    if (editingId) {
      updateKit(editingId, payload);
      onNotify(`Kit "${payload.name}" atualizado!`);
    } else {
      addKit(payload);
      onNotify(`Novo kit "${payload.name}" criado!`);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-5 rounded-3xl border border-wheat/30 shadow-artisan flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display font-bold text-2xl text-coffee">
            Kits & Combos de Encomenda ({specialKits.length})
          </h2>
          <p className="text-xs sm:text-sm text-ink-muted mt-0.5">
            Estes combos aparecem em destaque na página exclusiva <strong>/encomendas</strong>.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="px-5 py-3 rounded-2xl bg-terracotta hover:bg-terracotta-hover text-white font-bold text-sm flex items-center justify-center gap-2 shadow-sm shrink-0"
        >
          <Plus className="w-4 h-4" />
          Novo Kit / Combo
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {specialKits.map((kit) => {
          const isActive = kit.active !== false;
          return (
            <div
              key={kit.id}
              className={`bg-white rounded-3xl overflow-hidden border shadow-artisan flex flex-col ${
                isActive ? 'border-wheat/30' : 'border-wheat-dark border-dashed'
              }`}
            >
              <div className="relative h-52 bg-cream-warm">
                <img src={kit.image} alt={kit.name} className="w-full h-full object-cover" />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-terracotta text-white text-xs font-bold shadow">
                  ★ {kit.badge}
                </span>
                {!isActive && (
                  <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-red-600 text-white text-xs font-bold">
                    Oculto em /encomendas
                  </span>
                )}
                <div className="absolute top-3 right-3 flex items-center gap-1 bg-white/90 rounded-xl p-1 shadow">
                  <button
                    type="button"
                    onClick={() => moveKit(kit.id, 'up')}
                    className="p-1.5 rounded-lg hover:bg-cream text-coffee"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveKit(kit.id, 'down')}
                    className="p-1.5 rounded-lg hover:bg-cream text-coffee"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-terracotta">
                    {kit.tagline}
                  </span>
                  <h3 className="font-display font-bold text-xl text-coffee mt-0.5">
                    {kit.name}
                  </h3>
                  <p className="text-xs text-ink-muted mt-1 line-clamp-2">{kit.description}</p>
                  <ul className="mt-3 space-y-1 text-xs text-ink bg-cream/70 p-3 rounded-xl border border-wheat/20">
                    {kit.includes.slice(0, 4).map((inc) => (
                      <li key={inc} className="truncate">
                        • {inc}
                      </li>
                    ))}
                    {kit.includes.length > 4 && (
                      <li className="text-terracotta font-semibold">
                        + {kit.includes.length - 4} item(ns)
                      </li>
                    )}
                  </ul>
                </div>

                <div className="pt-3 border-t border-wheat/20 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="block text-[11px] text-ink-muted">{kit.unitLabel}</span>
                    <span className="font-display font-bold text-2xl text-coffee">
                      {formatCurrencyBRL(kit.price)}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => openEdit(kit)}
                      className="py-2 px-3.5 rounded-xl bg-coffee hover:bg-coffee-light text-cream font-bold text-xs flex items-center gap-1.5"
                    >
                      <Pencil className="w-3.5 h-3.5 text-wheat" />
                      Editar
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        updateKit(kit.id, { active: !isActive });
                        onNotify(
                          !isActive ? `Kit "${kit.name}" ativado.` : `Kit "${kit.name}" pausado.`
                        );
                      }}
                      className="py-2 px-3 rounded-xl bg-cream-warm text-coffee font-bold text-xs flex items-center gap-1"
                    >
                      {isActive ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      {isActive ? 'Pausar' : 'Ativar'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (window.confirm(`Excluir o kit "${kit.name}"?`)) {
                          deleteKit(kit.id);
                          onNotify(`Kit "${kit.name}" excluído.`);
                        }
                      }}
                      className="p-2 rounded-xl bg-red-50 text-red-600 hover:bg-red-100"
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

      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-ink/70 backdrop-blur-xs p-4 overflow-y-auto flex items-center justify-center">
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="kit-modal-title"
            tabIndex={-1}
            className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-wheat/35 my-8 focus:outline-none"
          >
            <div className="px-6 py-4 bg-coffee text-cream flex items-center justify-between">
              <h3 id="kit-modal-title" className="font-display font-bold text-xl">
                {editingId ? 'Editar Kit / Combo' : 'Novo Kit / Combo de Encomenda'}
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                aria-label="Fechar"
                className="p-1.5 rounded-xl hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-4 max-h-[82vh] overflow-y-auto">
              <ImagePickerField
                label="Foto do Kit / Bolo / Cento"
                value={form.image}
                onChange={(img) => setForm((f) => ({ ...f, image: img }))}
              />

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                <div className="sm:col-span-8">
                  <label htmlFor="kit-campo-1" className="block text-xs font-bold text-coffee mb-1">
                    Nome do Kit *
                  </label>
                  <input
                    id="kit-campo-1"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-wheat/40 text-sm"
                  />
                </div>
                <div className="sm:col-span-4">
                  <label htmlFor="kit-campo-2" className="block text-xs font-bold text-coffee mb-1">
                    Preço (R$) *
                  </label>
                  <input
                    id="kit-campo-2"
                    type="text"
                    required
                    inputMode="decimal"
                    aria-invalid={priceError !== null}
                    aria-describedby={priceError ? 'kit-price-error' : undefined}
                    value={priceInput}
                    onChange={(e) => setPriceInput(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-wheat/40 text-sm font-bold text-coffee"
                  />
                  {priceError && (
                    <p id="kit-price-error" role="alert" className="text-xs font-semibold text-red-600 mt-1">
                      {priceError}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="kit-campo-3" className="block text-xs font-bold text-coffee mb-1">
                    Subtítulo Curto (Tagline)
                  </label>
                  <input
                    id="kit-campo-3"
                    type="text"
                    value={form.tagline}
                    onChange={(e) => setForm((f) => ({ ...f, tagline: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-wheat/40 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="kit-campo-4" className="block text-xs font-bold text-coffee mb-1">
                    Rendimento (Quantas pessoas serve)
                  </label>
                  <input
                    id="kit-campo-4"
                    type="text"
                    value={form.serves}
                    onChange={(e) => setForm((f) => ({ ...f, serves: e.target.value }))}
                    placeholder="Ex.: Serve de 6 a 8 pessoas"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-wheat/40 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="kit-campo-5" className="block text-xs font-bold text-coffee mb-1">
                    Unidade / Tipo
                  </label>
                  <input
                    id="kit-campo-5"
                    type="text"
                    value={form.unitLabel}
                    onChange={(e) => setForm((f) => ({ ...f, unitLabel: e.target.value }))}
                    placeholder="Ex.: kit completo"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-wheat/40 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="kit-campo-6" className="block text-xs font-bold text-coffee mb-1">
                    Texto do Selo
                  </label>
                  <input
                    id="kit-campo-6"
                    type="text"
                    value={form.badge}
                    onChange={(e) => setForm((f) => ({ ...f, badge: e.target.value }))}
                    placeholder="Ex.: Mais Pedido"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-wheat/40 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="kit-campo-7" className="block text-xs font-bold text-coffee mb-1">
                    Cor do Selo
                  </label>
                  <select
                    id="kit-campo-7"
                    value={form.badgeTone}
                    onChange={(e) =>
                      setForm((f) => ({
                        ...f,
                        badgeTone: e.target.value as 'terracotta' | 'wheat' | 'coffee',
                      }))
                    }
                    className="w-full px-3 py-2.5 rounded-xl border border-wheat/40 text-sm bg-white"
                  >
                    <option value="terracotta">Terracota (Destaque)</option>
                    <option value="wheat">Trigo Dourado</option>
                    <option value="coffee">Café Escuro</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="kit-campo-8" className="block text-xs font-bold text-coffee mb-1">
                  Descrição Completa
                </label>
                <textarea
                  id="kit-campo-8"
                  rows={2}
                  value={form.description}
                  onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                  className="w-full px-3.5 py-2 rounded-xl border border-wheat/40 text-sm resize-none"
                />
              </div>

              <div>
                <label htmlFor="kit-campo-9" className="block text-xs font-bold text-coffee mb-1">
                  O que está incluso (1 item por linha) *
                </label>
                <textarea
                  id="kit-campo-9"
                  rows={4}
                  value={includesText}
                  onChange={(e) => setIncludesText(e.target.value)}
                  placeholder={'12 Mini Pães variados\n30 Mini Salgados sortidos\n1 Cuca Catarinense'}
                  className="w-full px-3.5 py-2 rounded-xl border border-wheat/40 text-sm font-sans"
                />
              </div>

              <div>
                <label htmlFor="kit-campo-10" className="block text-xs font-bold text-coffee mb-1">
                  Aviso de Antecedência
                </label>
                <input
                  id="kit-campo-10"
                  type="text"
                  value={form.advanceNotice}
                  onChange={(e) => setForm((f) => ({ ...f, advanceNotice: e.target.value }))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-wheat/40 text-sm"
                />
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
                  className="px-6 py-2.5 rounded-xl bg-terracotta hover:bg-terracotta-hover text-white font-bold text-sm flex items-center gap-2"
                >
                  <Check className="w-4 h-4" />
                  Salvar Kit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

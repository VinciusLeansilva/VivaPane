import React, { useState } from 'react';
import { HelpCircle, Instagram, MessageSquareQuote, Plus, Trash2 } from 'lucide-react';
import { useSiteStore } from '../../store/useSiteStore';
import { ImagePickerField } from './ImagePickerField';

interface AdminSocialTestimonialsFaqTabProps {
  onNotify: (msg: string) => void;
}

export const AdminSocialTestimonialsFaqTab: React.FC<
  AdminSocialTestimonialsFaqTabProps
> = ({ onNotify }) => {
  const [subTab, setSubTab] = useState<'instagram' | 'depoimentos' | 'faq'>('instagram');

  const instagramPosts = useSiteStore((s) => s.instagramPosts);
  const addInstagramPost = useSiteStore((s) => s.addInstagramPost);
  const updateInstagramPost = useSiteStore((s) => s.updateInstagramPost);
  const deleteInstagramPost = useSiteStore((s) => s.deleteInstagramPost);

  const testimonials = useSiteStore((s) => s.testimonials);
  const addTestimonial = useSiteStore((s) => s.addTestimonial);
  const updateTestimonial = useSiteStore((s) => s.updateTestimonial);
  const deleteTestimonial = useSiteStore((s) => s.deleteTestimonial);

  const faqs = useSiteStore((s) => s.faqs);
  const addFaq = useSiteStore((s) => s.addFaq);
  const updateFaq = useSiteStore((s) => s.updateFaq);
  const deleteFaq = useSiteStore((s) => s.deleteFaq);

  return (
    <div className="space-y-6">
      {/* Seletor de Sub-aba */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSubTab('instagram')}
          className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-colors ${
            subTab === 'instagram'
              ? 'bg-coffee text-cream shadow-xs'
              : 'bg-white text-coffee border border-wheat/35 hover:bg-wheat/20'
          }`}
        >
          <Instagram className="w-4 h-4 text-terracotta" />
          Galeria Instagram ({instagramPosts.length})
        </button>

        <button
          type="button"
          onClick={() => setSubTab('depoimentos')}
          className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-colors ${
            subTab === 'depoimentos'
              ? 'bg-coffee text-cream shadow-xs'
              : 'bg-white text-coffee border border-wheat/35 hover:bg-wheat/20'
          }`}
        >
          <MessageSquareQuote className="w-4 h-4 text-terracotta" />
          Depoimentos ({testimonials.length})
        </button>

        <button
          type="button"
          onClick={() => setSubTab('faq')}
          className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-colors ${
            subTab === 'faq'
              ? 'bg-coffee text-cream shadow-xs'
              : 'bg-white text-coffee border border-wheat/35 hover:bg-wheat/20'
          }`}
        >
          <HelpCircle className="w-4 h-4 text-terracotta" />
          Perguntas Frequentes FAQ ({faqs.length})
        </button>
      </div>

      {/* SUB-ABA: INSTAGRAM */}
      {subTab === 'instagram' && (
        <div className="space-y-5">
          <div className="bg-white p-5 rounded-3xl border border-wheat/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-display font-bold text-xl text-coffee">
                Fotos da Vitrine / Galeria Instagram
              </h3>
              <p className="text-xs text-ink-muted">
                Adicione fotos reais das fornadas, bolos entregues e doces da vitrine.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                addInstagramPost({
                  image:
                    'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
                  caption: 'Fornada fresquinha saindo agora aqui na Viva Pane no Itinga!',
                  likes: 120,
                  tag: 'Novidade Viva Pane',
                });
                onNotify('Novo post adicionado na galeria! Edite a foto abaixo.');
              }}
              className="px-4 py-2.5 rounded-xl bg-terracotta text-white font-bold text-xs sm:text-sm flex items-center gap-1.5 shrink-0"
            >
              <Plus className="w-4 h-4" />
              Adicionar Foto na Galeria
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {instagramPosts.map((post) => (
              <div
                key={post.id}
                className="bg-white p-5 rounded-3xl border border-wheat/30 shadow-artisan space-y-3"
              >
                <ImagePickerField
                  label={`Foto (${post.tag})`}
                  value={post.image}
                  aspectClassName="h-36"
                  onChange={(image) => updateInstagramPost(post.id, { image })}
                />

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-coffee mb-1">
                      Tag / Categoria
                    </label>
                    <input
                      type="text"
                      value={post.tag}
                      onChange={(e) => updateInstagramPost(post.id, { tag: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-wheat/40 text-xs sm:text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-coffee mb-1">
                      Curtidas exibidas
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={post.likes}
                      onChange={(e) =>
                        updateInstagramPost(post.id, { likes: Number(e.target.value) || 0 })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-wheat/40 text-xs sm:text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-coffee mb-1">
                    Legenda da Foto
                  </label>
                  <textarea
                    rows={2}
                    value={post.caption}
                    onChange={(e) =>
                      updateInstagramPost(post.id, { caption: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-wheat/40 text-xs sm:text-sm resize-none"
                  />
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      if (window.confirm('Remover esta foto da galeria?')) {
                        deleteInstagramPost(post.id);
                        onNotify('Foto removida da galeria.');
                      }
                    }}
                    className="px-3 py-1.5 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 text-xs font-bold inline-flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Excluir Post
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-ABA: DEPOIMENTOS */}
      {subTab === 'depoimentos' && (
        <div className="space-y-5">
          <div className="bg-white p-5 rounded-3xl border border-wheat/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-display font-bold text-xl text-coffee">
                Depoimentos de Clientes
              </h3>
              <p className="text-xs text-ink-muted">
                Avaliações exibidas no carrossel da página inicial e na página de encomendas.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                addTestimonial({
                  name: 'Novo Cliente',
                  neighborhood: 'Bairro Itinga • Araquari',
                  text: 'Atendimento maravilhoso e tudo super fresquinho!',
                  rating: 5,
                  orderHighlight: 'Encomenda Viva Pane',
                  focus: 'encomendas',
                });
                onNotify('Depoimento adicionado! Edite os dados abaixo.');
              }}
              className="px-4 py-2.5 rounded-xl bg-terracotta text-white font-bold text-xs sm:text-sm flex items-center gap-1.5 shrink-0"
            >
              <Plus className="w-4 h-4" />
              Novo Depoimento
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {testimonials.map((dep) => (
              <div
                key={dep.id}
                className="bg-white p-5 rounded-3xl border border-wheat/30 shadow-artisan space-y-3"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-coffee mb-1">
                      Nome do Cliente
                    </label>
                    <input
                      type="text"
                      value={dep.name}
                      onChange={(e) => updateTestimonial(dep.id, { name: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-wheat/40 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-coffee mb-1">
                      Bairro / Perfil
                    </label>
                    <input
                      type="text"
                      value={dep.neighborhood}
                      onChange={(e) =>
                        updateTestimonial(dep.id, { neighborhood: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-wheat/40 text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-coffee mb-1">
                      Pedido Destacado
                    </label>
                    <input
                      type="text"
                      value={dep.orderHighlight}
                      onChange={(e) =>
                        updateTestimonial(dep.id, { orderHighlight: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-wheat/40 text-xs sm:text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-coffee mb-1">
                      Onde exibir
                    </label>
                    <select
                      value={dep.focus}
                      onChange={(e) =>
                        updateTestimonial(dep.id, {
                          focus: e.target.value as 'all' | 'encomendas',
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-wheat/40 text-xs sm:text-sm bg-white"
                    >
                      <option value="encomendas">Home + Página de Encomendas</option>
                      <option value="all">Somente na Home Institucional</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-coffee mb-1">
                    Texto do Depoimento
                  </label>
                  <textarea
                    rows={3}
                    value={dep.text}
                    onChange={(e) => updateTestimonial(dep.id, { text: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-wheat/40 text-sm resize-none"
                  />
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      if (window.confirm(`Excluir depoimento de "${dep.name}"?`)) {
                        deleteTestimonial(dep.id);
                        onNotify('Depoimento removido.');
                      }
                    }}
                    className="px-3 py-1.5 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 text-xs font-bold inline-flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Remover
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-ABA: FAQ */}
      {subTab === 'faq' && (
        <div className="space-y-5">
          <div className="bg-white p-5 rounded-3xl border border-wheat/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-display font-bold text-xl text-coffee">
                Perguntas Frequentes (FAQ)
              </h3>
              <p className="text-xs text-ink-muted">
                Dúvidas respondidas no acordeão da página de encomendas.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                addFaq({
                  question: 'Nova pergunta sobre encomendas?',
                  answer: 'Escreva aqui a resposta clara para seus clientes.',
                });
                onNotify('Nova pergunta adicionada ao FAQ!');
              }}
              className="px-4 py-2.5 rounded-xl bg-terracotta text-white font-bold text-xs sm:text-sm flex items-center gap-1.5 shrink-0"
            >
              <Plus className="w-4 h-4" />
              Nova Pergunta
            </button>
          </div>

          <div className="space-y-4">
            {faqs.map((faq) => (
              <div
                key={faq.id}
                className="bg-white p-5 rounded-3xl border border-wheat/30 shadow-artisan space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <label className="block text-xs font-bold text-coffee mb-1">
                      Pergunta
                    </label>
                    <input
                      type="text"
                      value={faq.question}
                      onChange={(e) => updateFaq(faq.id, { question: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl border border-wheat/40 text-sm font-bold text-coffee"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      if (window.confirm('Excluir esta pergunta do FAQ?')) {
                        deleteFaq(faq.id);
                        onNotify('Pergunta excluída.');
                      }
                    }}
                    className="mt-6 p-2 rounded-xl bg-red-50 text-red-600 hover:bg-red-100"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div>
                  <label className="block text-xs font-bold text-coffee mb-1">
                    Resposta
                  </label>
                  <textarea
                    rows={3}
                    value={faq.answer}
                    onChange={(e) => updateFaq(faq.id, { answer: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl border border-wheat/40 text-sm resize-none"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Heart, Instagram, X, ZoomIn } from 'lucide-react';
import { useDialog } from '../../hooks/useDialog';
import { useSiteStore } from '../../store/useSiteStore';
import { InstagramPost } from '../../types';

export const SocialGallerySection: React.FC = () => {
  const [activePost, setActivePost] = useState<InstagramPost | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  useDialog(activePost !== null, () => setActivePost(null), dialogRef);
  const instagramPosts = useSiteStore((s) => s.instagramPosts);
  const business = useSiteStore((s) => s.business);

  return (
    <section id="galeria" className="py-16 sm:py-20 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-terracotta">
              <Instagram className="w-4 h-4" />
              Direto da Nossa Vitrine
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-coffee mt-1.5">
              Acompanhe {business.instagramHandle}
            </h2>
            <p className="text-sm sm:text-base text-ink-muted mt-2 max-w-xl">
              Fornadas saindo ao vivo, bolos personalizados dos nossos clientes e novidades todos os dias nos Stories.
            </p>
          </div>

          <a
            href={business.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#F77737] text-white font-bold text-sm shadow-md hover:opacity-95 transition-opacity shrink-0"
          >
            <Instagram className="w-4 h-4" />
            Seguir no Instagram
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Grade estilo Instagram */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5 sm:gap-5">
          {instagramPosts.map((post) => (
            <button
              key={post.id}
              type="button"
              onClick={() => setActivePost(post)}
              className="group relative aspect-square rounded-2xl sm:rounded-3xl overflow-hidden bg-cream-warm border border-wheat/25 shadow-xs text-left focus:outline-none focus:ring-2 focus:ring-terracotta"
            >
              <img
                src={post.image}
                alt={post.caption}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-coffee/65 opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 flex flex-col justify-between text-cream">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-full bg-wheat text-coffee text-[11px] font-bold">
                    {post.tag}
                  </span>
                  <ZoomIn className="w-5 h-5 text-wheat-light" />
                </div>
                <div>
                  <p className="text-xs sm:text-sm line-clamp-3 leading-snug text-cream/95">
                    {post.caption}
                  </p>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-wheat-light mt-2">
                    <Heart className="w-3.5 h-3.5 fill-wheat-light" />
                    {post.likes} curtidas
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Modal de Visualização Ampliada */}
      <AnimatePresence>
        {activePost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePost(null)}
            className="fixed inset-0 z-50 bg-ink/80 backdrop-blur-xs p-4 flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-label="Foto ampliada"
              tabIndex={-1}
              className="bg-white rounded-3xl max-h-[90vh] overflow-y-auto focus:outline-none max-w-3xl w-full grid grid-cols-1 md:grid-cols-2 shadow-2xl border border-wheat/30"
            >
              <div className="aspect-square bg-cream-warm">
                <img
                  src={activePost.image}
                  alt={activePost.caption}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-wheat/20">
                    <div>
                      <span className="font-display font-bold text-coffee block">
                        {business.instagramHandle}
                      </span>
                      <span className="text-xs text-ink-muted">
                        {business.shortLocationBadge}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActivePost(null)}
                      aria-label="Fechar foto"
                      className="p-2 rounded-xl bg-cream hover:bg-cream-warm text-coffee"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <span className="inline-block mt-4 px-3 py-1 rounded-full bg-terracotta-light text-terracotta text-xs font-bold">
                    {activePost.tag}
                  </span>

                  <p className="text-sm text-ink leading-relaxed mt-3">
                    {activePost.caption}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-wheat/20 space-y-3">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-terracotta">
                    <Heart className="w-4 h-4 fill-terracotta" />
                    {activePost.likes} vizinhos curtiram esta fornada
                  </div>

                  <a
                    href={business.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 px-4 rounded-xl bg-coffee hover:bg-coffee-light text-cream font-bold text-sm flex items-center justify-center gap-2 transition-colors"
                  >
                    <Instagram className="w-4 h-4 text-wheat" />
                    Ver perfil oficial no Instagram
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

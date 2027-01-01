import React from 'react';
import { Link } from 'react-router-dom';
import {
  Clock,
  ExternalLink,
  Instagram,
  Lock,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Sparkles,
} from 'lucide-react';
import { useSiteStore } from '../../store/useSiteStore';
import { BrandLogo } from '../global/BrandLogo';
import { getSafeMapsEmbedUrl } from '../../utils/maps';
import { buildDirectWhatsAppUrl } from '../../utils/whatsapp';

export const LocationAndFooterSection: React.FC = () => {
  const business = useSiteStore((s) => s.business);
  const directWhatsappHref = buildDirectWhatsAppUrl(undefined, business.whatsappNumber);
  return (
    <>
      {/* SEÇÃO 8: Localização & Horários */}
      <section id="localizacao" className="py-16 sm:py-20 bg-cream-warm border-t border-wheat/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-extrabold uppercase tracking-widest text-terracotta">
              Venha nos Visitar no Itinga
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-coffee mt-2">
              Localização fácil pertinho do Mercado Albino
            </h2>
            <p className="text-sm sm:text-base text-ink-muted mt-2">
              Passe para tomar um café fresquinho com a gente ou retire sua encomenda rapidinho sem fila.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Card de Informações */}
            <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-wheat/30 shadow-artisan flex flex-col justify-between space-y-6">
              <div className="space-y-5">
                <div className="flex items-start gap-3.5">
                  <div className="w-11 h-11 rounded-2xl bg-terracotta-light text-terracotta flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg text-coffee">Endereço</h3>
                    <p className="text-sm font-semibold text-ink mt-0.5">
                      {business.streetAddress}
                    </p>
                    <p className="text-xs text-ink-muted mt-1">
                      Referência: {business.referencePoint}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-11 h-11 rounded-2xl bg-terracotta-light text-terracotta flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-lg text-coffee">
                      Horário de Funcionamento
                    </h3>
                    <p className="text-xs text-terracotta font-semibold mt-0.5 mb-2">
                      {business.hoursSummary}
                    </p>
                    <ul className="space-y-1.5 text-xs text-ink-muted">
                      {business.hoursList.map((item) => {
                        const isClosed = item.hours.toLowerCase().includes('fechado');
                        return (
                          <li
                            key={item.days}
                            className="flex justify-between gap-2 border-b border-wheat/15 pb-1"
                          >
                            <span className="font-semibold text-coffee">{item.days}</span>
                            <span
                              className={
                                isClosed
                                  ? 'font-bold text-terracotta'
                                  : 'font-medium text-ink'
                              }
                            >
                              {item.hours}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-11 h-11 rounded-2xl bg-terracotta-light text-terracotta flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg text-coffee">
                      WhatsApp & Atendimento
                    </h3>
                    <p className="text-sm font-semibold text-ink mt-0.5">
                      {business.whatsappDisplay}
                    </p>
                    <a
                      href={directWhatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F7A3B] hover:underline mt-1"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      Chamar equipe no WhatsApp agora
                    </a>
                  </div>
                </div>
              </div>

              {/* Botões de rota GPS */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <a
                  href={business.googleMapsDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-4 rounded-xl bg-coffee hover:bg-coffee-light text-cream font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <MapPin className="w-4 h-4 text-wheat" />
                  Abrir no Google Maps
                </a>

                <a
                  href={business.wazeDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-4 rounded-xl bg-cream hover:bg-wheat/30 text-coffee border border-wheat/40 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <Navigation className="w-4 h-4 text-terracotta" />
                  Ir com Waze
                </a>
              </div>
            </div>

            {/* Google Maps Embed Interativo */}
            <div className="lg:col-span-7 rounded-3xl overflow-hidden border-4 border-white shadow-warm min-h-[360px] bg-cream">
              <iframe
                title="Localização Viva Pane Panificadora - Bairro Itinga, Araquari - SC"
                src={getSafeMapsEmbedUrl(business.googleMapsEmbedUrl)}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '380px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Rodapé Institucional */}
      <footer className="bg-coffee text-cream pt-14 pb-24 sm:pb-12 border-t border-wheat/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-10 border-b border-white/10">
            <div className="md:col-span-2 space-y-4">
              <BrandLogo variant="light" />
              <p className="text-sm text-cream/80 max-w-md leading-relaxed">
                Panificadora e confeitaria artesanal no Bairro Itinga, Araquari - SC. Fornadas frescas todos os dias, atendimento acolhedor e encomendas sob medida para sua família ou empresa.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={business.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-wheat-light transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                  {business.instagramHandle}
                  <ExternalLink className="w-3 h-3" />
                </a>

                <a
                  href={directWhatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#25D366]/20 hover:bg-[#25D366]/30 text-xs font-bold text-[#72F39E] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Oficial
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-display font-bold text-wheat text-base mb-4">Navegação</h4>
              <ul className="space-y-2.5 text-sm text-cream/80">
                <li>
                  <a href="#inicio" className="hover:text-wheat transition-colors">
                    Início
                  </a>
                </li>
                <li>
                  <a href="#cardapio" className="hover:text-wheat transition-colors">
                    Cardápio Diário
                  </a>
                </li>
                <li>
                  <a href="#galeria" className="hover:text-wheat transition-colors">
                    Galeria Instagram
                  </a>
                </li>
                <li>
                  <a href="#sobre" className="hover:text-wheat transition-colors">
                    Nossa História
                  </a>
                </li>
                <li>
                  <a href="#localizacao" className="hover:text-wheat transition-colors">
                    Localização & Horários
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-display font-bold text-wheat text-base mb-4">
                Festas & Eventos
              </h4>
              <p className="text-xs text-cream/75 leading-relaxed mb-4">
                Vai receber visitas, organizar um café na empresa ou comemorar aniversário?
              </p>
              <Link
                to="/encomendas"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-terracotta hover:bg-terracotta-hover text-white font-bold text-xs shadow transition-colors"
              >
                <Sparkles className="w-4 h-4" />
                Página de Encomendas & Kits
              </Link>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream/60">
            <p>
              © {new Date().getFullYear()} {business.name} • {business.neighborhood}, {business.cityState}. Todos os direitos reservados.
            </p>
            <div className="flex items-center gap-4">
              <span>Feito com carinho artesanal para a comunidade do Itinga.</span>
              <Link
                to="/admin"
                rel="nofollow"
                className="inline-flex items-center gap-1 text-cream/50 hover:text-wheat transition-colors"
              >
                <Lock className="w-3 h-3" />
                Painel Admin
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

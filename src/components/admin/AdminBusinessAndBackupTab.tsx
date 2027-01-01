import React, { useRef, useState } from 'react';
import {
  Clock,
  Download,
  KeyRound,
  MapPin,
  Plus,
  RotateCcw,
  Store,
  Trash2,
  Upload,
  Wand2,
} from 'lucide-react';
import { SiteContentSnapshot, useSiteStore } from '../../store/useSiteStore';
import { toLocalISODate } from '../../utils/schedule';
import { parseSiteContent } from '../../utils/siteContentValidation';
import { normalizeWhatsAppNumber } from '../../utils/whatsapp';

interface AdminBusinessAndBackupTabProps {
  onNotify: (msg: string) => void;
}

export const AdminBusinessAndBackupTab: React.FC<AdminBusinessAndBackupTabProps> = ({
  onNotify,
}) => {
  const business = useSiteStore((s) => s.business);
  const updateBusiness = useSiteStore((s) => s.updateBusiness);
  const heroImages = useSiteStore((s) => s.heroImages);
  const categories = useSiteStore((s) => s.categories);
  const products = useSiteStore((s) => s.products);
  const specialKits = useSiteStore((s) => s.specialKits);
  const instagramPosts = useSiteStore((s) => s.instagramPosts);
  const testimonials = useSiteStore((s) => s.testimonials);
  const faqs = useSiteStore((s) => s.faqs);

  const setAdminPassword = useSiteStore((s) => s.setAdminPassword);
  const importFullBackup = useSiteStore((s) => s.importFullBackup);
  const resetAllToDefaults = useSiteStore((s) => s.resetAllToDefaults);

  const [newPass, setNewPass] = useState('');
  const importFileRef = useRef<HTMLInputElement | null>(null);

  const handleAutoGenerateMapsLinks = () => {
    const query = encodeURIComponent(business.streetAddress);
    updateBusiness({
      googleMapsEmbedUrl: `https://maps.google.com/maps?q=${query}&t=&z=16&ie=UTF8&iwloc=&output=embed`,
      googleMapsDirectUrl: `https://www.google.com/maps/search/?api=1&query=${query}`,
      wazeDirectUrl: `https://waze.com/ul?q=${query}&navigate=yes`,
    });
    onNotify('Links do Google Maps e Waze atualizados automaticamente pelo endereço!');
  };

  const handleHourChange = (idx: number, field: 'days' | 'hours', val: string) => {
    const updated = business.hoursList.map((item, i) =>
      i === idx ? { ...item, [field]: val } : item
    );
    updateBusiness({ hoursList: updated });
  };

  const handleAddHourRow = () => {
    updateBusiness({
      hoursList: [...business.hoursList, { days: 'Feriados', hours: 'Consultar nos Stories' }],
    });
  };

  const handleRemoveHourRow = (idx: number) => {
    updateBusiness({
      hoursList: business.hoursList.filter((_, i) => i !== idx),
    });
  };

  const handleExportJson = () => {
    const snapshot: SiteContentSnapshot = {
      business,
      heroImages,
      categories,
      products,
      specialKits,
      instagramPosts,
      testimonials,
      faqs,
    };
    const blob = new Blob([JSON.stringify(snapshot, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const dateTag = toLocalISODate(new Date());
    a.href = url;
    a.download = `viva-pane-backup-${dateTag}.json`;
    a.click();
    URL.revokeObjectURL(url);
    onNotify('Arquivo de backup (.json) baixado com sucesso!');
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const { data, errors } = parseSiteContent(JSON.parse(reader.result as string));
        if (errors.length > 0) {
          window.alert(
            `Backup não importado, nada foi alterado. Problemas encontrados: ${errors
              .slice(0, 5)
              .join('; ')}.`
          );
          return;
        }
        importFullBackup(data);
        onNotify('Backup importado neste navegador!');
      } catch {
        window.alert('Arquivo JSON inválido. Selecione um backup exportado pelo painel.');
      } finally {
        if (importFileRef.current) importFileRef.current.value = '';
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-8">
      {/* Dados Gerais e WhatsApp */}
      <div className="bg-white p-6 rounded-3xl border border-wheat/30 shadow-artisan space-y-5">
        <div className="flex items-center gap-3 border-b border-wheat/20 pb-4">
          <div className="w-10 h-10 rounded-2xl bg-terracotta-light text-terracotta flex items-center justify-center">
            <Store className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-display font-bold text-2xl text-coffee">
              Dados da Padaria, WhatsApp & Instagram
            </h2>
            <p className="text-xs sm:text-sm text-ink-muted">
              Altere telefone de pedidos, nome exibido e redes sociais.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label htmlFor="padaria-campo-1" className="block text-xs font-bold text-coffee mb-1">
              Nome Oficial
            </label>
            <input
              id="padaria-campo-1"
              type="text"
              value={business.name}
              onChange={(e) => updateBusiness({ name: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-wheat/40 text-sm"
            />
          </div>

          <div>
            <label htmlFor="padaria-campo-2" className="block text-xs font-bold text-coffee mb-1">
              Nome Curto (Logo)
            </label>
            <input
              id="padaria-campo-2"
              type="text"
              value={business.shortName}
              onChange={(e) => updateBusiness({ shortName: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-wheat/40 text-sm"
            />
          </div>

          <div>
            <label htmlFor="padaria-campo-3" className="block text-xs font-bold text-coffee mb-1">
              Slogan
            </label>
            <input
              id="padaria-campo-3"
              type="text"
              value={business.tagline}
              onChange={(e) => updateBusiness({ tagline: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-wheat/40 text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label htmlFor="padaria-campo-4" className="block text-xs font-bold text-coffee mb-1">
              WhatsApp p/ Link (DDI 55 + DDD)
            </label>
            <input
              id="padaria-campo-4"
              type="text"
              value={business.whatsappNumber}
              onChange={(e) =>
                updateBusiness({ whatsappNumber: e.target.value.replace(/\D/g, '') })
              }
              placeholder="5547992242606"
              aria-describedby="whatsapp-warning"
              className="w-full px-3.5 py-2.5 rounded-xl border border-wheat/40 text-sm font-mono"
            />
            <p id="whatsapp-warning" role="status" className="text-xs font-semibold text-red-600">
              {normalizeWhatsAppNumber(business.whatsappNumber) === null &&
                'Número incompleto: os pedidos vão para o número padrão até você corrigir.'}
            </p>
          </div>

          <div>
            <label htmlFor="padaria-campo-5" className="block text-xs font-bold text-coffee mb-1">
              Telefone Exibido na Tela
            </label>
            <input
              id="padaria-campo-5"
              type="text"
              value={business.whatsappDisplay}
              onChange={(e) => updateBusiness({ whatsappDisplay: e.target.value })}
              placeholder="(47) 99224-2606"
              className="w-full px-3.5 py-2.5 rounded-xl border border-wheat/40 text-sm"
            />
          </div>

          <div>
            <label htmlFor="padaria-campo-6" className="block text-xs font-bold text-coffee mb-1">
              Usuário do Instagram
            </label>
            <input
              id="padaria-campo-6"
              type="text"
              value={business.instagramHandle}
              onChange={(e) => updateBusiness({ instagramHandle: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-wheat/40 text-sm"
            />
          </div>

          <div>
            <label htmlFor="padaria-campo-7" className="block text-xs font-bold text-coffee mb-1">
              Link do Perfil Instagram
            </label>
            <input
              id="padaria-campo-7"
              type="text"
              value={business.instagramUrl}
              onChange={(e) => updateBusiness({ instagramUrl: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-wheat/40 text-sm"
            />
          </div>
        </div>
      </div>

      {/* Endereço e Mapa */}
      <div className="bg-white p-6 rounded-3xl border border-wheat/30 shadow-artisan space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-wheat/20 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-terracotta-light text-terracotta flex items-center justify-center">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display font-bold text-2xl text-coffee">
                Endereço & Localização GPS
              </h2>
              <p className="text-xs sm:text-sm text-ink-muted">
                Endereço completo exibido no rodapé, carrinho de retirada e mapa interativo.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleAutoGenerateMapsLinks}
            className="px-4 py-2.5 rounded-xl bg-coffee hover:bg-coffee-light text-cream font-bold text-xs flex items-center gap-2 shrink-0"
          >
            <Wand2 className="w-4 h-4 text-wheat" />
            Atualizar Mapa pelo Endereço
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div>
            <label htmlFor="padaria-campo-8" className="block text-xs font-bold text-coffee mb-1">
              Endereço Completo (Rua, Número, Bairro, Cidade, CEP)
            </label>
            <input
              id="padaria-campo-8"
              type="text"
              value={business.streetAddress}
              onChange={(e) => updateBusiness({ streetAddress: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-wheat/40 text-sm"
            />
          </div>

          <div>
            <label htmlFor="padaria-campo-9" className="block text-xs font-bold text-coffee mb-1">
              Ponto de Referência
            </label>
            <input
              id="padaria-campo-9"
              type="text"
              value={business.referencePoint}
              onChange={(e) => updateBusiness({ referencePoint: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-wheat/40 text-sm"
            />
          </div>

          <div>
            <label htmlFor="padaria-campo-10" className="block text-xs font-bold text-coffee mb-1">
              Selo Curto de Localização (Topo da Home)
            </label>
            <input
              id="padaria-campo-10"
              type="text"
              value={business.shortLocationBadge}
              onChange={(e) => updateBusiness({ shortLocationBadge: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-wheat/40 text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="padaria-campo-11" className="block text-xs font-bold text-coffee mb-1">Bairro</label>
              <input
                id="padaria-campo-11"
                type="text"
                value={business.neighborhood}
                onChange={(e) => updateBusiness({ neighborhood: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-wheat/40 text-sm"
              />
            </div>
            <div>
              <label htmlFor="padaria-campo-12" className="block text-xs font-bold text-coffee mb-1">
                Cidade - UF
              </label>
              <input
                id="padaria-campo-12"
                type="text"
                value={business.cityState}
                onChange={(e) => updateBusiness({ cityState: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-wheat/40 text-sm"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Horários de Funcionamento */}
      <div className="bg-white p-6 rounded-3xl border border-wheat/30 shadow-artisan space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-wheat/20 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-terracotta-light text-terracotta flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display font-bold text-2xl text-coffee">
                Horário de Funcionamento
              </h2>
              <p className="text-xs sm:text-sm text-ink-muted">
                Edite os horários de cada dia da semana (escreva "Fechado" para dias sem expediente).
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleAddHourRow}
            className="px-4 py-2 rounded-xl bg-cream-warm hover:bg-wheat/30 text-coffee font-bold text-xs flex items-center gap-1.5 shrink-0"
          >
            <Plus className="w-4 h-4 text-terracotta" />
            Adicionar Linha
          </button>
        </div>

        <div>
          <label htmlFor="padaria-campo-13" className="block text-xs font-bold text-coffee mb-1">
            Resumo Rápido de Horários
          </label>
          <input
            id="padaria-campo-13"
            type="text"
            value={business.hoursSummary}
            onChange={(e) => updateBusiness({ hoursSummary: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl border border-wheat/40 text-sm"
          />
        </div>

        <div className="space-y-2.5">
          {business.hoursList.map((row, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <input
                type="text"
                value={row.days}
                onChange={(e) => handleHourChange(idx, 'days', e.target.value)}
                placeholder="Dia da semana"
                className="w-1/2 sm:w-56 px-3.5 py-2 rounded-xl border border-wheat/40 text-sm font-semibold text-coffee"
              />
              <input
                type="text"
                value={row.hours}
                onChange={(e) => handleHourChange(idx, 'hours', e.target.value)}
                placeholder="Ex.: 06:00–20:00 ou Fechado"
                className="flex-1 px-3.5 py-2 rounded-xl border border-wheat/40 text-sm"
              />
              <button
                type="button"
                onClick={() => handleRemoveHourRow(idx)}
                className="p-2 rounded-xl bg-red-50 text-red-600 hover:bg-red-100"
                title="Remover linha"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Backup, Importação e Senha */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-wheat/30 shadow-artisan space-y-4">
          <h3 className="font-display font-bold text-xl text-coffee">
            Backup: Exportar & Importar Dados
          </h3>
          <p className="text-xs text-ink-muted leading-relaxed">
            Como os dados são salvos instantaneamente neste navegador, você pode baixar um arquivo{' '}
            <strong>.json</strong> com todos os seus produtos e fotos para guardar de segurança ou importar em outro computador/celular.
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            <button
              type="button"
              onClick={handleExportJson}
              className="px-4 py-2.5 rounded-xl bg-coffee hover:bg-coffee-light text-cream font-bold text-xs sm:text-sm flex items-center gap-2"
            >
              <Download className="w-4 h-4 text-wheat" />
              Exportar Backup (.json)
            </button>

            <input
              ref={importFileRef}
              type="file"
              accept="application/json,.json"
              onChange={handleImportJson}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => importFileRef.current?.click()}
              className="px-4 py-2.5 rounded-xl bg-terracotta hover:bg-terracotta-hover text-white font-bold text-xs sm:text-sm flex items-center gap-2"
            >
              <Upload className="w-4 h-4" />
              Importar Backup (.json)
            </button>
          </div>

          <div className="pt-4 border-t border-wheat/20">
            <button
              type="button"
              onClick={() => {
                if (
                  window.confirm(
                    'Atenção: isso vai restaurar os produtos, fotos e textos originais de fábrica. Deseja continuar?'
                  )
                ) {
                  resetAllToDefaults();
                  onNotify('Dados restaurados para o padrão oficial Viva Pane!');
                }
              }}
              className="text-xs font-bold text-red-600 hover:underline inline-flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Restaurar dados originais de fábrica
            </button>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-wheat/30 shadow-artisan space-y-4">
          <h3 className="font-display font-bold text-xl text-coffee flex items-center gap-2">
            <KeyRound className="w-5 h-5 text-terracotta" />
            Senha de Acesso do Administrador
          </h3>
          <p className="text-xs text-ink-muted leading-relaxed">
            Altere a senha usada para abrir a tela <strong>/admin</strong> neste dispositivo.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (newPass.trim().length < 4) {
                window.alert('Escolha uma senha com pelo menos 4 caracteres.');
                return;
              }
              setAdminPassword(newPass.trim());
              setNewPass('');
              onNotify('Nova senha do painel salva com sucesso!');
            }}
            className="flex flex-col sm:flex-row gap-2.5 pt-1"
          >
            <input
              type="password"
              value={newPass}
              onChange={(e) => setNewPass(e.target.value)}
              placeholder="Digite a nova senha..."
              className="flex-1 px-3.5 py-2.5 rounded-xl border border-wheat/40 text-sm"
            />
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-coffee hover:bg-coffee-light text-cream font-bold text-sm shrink-0"
            >
              Atualizar Senha
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

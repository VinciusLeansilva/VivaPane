import React, { useContext, useId, useRef, useState } from 'react';
import { ImagePlus, Link2, Loader2, Upload } from 'lucide-react';
import { uploadImage } from '../../services/publishing';
import { compressImageFileToDataUrl } from '../../utils/imageUpload';
import { AdminServerContext } from './adminServerContext';

interface ImagePickerFieldProps {
  label: string;
  value: string;
  onChange: (newImageUrl: string) => void;
  helperText?: string;
  aspectClassName?: string;
}

export const ImagePickerField: React.FC<ImagePickerFieldProps> = ({
  label,
  value,
  onChange,
  helperText = 'Envie uma foto do seu computador/celular (otimizada automaticamente) ou cole o link de uma imagem.',
  aspectClassName = 'h-44',
}) => {
  const isServerLogin = useContext(AdminServerContext);
  const urlInputId = useId();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadError(null);
    setIsUploading(true);
    try {
      const compressedDataUrl = await compressImageFileToDataUrl(file);
      // Com o servidor ativo a foto sobe na hora e não ocupa espaço do navegador
      onChange(isServerLogin ? await uploadImage(compressedDataUrl) : compressedDataUrl);
    } catch (err) {
      setUploadError(
        err instanceof Error ? err.message : 'Erro ao processar a foto selecionada.'
      );
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  return (
    <div className="space-y-2.5">
      <span className="block text-xs font-bold uppercase tracking-wider text-coffee">
        {label}
      </span>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-start bg-cream/60 p-3.5 rounded-2xl border border-wheat/35">
        {/* Preview */}
        <div
          className={`sm:col-span-5 relative rounded-xl overflow-hidden bg-cream-warm border border-wheat/30 ${aspectClassName} flex items-center justify-center`}
        >
          {value ? (
            <img
              src={value}
              alt={label}
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.opacity = '0.25';
              }}
            />
          ) : (
            <div className="text-center p-4 text-ink-muted text-xs flex flex-col items-center gap-1.5">
              <ImagePlus className="w-7 h-7 text-terracotta/70" />
              <span>Sem imagem</span>
            </div>
          )}

          {isUploading && (
            <div className="absolute inset-0 bg-coffee/70 text-cream flex flex-col items-center justify-center gap-2 text-xs font-bold">
              <Loader2 className="w-6 h-6 animate-spin text-wheat" />
              Otimizando foto...
            </div>
          )}
        </div>

        {/* Controles */}
        <div className="sm:col-span-7 space-y-3">
          <div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileSelect}
              className="hidden"
            />
            <button
              type="button"
              disabled={isUploading}
              onClick={() => fileInputRef.current?.click()}
              className="w-full py-2.5 px-4 rounded-xl bg-terracotta hover:bg-terracotta-hover disabled:opacity-60 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-xs transition-colors"
            >
              <Upload className="w-4 h-4" />
              {isUploading ? 'Carregando foto...' : 'Enviar Foto do Computador / Celular'}
            </button>
          </div>

          <div>
            <label
              htmlFor={urlInputId}
              className="flex items-center gap-1.5 text-[11px] font-semibold text-ink-muted mb-1"
            >
              <Link2 className="w-3.5 h-3.5 text-terracotta" />
              Ou cole o link (URL) da foto:
            </label>
            <input
              id={urlInputId}
              type="text"
              value={value.startsWith('data:image') ? '' : value}
              onChange={(e) => onChange(e.target.value)}
              placeholder={
                value.startsWith('data:image')
                  ? 'Foto enviada do dispositivo (cole uma URL aqui se quiser substituir)'
                  : 'https://...'
              }
              className="w-full px-3 py-2 rounded-xl bg-white border border-wheat/40 text-xs text-ink focus:outline-none focus:ring-2 focus:ring-terracotta"
            />
          </div>

          <p className="text-[11px] text-ink-muted leading-relaxed">{helperText}</p>

          {uploadError && (
            <p className="text-xs font-semibold text-red-600">{uploadError}</p>
          )}
        </div>
      </div>
    </div>
  );
};

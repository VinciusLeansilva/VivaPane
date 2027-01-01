import { create } from 'zustand';
import { StateStorage } from 'zustand/middleware';

/** Indica se a última gravação do painel falhou (ex.: navegador sem espaço). */
export const useStorageStatus = create<{ saveFailed: boolean }>()(() => ({ saveFailed: false }));

/**
 * localStorage que não derruba o site quando está cheio ou bloqueado.
 * Fotos em base64 estouram facilmente a cota de ~5 MB do navegador.
 */
export function createSafeStorage(onResult?: (failed: boolean) => void): StateStorage {
  return {
    getItem: (key) => {
      try {
        return localStorage.getItem(key);
      } catch {
        return null;
      }
    },
    setItem: (key, value) => {
      try {
        localStorage.setItem(key, value);
        onResult?.(false);
      } catch (error) {
        console.error(`Não foi possível salvar "${key}" neste navegador.`, error);
        onResult?.(true);
      }
    },
    removeItem: (key) => {
      try {
        localStorage.removeItem(key);
      } catch {
        // Sem acesso ao armazenamento não há nada a remover
      }
    },
  };
}

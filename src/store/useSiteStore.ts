import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { BUSINESS_CONFIG } from '../config/business';
import {
  CATEGORY_HIGHLIGHTS,
  ENCOMENDAS_FAQS,
  HERO_IMAGES,
  INSTAGRAM_POSTS,
  MENU_PRODUCTS,
  SPECIAL_KITS,
  TESTIMONIALS,
} from '../data/catalog';
import {
  BusinessConfig,
  CategoryHighlight,
  FaqItem,
  HeroImages,
  InstagramPost,
  ProductItem,
  SpecialKitItem,
  TestimonialItem,
} from '../types';
import { parseSiteContent, PartialSiteContent } from '../utils/siteContentValidation';
import type { PublishedContent } from '../services/publishing';
import { createSafeStorage, useStorageStatus } from './safeStorage';

export interface SiteContentSnapshot {
  business: BusinessConfig;
  heroImages: HeroImages;
  categories: CategoryHighlight[];
  products: ProductItem[];
  specialKits: SpecialKitItem[];
  instagramPosts: InstagramPost[];
  testimonials: TestimonialItem[];
  faqs: FaqItem[];
}

interface SiteStoreState extends SiteContentSnapshot {
  adminPassword: string;
  /** Há alterações neste navegador que ainda não foram publicadas. */
  hasDraft: boolean;
  /** Versão publicada sobre a qual o conteúdo atual se baseia. */
  publishedVersion: string | null;

  updateBusiness: (patch: Partial<BusinessConfig>) => void;
  updateHeroImages: (patch: Partial<HeroImages>) => void;
  updateCategory: (
    id: CategoryHighlight['id'],
    patch: Partial<CategoryHighlight>
  ) => void;

  addProduct: (product: Omit<ProductItem, 'id'> & { id?: string }) => void;
  updateProduct: (id: string, patch: Partial<ProductItem>) => void;
  deleteProduct: (id: string) => void;
  moveProduct: (id: string, direction: 'up' | 'down') => void;

  addKit: (kit: Omit<SpecialKitItem, 'id'> & { id?: string }) => void;
  updateKit: (id: string, patch: Partial<SpecialKitItem>) => void;
  deleteKit: (id: string) => void;
  moveKit: (id: string, direction: 'up' | 'down') => void;

  addInstagramPost: (post: Omit<InstagramPost, 'id'> & { id?: string }) => void;
  updateInstagramPost: (id: string, patch: Partial<InstagramPost>) => void;
  deleteInstagramPost: (id: string) => void;

  addTestimonial: (item: Omit<TestimonialItem, 'id'> & { id?: string }) => void;
  updateTestimonial: (id: string, patch: Partial<TestimonialItem>) => void;
  deleteTestimonial: (id: string) => void;

  addFaq: (item: Omit<FaqItem, 'id'> & { id?: string }) => void;
  updateFaq: (id: string, patch: Partial<FaqItem>) => void;
  deleteFaq: (id: string) => void;

  setAdminPassword: (newPassword: string) => void;
  importFullBackup: (payload: PartialSiteContent) => void;
  resetAllToDefaults: () => void;
  applyPublished: (published: PublishedContent) => void;
  /** Conclui uma publicação, preservando o que foi editado enquanto ela corria. */
  finishPublishing: (published: PublishedContent, sent: SiteContentSnapshot) => void;
}

function slugifyId(prefix: string, text: string): string {
  const base = text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 36);
  const rand = Math.random().toString(36).slice(2, 6);
  return `${prefix}-${base || 'item'}-${rand}`;
}

function moveArrayItem<T extends { id: string }>(
  list: T[],
  id: string,
  direction: 'up' | 'down'
): T[] {
  const idx = list.findIndex((i) => i.id === id);
  if (idx === -1) return list;
  const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
  if (targetIdx < 0 || targetIdx >= list.length) return list;
  const copy = [...list];
  const [removed] = copy.splice(idx, 1);
  copy.splice(targetIdx, 0, removed);
  return copy;
}

const getInitialSnapshot = (): SiteContentSnapshot => ({
  business: structuredClone(BUSINESS_CONFIG),
  heroImages: structuredClone(HERO_IMAGES),
  categories: structuredClone(CATEGORY_HIGHLIGHTS),
  products: structuredClone(MENU_PRODUCTS).map((p) => ({
    ...p,
    active: p.active ?? true,
  })),
  specialKits: structuredClone(SPECIAL_KITS).map((k) => ({
    ...k,
    active: k.active ?? true,
  })),
  instagramPosts: structuredClone(INSTAGRAM_POSTS),
  testimonials: structuredClone(TESTIMONIALS),
  faqs: structuredClone(ENCOMENDAS_FAQS),
});

export const useSiteStore = create<SiteStoreState>()(
  persist(
    (set, get) => {
      /** Toda alteração feita no painel vira rascunho até ser publicada. */
      const edit = (change: (state: SiteStoreState) => Partial<SiteContentSnapshot>) =>
        set((state) => ({ ...change(state), hasDraft: true }));

      return {
        ...getInitialSnapshot(),
        hasDraft: false,
        publishedVersion: null,
        adminPassword: 'vivapane2026',

        updateBusiness: (patch) =>
          edit((state) => ({
            business: { ...state.business, ...patch },
          })),

        updateHeroImages: (patch) =>
          edit((state) => ({
            heroImages: { ...state.heroImages, ...patch },
          })),

        updateCategory: (id, patch) =>
          edit((state) => ({
            categories: state.categories.map((cat) =>
              cat.id === id ? { ...cat, ...patch } : cat
            ),
          })),

        addProduct: (product) =>
          edit((state) => {
            const newProduct: ProductItem = {
              ...product,
              id: product.id || slugifyId('prod', product.name),
              active: product.active ?? true,
            };
            return { products: [newProduct, ...state.products] };
          }),

        updateProduct: (id, patch) =>
          edit((state) => ({
            products: state.products.map((p) =>
              p.id === id ? { ...p, ...patch } : p
            ),
          })),

        deleteProduct: (id) =>
          edit((state) => ({
            products: state.products.filter((p) => p.id !== id),
          })),

        moveProduct: (id, direction) =>
          edit((state) => ({
            products: moveArrayItem(state.products, id, direction),
          })),

        addKit: (kit) =>
          edit((state) => {
            const newKit: SpecialKitItem = {
              ...kit,
              id: kit.id || slugifyId('kit', kit.name),
              active: kit.active ?? true,
            };
            return { specialKits: [newKit, ...state.specialKits] };
          }),

        updateKit: (id, patch) =>
          edit((state) => ({
            specialKits: state.specialKits.map((k) =>
              k.id === id ? { ...k, ...patch } : k
            ),
          })),

        deleteKit: (id) =>
          edit((state) => ({
            specialKits: state.specialKits.filter((k) => k.id !== id),
          })),

        moveKit: (id, direction) =>
          edit((state) => ({
            specialKits: moveArrayItem(state.specialKits, id, direction),
          })),

        addInstagramPost: (post) =>
          edit((state) => {
            const newPost: InstagramPost = {
              ...post,
              id: post.id || slugifyId('insta', post.tag || 'post'),
            };
            return { instagramPosts: [newPost, ...state.instagramPosts] };
          }),

        updateInstagramPost: (id, patch) =>
          edit((state) => ({
            instagramPosts: state.instagramPosts.map((p) =>
              p.id === id ? { ...p, ...patch } : p
            ),
          })),

        deleteInstagramPost: (id) =>
          edit((state) => ({
            instagramPosts: state.instagramPosts.filter((p) => p.id !== id),
          })),

        addTestimonial: (item) =>
          edit((state) => {
            const newItem: TestimonialItem = {
              ...item,
              id: item.id || slugifyId('dep', item.name),
            };
            return { testimonials: [newItem, ...state.testimonials] };
          }),

        updateTestimonial: (id, patch) =>
          edit((state) => ({
            testimonials: state.testimonials.map((t) =>
              t.id === id ? { ...t, ...patch } : t
            ),
          })),

        deleteTestimonial: (id) =>
          edit((state) => ({
            testimonials: state.testimonials.filter((t) => t.id !== id),
          })),

        addFaq: (item) =>
          edit((state) => {
            const newFaq: FaqItem = {
              ...item,
              id: item.id || slugifyId('faq', item.question),
            };
            return { faqs: [...state.faqs, newFaq] };
          }),

        updateFaq: (id, patch) =>
          edit((state) => ({
            faqs: state.faqs.map((f) =>
              f.id === id ? { ...f, ...patch } : f
            ),
          })),

        deleteFaq: (id) =>
          edit((state) => ({
            faqs: state.faqs.filter((f) => f.id !== id),
          })),

        setAdminPassword: (newPassword) =>
          set({ adminPassword: newPassword.trim() || 'vivapane2026' }),

        importFullBackup: (payload) =>
          edit((state) => ({
            ...payload,
            business: { ...state.business, ...payload.business },
            heroImages: { ...state.heroImages, ...payload.heroImages },
          })),

        resetAllToDefaults: () => edit(() => getInitialSnapshot()),

        finishPublishing: (published, sent) => {
          const current = getSiteSnapshot();
          const isUnchanged = (Object.keys(sent) as (keyof SiteContentSnapshot)[]).every(
            (section) => current[section] === sent[section]
          );
          if (isUnchanged) get().applyPublished(published);
          else set({ publishedVersion: published.version });
        },

        applyPublished: ({ version, content }) =>
          set(() => {
            const defaults = getInitialSnapshot();
            return {
              ...defaults,
              ...content,
              business: { ...defaults.business, ...content?.business },
              heroImages: { ...defaults.heroImages, ...content?.heroImages },
              publishedVersion: version,
              hasDraft: false,
            };
          }),
      };
    },
    {
      name: 'viva-pane-site-admin-v1',
      version: 1,
      storage: createJSONStorage(() =>
        createSafeStorage((saveFailed) => useStorageStatus.setState({ saveFailed }))
      ),
      merge: (persisted, current) => {
        if (!persisted) return current;
        const { data } = parseSiteContent(persisted);
        const saved = persisted as Record<string, unknown>;
        const adminPassword =
          typeof saved.adminPassword === 'string' ? saved.adminPassword : current.adminPassword;
        // Dados salvos antes de existir publicação são edições do painel, logo rascunho
        const hasDraft = saved.hasDraft !== false;
        const publishedVersion =
          typeof saved.publishedVersion === 'string' ? saved.publishedVersion : null;
        // Sem edição nem publicação, o salvo é só uma cópia antiga dos padrões do código
        if (!hasDraft && !publishedVersion) return { ...current, adminPassword };

        return {
          ...current,
          ...data,
          business: { ...current.business, ...data.business },
          heroImages: { ...current.heroImages, ...data.heroImages },
          adminPassword,
          hasDraft,
          publishedVersion,
        };
      },
    }
  )
);

export function getSiteSnapshot(): SiteContentSnapshot {
  const { business, heroImages, categories, products, specialKits, instagramPosts, testimonials, faqs } =
    useSiteStore.getState();
  return { business, heroImages, categories, products, specialKits, instagramPosts, testimonials, faqs };
}

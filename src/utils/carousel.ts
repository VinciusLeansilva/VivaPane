export const CAROUSEL_A11Y = {
  enabled: true,
  paginationBulletMessage: 'Ir para o depoimento {{index}}',
  containerMessage: 'Depoimentos de clientes',
  slideLabelMessage: '{{index}} de {{slidesLength}}',
};

export const prefersReducedMotion = (): boolean =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

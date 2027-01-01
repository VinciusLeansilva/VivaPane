import { useSyncExternalStore } from 'react';

interface InstallPromptEvent extends Event {
  prompt: () => Promise<void>;
}

let promptEvent: InstallPromptEvent | null = null;
const listeners = new Set<() => void>();

function setPromptEvent(event: InstallPromptEvent | null) {
  promptEvent = event;
  listeners.forEach((notify) => notify());
}

// O evento pode chegar antes de a tela montar, por isso é ouvido já na carga do módulo
window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  setPromptEvent(event as InstallPromptEvent);
});
window.addEventListener('appinstalled', () => setPromptEvent(null));

const isStandalone = () =>
  window.matchMedia('(display-mode: standalone)').matches ||
  (navigator as { standalone?: boolean }).standalone === true;

const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent);

/** No iPhone não existe botão de instalar: a pessoa precisa usar o menu Compartilhar. */
export function useInstallApp() {
  const event = useSyncExternalStore(
    (notify) => {
      listeners.add(notify);
      return () => listeners.delete(notify);
    },
    () => promptEvent
  );

  return {
    install: event
      ? async () => {
          await event.prompt();
          // Cada evento só pode ser usado uma vez
          setPromptEvent(null);
        }
      : null,
    needsManualInstall: !event && isIOS() && !isStandalone(),
  };
}

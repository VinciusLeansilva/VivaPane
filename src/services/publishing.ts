import { SiteContentSnapshot } from '../store/useSiteStore';
import { PartialSiteContent, parseSiteContent } from '../utils/siteContentValidation';

export interface PublishedContent {
  version: string | null;
  content: PartialSiteContent | null;
}

export interface AdminSession {
  /** O que falta configurar no servidor, ou null se a publicação está ativa. */
  setupProblem: string | null;
  authenticated: boolean;
}

/** O servidor respondeu, mas a hospedagem não executa a API (ex.: npm run dev). */
export class ApiUnavailableError extends Error {}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let response: Response;
  try {
    response = await fetch(path, {
      ...init,
      // Exigido pela API: prova que o pedido partiu deste site
      headers: { 'X-Viva-Pane': '1', ...init?.headers },
    });
  } catch {
    throw new Error('Sem conexão com o servidor. Verifique a internet e tente de novo.');
  }
  if (response.status >= 500 && !response.headers.get('content-type')?.includes('json')) {
    throw new Error('O servidor falhou. Tente de novo em instantes.');
  }
  // Sem PHP (ex.: npm run dev) a resposta não é JSON
  if (!response.headers.get('content-type')?.includes('application/json')) {
    throw new ApiUnavailableError('O servidor de publicação não está disponível.');
  }
  const body = await response.json();
  if (!response.ok) throw new Error(body.error ?? 'Erro no servidor. Tente de novo.');
  return body as T;
}

export const getAdminSession = () => request<AdminSession>('/api/session.php');

export const login = (password: string) =>
  request('/api/session.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ password }),
  });

export const changePassword = (currentPassword: string, newPassword: string) =>
  request('/api/session.php', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ currentPassword, newPassword }),
  });

export const logout = () => request('/api/session.php', { method: 'DELETE' });

export async function fetchPublishedContent(): Promise<PublishedContent> {
  const body = await request<{ version: string | null; content: unknown }>(
    '/api/content.php'
  );
  return {
    version: body.version,
    content: body.version ? parseSiteContent(body.content).data : null,
  };
}

/** Envia uma foto em data URL e devolve o endereço público. */
export async function uploadImage(dataUrl: string): Promise<string> {
  const [header, base64] = dataUrl.split(',');
  const bytes = Uint8Array.from(atob(base64), (char) => char.charCodeAt(0));
  const { url } = await request<{ url: string }>('/api/upload.php', {
    method: 'POST',
    headers: { 'Content-Type': /data:([^;]+)/.exec(header)?.[1] ?? 'application/octet-stream' },
    body: bytes,
  });
  return url;
}

/** Envia as fotos ainda guardadas no navegador, trocando-as por endereços públicos. */
async function uploadEmbeddedImages(content: SiteContentSnapshot): Promise<SiteContentSnapshot> {
  let text = JSON.stringify(content);
  const images = new Set(text.match(/data:image\/[^"]+/g));
  for (const image of images) {
    text = text.split(image).join(await uploadImage(image));
  }
  return JSON.parse(text);
}

export async function publishContent(
  draft: SiteContentSnapshot,
  baseVersion: string | null
): Promise<{ version: string; content: SiteContentSnapshot }> {
  const content = await uploadEmbeddedImages(draft);
  const { version } = await request<{ version: string }>('/api/content.php', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ baseVersion, content }),
  });
  return { version, content };
}

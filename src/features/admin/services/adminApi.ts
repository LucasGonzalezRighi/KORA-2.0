import axios from 'axios';

import { ROUTES_API } from '@/constants/routes.api';
import type { PostTemplate } from '@/features/blog/model';
import type { Locale } from '@/i18n/config';
import { apiClient } from '@/lib/axios';

import type { AdminErrorCode, AdminPostDetail, EditorValues } from '../types';

/** Una portada puede tardar en subir con una conexión lenta. */
const UPLOAD_TIMEOUT_MS = 60_000;

/** Error del BFF, con su código. `NETWORK` si ni siquiera llegó una respuesta. */
export class AdminApiError extends Error {
  constructor(
    readonly code: AdminErrorCode | 'NETWORK',
    readonly missing?: Record<Locale, string[]>,
  ) {
    super(code);
    this.name = 'AdminApiError';
  }
}

function isErrorBody(
  data: unknown,
): data is { code: AdminErrorCode; missing?: Record<Locale, string[]> } {
  return typeof data === 'object' && data !== null && 'code' in data;
}

async function call<T>(request: Promise<{ data: T }>): Promise<T> {
  try {
    return (await request).data;
  } catch (error) {
    const data: unknown = axios.isAxiosError(error) ? error.response?.data : undefined;
    if (isErrorBody(data)) throw new AdminApiError(data.code, data.missing);
    throw new AdminApiError('NETWORK');
  }
}

type PostResponse = { post: AdminPostDetail };

/** Todas las llamadas del panel a su BFF (`/api/admin/**`). */
export const adminApi = {
  login: (input: { email: string; password: string }) =>
    call<{ mustChangePassword: boolean }>(apiClient.post(ROUTES_API.admin.session, input)),

  logout: () => call(apiClient.delete(ROUTES_API.admin.session)),

  changePassword: (input: { current: string; next: string }) =>
    call(apiClient.put(ROUTES_API.admin.password, input)),

  createPost: (template: PostTemplate) =>
    call<{ id: string }>(apiClient.post(ROUTES_API.admin.posts, { template })),

  savePost: (id: string, values: EditorValues) =>
    call<PostResponse>(apiClient.put(ROUTES_API.admin.post(id), values)),

  publish: (id: string) => call<PostResponse>(apiClient.post(ROUTES_API.admin.publish(id))),

  unpublish: (id: string) => call<PostResponse>(apiClient.post(ROUTES_API.admin.unpublish(id))),

  discard: (id: string) => call<PostResponse>(apiClient.post(ROUTES_API.admin.discard(id))),

  feature: (id: string) => call(apiClient.post(ROUTES_API.admin.feature(id))),

  deletePost: (id: string) => call(apiClient.delete(ROUTES_API.admin.post(id))),

  uploadCover: (file: File) => {
    const form = new FormData();
    form.set('file', file);
    // El navegador completa el `boundary` del multipart.
    return call<{ url: string }>(
      apiClient.post(ROUTES_API.admin.uploads, form, {
        headers: { 'Content-Type': 'multipart/form-data' },
        timeout: UPLOAD_TIMEOUT_MS,
      }),
    );
  },
};

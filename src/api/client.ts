import { env } from '../config/env';
import { tokenStorage } from '../services/storage/tokenStorage';
import type { AuthSession, AuthTokens } from '../types/auth';

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

type ApiRequestOptions = {
  method?: HttpMethod;
  body?: unknown;
  headers?: Record<string, string>;
  auth?: boolean;
  rawBody?: boolean;
  retryOnUnauthorized?: boolean;
  signal?: AbortSignal;
};

export class ApiError extends Error {
  status: number;
  details: unknown;

  constructor(message: string, status: number, details: unknown) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.details = details;
  }
}

let refreshPromise: Promise<AuthTokens | null> | null = null;

async function request<T>(
  path: string,
  options: ApiRequestOptions = {},
  retryCount = 0,
): Promise<T> {
  const headers: Record<string, string> = {
    Accept: 'application/json',
    ...options.headers,
  };

  const body = createRequestBody(options.body, headers, options.rawBody);

  if (options.auth !== false) {
    const tokens = await tokenStorage.getTokens();

    if (tokens?.accessToken) {
      headers.Authorization = `Bearer ${tokens.accessToken}`;
    }
  }

  const response = await fetch(buildUrl(path), {
    method: options.method ?? 'GET',
    headers,
    body,
    signal: options.signal,
  });

  if (
    response.status === 401 &&
    options.auth !== false &&
    options.retryOnUnauthorized !== false &&
    retryCount === 0
  ) {
    const refreshedTokens = await refreshAccessToken();

    if (refreshedTokens) {
      return request<T>(path, options, retryCount + 1);
    }
  }

  if (!response.ok) {
    throw await createApiError(response);
  }

  return parseResponse<T>(response);
}

function buildUrl(path: string) {
  if (path.startsWith('http')) {
    return path;
  }

  return `${env.apiBaseUrl}${path}`;
}

function createRequestBody(
  body: unknown,
  headers: Record<string, string>,
  rawBody = false,
): RequestInit['body'] | undefined {
  if (body === undefined) {
    return undefined;
  }

  if (rawBody) {
    return body as RequestInit['body'];
  }

  if (typeof FormData !== 'undefined' && body instanceof FormData) {
    return body;
  }

  if (!headers['Content-Type']) {
    headers['Content-Type'] = 'application/json';
  }

  return JSON.stringify(body);
}

async function parseResponse<T>(response: Response): Promise<T> {
  if (response.status === 204) {
    return undefined as T;
  }

  const text = await response.text();

  if (!text) {
    return undefined as T;
  }

  return JSON.parse(text) as T;
}

async function createApiError(response: Response) {
  let details: unknown = null;

  try {
    details = await response.json();
  } catch {
    details = await response.text();
  }

  const message =
    typeof details === 'object' && details !== null && 'message' in details
      ? String(details.message)
      : `Request failed with status ${response.status}`;

  return new ApiError(message, response.status, details);
}

async function refreshAccessToken() {
  if (!refreshPromise) {
    refreshPromise = refreshAccessTokenRequest().finally(() => {
      refreshPromise = null;
    });
  }

  return refreshPromise;
}

async function refreshAccessTokenRequest() {
  const currentTokens = await tokenStorage.getTokens();

  if (!currentTokens?.refreshToken) {
    return null;
  }

  try {
    const session = await request<AuthSession>(
      '/auth/refresh',
      {
        method: 'POST',
        body: {
          refreshToken: currentTokens.refreshToken,
        },
        auth: false,
        retryOnUnauthorized: false,
      },
      1,
    );

    await tokenStorage.setTokens(session.tokens);
    return session.tokens;
  } catch {
    await tokenStorage.clearTokens();
    return null;
  }
}

export const apiClient = {
  get: <T>(path: string, options?: Omit<ApiRequestOptions, 'method' | 'body'>) =>
    request<T>(path, { ...options, method: 'GET' }),

  post: <T>(
    path: string,
    body?: unknown,
    options?: Omit<ApiRequestOptions, 'method' | 'body'>,
  ) => request<T>(path, { ...options, method: 'POST', body }),

  put: <T>(
    path: string,
    body?: unknown,
    options?: Omit<ApiRequestOptions, 'method' | 'body'>,
  ) => request<T>(path, { ...options, method: 'PUT', body }),

  patch: <T>(
    path: string,
    body?: unknown,
    options?: Omit<ApiRequestOptions, 'method' | 'body'>,
  ) => request<T>(path, { ...options, method: 'PATCH', body }),

  delete: <T>(
    path: string,
    options?: Omit<ApiRequestOptions, 'method' | 'body'>,
  ) => request<T>(path, { ...options, method: 'DELETE' }),

  putExternal: <T>(
    url: string,
    body: RequestInit['body'],
    headers?: Record<string, string>,
  ) =>
    request<T>(url, {
      method: 'PUT',
      body,
      headers,
      auth: false,
      rawBody: true,
      retryOnUnauthorized: false,
    }),
};

import type { RequestOptions } from './httpClient';
import { interpolateTemplate, toVariableMap } from './requestRuntime';
import type { Collection, EnvVariable, Request } from '../store/apiStore';

export type Interpolate = (value: string) => string;

interface VariableSources {
  collections: Collection[];
  globalEnvVars: EnvVariable[];
  workspaceEnvVars: EnvVariable[];
  collectionEnvVars: Record<string, EnvVariable[]>;
}

/**
 * Builds the interpolation function for a request, resolving variables in scope order:
 * global → workspace → collection → request (later scopes win).
 */
export function createInterpolator(request: Request, sources: VariableSources): Interpolate {
  const collectionId = sources.collections.find((collection) => collection.requests.includes(request.id))?.id;
  const collectionVars = collectionId ? sources.collectionEnvVars[collectionId] ?? [] : [];
  const variables = toVariableMap(sources.globalEnvVars, sources.workspaceEnvVars, collectionVars, request.envVars ?? []);
  return (value: string) => interpolateTemplate(value, variables);
}

/**
 * Turns a stored request into the options the HTTP client sends.
 * Shared by Send, collection runs, load tests and scheduled automation so they all behave the same.
 */
export function buildRequestPayload(request: Request, interpolate: Interpolate): RequestOptions {
  const headers: Record<string, string> = {};
  (request.headers ?? [])
    .filter((h) => h.enabled && h.key && h.value)
    .forEach((h) => {
      headers[h.key] = interpolate(h.value);
    });

  const params: Record<string, string> = {};
  (request.queryParams ?? [])
    .filter((p) => p.enabled && p.key && p.value)
    .forEach((p) => {
      params[p.key] = interpolate(p.value);
    });

  let body: unknown;
  const bodyType = request.body?.type ?? 'none';
  const content = interpolate(request.body?.content || '');
  if (bodyType === 'json' && content) {
    try {
      body = JSON.parse(content);
    } catch {
      body = content;
    }
  } else if (bodyType === 'text') {
    body = content;
  } else if (bodyType === 'x-www-form-urlencoded') {
    const pairs = content.split(/\r?\n/).filter(Boolean).map((line) => line.split('='));
    body = Object.fromEntries(pairs.map(([k, ...v]) => [k?.trim(), v.join('=').trim()]));
    headers['Content-Type'] = 'application/x-www-form-urlencoded';
  } else if (bodyType === 'form' || bodyType === 'multipart') {
    const formData = new FormData();
    content.split(/\r?\n/).filter(Boolean).forEach((line) => {
      const [k, ...v] = line.split('=');
      if (k) formData.append(k.trim(), v.join('=').trim());
    });
    body = formData;
  }

  const auth = request.auth;
  if (auth?.type === 'bearer' && auth.token) {
    headers.Authorization = `Bearer ${interpolate(auth.token)}`;
  }
  if (auth?.type === 'basic') {
    headers.Authorization = `Basic ${btoa(`${interpolate(auth.username)}:${interpolate(auth.password)}`)}`;
  }
  if (auth?.type === 'apiKey' && auth.apiKeyHeader) {
    headers[auth.apiKeyHeader] = interpolate(auth.apiKeyValue);
  }

  return {
    method: request.method,
    url: interpolate(request.url),
    headers,
    params,
    body,
    timeoutMs: request.settings?.timeoutMs ?? 30000,
  };
}

/** Collision-safe id for collections, requests, history and reports. */
export function createId(prefix: string) {
  const random = typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID().slice(0, 8)
    : Math.random().toString(36).slice(2, 10);
  return `${prefix}-${Date.now()}-${random}`;
}

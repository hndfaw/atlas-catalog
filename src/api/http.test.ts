import { http, HttpResponse } from 'msw';
import { server } from '../../mocks/server';
import { requestJson } from './http';

describe('JSON request helper', () => {
  it('returns decoded JSON from a successful response', async () => {
    server.use(http.get('/api/probe', () => HttpResponse.json({ ready: true, version: 2 })));

    await expect(requestJson<{ ready: boolean; version: number }>('/api/probe')).resolves.toEqual({ ready: true, version: 2 });
  });

  it('adds the JSON accept header and preserves caller headers', async () => {
    let accepted = '';
    let requestedBy = '';
    server.use(http.get('/api/header-probe', ({ request }) => {
      accepted = request.headers.get('Accept') ?? '';
      requestedBy = request.headers.get('X-Atlas-User') ?? '';
      return HttpResponse.json({ ok: true });
    }));

    await requestJson('/api/header-probe', { headers: { 'X-Atlas-User': 'catalog-ui' } });
    expect(accepted).toBe('application/json');
    expect(requestedBy).toBe('catalog-ui');
  });

  it('returns a typed API error with the server code and status', async () => {
    server.use(http.get('/api/missing', () => HttpResponse.json({ code: 'missing_record', message: 'Record was not found' }, { status: 404 })));

    await expect(requestJson('/api/missing')).rejects.toMatchObject({ name: 'ApiError', status: 404, code: 'missing_record', message: 'Record was not found' });
  });

  it('falls back to the response status when an error body is not JSON', async () => {
    server.use(http.get('/api/bad-gateway', () => new HttpResponse('upstream response could not be parsed', { status: 502, statusText: 'Bad Gateway' })));

    await expect(requestJson('/api/bad-gateway')).rejects.toMatchObject({ status: 502, code: 'unknown', message: 'Bad Gateway' });
  });

  it('keeps the abort signal on the outgoing request', async () => {
    let requestWasAborted = false;
    server.use(http.get('/api/cancellable', ({ request }) => {
      requestWasAborted = request.signal.aborted;
      return HttpResponse.json({ ok: true });
    }));
    const controller = new AbortController();

    await requestJson('/api/cancellable', { signal: controller.signal });
    expect(requestWasAborted).toBe(false);
    expect(controller.signal.aborted).toBe(false);
  });
});

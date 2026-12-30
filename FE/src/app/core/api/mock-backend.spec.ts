import { HttpBackend, HttpClient, provideHttpClient } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';

import { ApiService } from './api.service';
import { MOCK_ROUTES, MockBackend, MockRoute } from './mock-backend';

describe('ApiService with MockBackend', () => {
  let api: ApiService;

  beforeEach(() => {
    const routes: MockRoute[] = [
      { method: 'GET', path: '/echo', respond: (params) => params.toString() },
      {
        method: 'GET',
        path: '/items/:id',
        respond: (_params, { id }) => (id === 'a b' ? id : undefined),
      },
    ];
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        { provide: MOCK_ROUTES, useValue: routes },
        { provide: HttpBackend, useClass: MockBackend },
      ],
    });
    api = TestBed.inject(ApiService);
  });

  it('repeats list params and leaves out empty ones', async () => {
    const params = { q: '', brand: ['bandai', 'alter'], series: [], page: 2 };

    expect(await firstValueFrom(api.get('/echo', params))).toBe('brand=bandai&brand=alter&page=2');
  });

  it('answers 404 for an unknown path or method', async () => {
    await expect(firstValueFrom(api.get('/missing'))).rejects.toMatchObject({ status: 404 });
    await expect(firstValueFrom(api.post('/echo', {}))).rejects.toMatchObject({ status: 404 });
  });

  it('passes the path params, and answers 404 when there is no answer', async () => {
    expect(await firstValueFrom(api.get('/items/a%20b'))).toBe('a b');
    await expect(firstValueFrom(api.get('/items/c'))).rejects.toMatchObject({ status: 404 });
    await expect(firstValueFrom(api.get('/items/mock:500'))).rejects.toMatchObject({
      status: 500,
    });
  });

  it('forces an error with a mock:<status> param', async () => {
    await expect(firstValueFrom(api.get('/echo', { q: 'mock:500' }))).rejects.toMatchObject({
      status: 500,
    });
  });

  it('ignores mock:slow as a param', async () => {
    vi.useFakeTimers();
    const answer = firstValueFrom(api.get('/echo', { q: 'mock:slow', page: 2 }));
    await vi.advanceTimersByTimeAsync(5000);
    vi.useRealTimers();

    expect(await answer).toBe('page=2');
  });

  it('sends requests outside the API to the network', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response('"real"'));

    expect(await firstValueFrom(TestBed.inject(HttpClient).get('/other.json'))).toBe('real');
    fetchSpy.mockRestore();
  });
});

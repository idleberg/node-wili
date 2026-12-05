import { afterEach, describe, expect, test, vi } from 'vitest';
import { createWienerLinien } from '../src/index.ts';

const ok = (data: unknown) => ({ data, message: { value: 'OK', messageCode: 1 } });

function mockFetch(body: unknown, init?: ResponseInit) {
	const fetch = vi.fn(async (_url: string) => Response.json(body, init));
	vi.stubGlobal('fetch', fetch);
	return fetch;
}

function requestedUrl(fetch: ReturnType<typeof mockFetch>) {
	return new URL(fetch.mock.calls[0][0]);
}

afterEach(() => {
	vi.unstubAllGlobals();
	vi.restoreAllMocks();
});

describe('monitor()', () => {
	test.each([
		['4111', ['4111']],
		[4111, ['4111']],
		[
			['4111', '4118'],
			['4111', '4118'],
		],
		[
			[4111, 4118],
			['4111', '4118'],
		],
	])('sends stopId %j', async (stopId, expected) => {
		const fetch = mockFetch(ok({ monitors: [] }));

		const data = await createWienerLinien().monitor(stopId);
		const url = requestedUrl(fetch);

		expect(data).toEqual({ monitors: [] });
		expect(url.origin + url.pathname).toBe('https://www.wienerlinien.at/ogd_realtime/monitor');
		expect(url.searchParams.getAll('stopId')).toEqual(expected);
	});

	test('accepts options only', async () => {
		const fetch = mockFetch(ok({ monitors: [] }));

		await createWienerLinien().monitor({ diva: 60201040 });

		expect(requestedUrl(fetch).search).toBe('?diva=60201040');
	});

	test.each([
		[true, '1'],
		[false, '0'],
	])('sends aArea %s as %s', async (aArea, expected) => {
		const fetch = mockFetch(ok({ monitors: [] }));

		await createWienerLinien().monitor(4111, { aArea });

		expect(requestedUrl(fetch).searchParams.get('aArea')).toBe(expected);
	});

	test('repeats activateTrafficInfo for arrays', async () => {
		const fetch = mockFetch(ok({ monitors: [] }));

		await createWienerLinien().monitor(4111, { activateTrafficInfo: ['stoerunglang', 'aufzugsinfo'] });

		expect(requestedUrl(fetch).searchParams.getAll('activateTrafficInfo')).toEqual(['stoerunglang', 'aufzugsinfo']);
	});

	test('skips undefined options', async () => {
		const fetch = mockFetch(ok({ monitors: [] }));

		await createWienerLinien().monitor(4111, { diva: undefined });

		expect(requestedUrl(fetch).search).toBe('?stopId=4111');
	});
});

describe.each([
	['newsList', 'pois'],
	['trafficInfoList', 'trafficInfos'],
] as const)('%s()', (method, key) => {
	test('sends no params by default', async () => {
		const fetch = mockFetch(ok({ [key]: [] }));

		const data = await createWienerLinien()[method]();
		const url = requestedUrl(fetch);

		expect(data).toEqual({ [key]: [] });
		expect(url.pathname).toBe(`/ogd_realtime/${method}`);
		expect(url.search).toBe('');
	});

	test.each([
		[{ relatedLine: 37 }, 'relatedLine=37'],
		[{ relatedLine: ['37', '38'] }, 'relatedLine=37&relatedLine=38'],
		[{ relatedStop: [304, 834] }, 'relatedStop=304&relatedStop=834'],
		[{ name: 'foo' }, 'name=foo'],
	])('sends %j', async (options, expected) => {
		const fetch = mockFetch(ok({ [key]: [] }));

		await createWienerLinien()[method](options);

		expect(requestedUrl(fetch).search).toBe(`?${expected}`);
	});
});

describe('errors', () => {
	test('throws on HTTP errors', async () => {
		mockFetch({}, { status: 500, statusText: 'Internal Server Error' });

		await expect(createWienerLinien().monitor(4111)).rejects.toThrow('HTTP 500: Internal Server Error');
	});

	test('throws on API errors reported with HTTP 200', async () => {
		mockFetch({ data: {}, message: { value: 'Parameter ungültig', messageCode: 320 } });

		await expect(createWienerLinien().monitor('abc')).rejects.toThrow('API 320: Parameter ungültig');
	});

	test('throws when the response has no message', async () => {
		mockFetch({ data: {} });

		await expect(createWienerLinien().newsList()).rejects.toThrow('API undefined');
	});

	test('rejects when fetch fails', async () => {
		vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('fetch failed')));

		await expect(createWienerLinien().trafficInfoList()).rejects.toThrow('fetch failed');
	});

	test('throws when fetch is not a function', () => {
		expect(() => createWienerLinien('fetch' as never)).toThrow(TypeError);
	});

	test('warns about custom fetch', () => {
		const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});

		createWienerLinien(vi.fn());

		expect(warn).toHaveBeenCalledWith(expect.stringContaining('deprecated'));
	});
});

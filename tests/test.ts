import { test } from 'uvu';
import * as assert from 'uvu/assert';
import { createWienerLinien } from '../src/index.ts';

const wl = createWienerLinien();

test('monitor() returns "monitors - string"', () => {
	return Promise.resolve(wl.monitor('4111'))
		.then((data) => {
			const expected = true;
			const actual = 'monitors' in data;

			assert.is(actual, expected);
		})
		.catch();
});

test('monitor() returns "monitors" - number', () => {
	return Promise.resolve(wl.monitor(4111))
		.then((data) => {
			const expected = true;
			const actual = 'monitors' in data;

			assert.is(actual, expected);
		})
		.catch();
});

test('monitor() returns "monitors - string[]"', () => {
	return Promise.resolve(wl.monitor(['4111', '4118', '4202', '4213', '4429', '4408']))
		.then((data) => {
			const expected = true;
			const actual = 'monitors' in data;

			assert.is(actual, expected);
		})
		.catch();
});

test('monitor() returns "monitors" - number[]', () => {
	return Promise.resolve(wl.monitor([4111, 4118, 4202, 4213, 4429, 4408]))
		.then((data) => {
			const expected = true;
			const actual = 'monitors' in data;

			assert.is(actual, expected);
		})
		.catch();
});

test('monitor() accepts options only - diva', async () => {
	const { monitors } = await wl.monitor({ diva: 60201040 });

	assert.ok(monitors.length > 0);
});

test('monitor() aArea includes all platforms of the area', async () => {
	const single = await wl.monitor(4111);
	const area = await wl.monitor(4111, { aArea: true });

	assert.ok(area.monitors.length > single.monitors.length);
});

test('monitor() throws on API error', async () => {
	try {
		await wl.monitor('abc');
		assert.unreachable();
	} catch (error) {
		assert.match((error as Error).message, 'API 320');
	}
});

test('newsList() returns "pois" (relatedLine) - string[]', () => {
	return Promise.resolve(wl.newsList({ relatedLine: ['37', '38', '41', '42', '43', '44'] }))
		.then((data) => {
			const expected = true;
			const actual = 'pois' in data;

			assert.is(actual, expected);
		})
		.catch();
});

test('newsList() returns "pois" (relatedLine) - number[]', () => {
	return Promise.resolve(wl.newsList({ relatedLine: [37, 38, 41, 42, 43, 44] }))
		.then((data) => {
			const expected = true;
			const actual = 'pois' in data;

			assert.is(actual, expected);
		})
		.catch();
});

test('newsList() returns "pois" (relatedLine) - string', () => {
	return Promise.resolve(wl.newsList({ relatedLine: '37' }))
		.then((data) => {
			const expected = true;
			const actual = 'pois' in data;

			assert.is(actual, expected);
		})
		.catch();
});

test('newsList() returns "pois" (relatedLine) - number', () => {
	return Promise.resolve(wl.newsList({ relatedLine: 37 }))
		.then((data) => {
			const expected = true;
			const actual = 'pois' in data;

			assert.is(actual, expected);
		})
		.catch();
});

test('newsList() returns "pois" (relatedStop) - string', () => {
	return Promise.resolve(wl.newsList({ relatedStop: '304' }))
		.then((data) => {
			const expected = true;
			const actual = 'pois' in data;

			assert.is(actual, expected);
		})
		.catch();
});

test('newsList() returns "pois" (relatedStop) - number', () => {
	return Promise.resolve(wl.newsList({ relatedStop: 304 }))
		.then((data) => {
			const expected = true;
			const actual = 'pois' in data;

			assert.is(actual, expected);
		})
		.catch();
});

test('newsList() returns "pois" (relatedStop) - string[]', () => {
	return Promise.resolve(wl.newsList({ relatedStop: ['304', '834'] }))
		.then((data) => {
			const expected = true;
			const actual = 'pois' in data;

			assert.is(actual, expected);
		})
		.catch();
});

test('newsList() returns "pois" (relatedStop) - number[]', () => {
	return Promise.resolve(wl.newsList({ relatedStop: [304, 834] }))
		.then((data) => {
			const expected = true;
			const actual = 'pois' in data;

			assert.is(actual, expected);
		})
		.catch();
});

test('trafficInfoList() returns "trafficInfos" (relatedLine) - string[]', () => {
	return Promise.resolve(wl.trafficInfoList({ relatedLine: ['37', '38', '41', '42', '43', '44'] }))
		.then((data) => {
			const expected = true;
			const actual = 'trafficInfos' in data;

			assert.is(actual, expected);
		})
		.catch();
});

test('trafficInfoList() returns "trafficInfos" (relatedLine) - number[]', () => {
	return Promise.resolve(wl.trafficInfoList({ relatedLine: [37, 38, 41, 42, 43, 44] }))
		.then((data) => {
			const expected = true;
			const actual = 'trafficInfos' in data;

			assert.is(actual, expected);
		})
		.catch();
});

test('trafficInfoList() returns "trafficInfos" (relatedLine) - string', () => {
	return Promise.resolve(wl.trafficInfoList({ relatedLine: '37' }))
		.then((data) => {
			const expected = true;
			const actual = 'trafficInfos' in data;

			assert.is(actual, expected);
		})
		.catch();
});

test('trafficInfoList() returns "trafficInfos" (relatedLine) number', () => {
	return Promise.resolve(wl.trafficInfoList({ relatedLine: 37 }))
		.then((data) => {
			const expected = true;
			const actual = 'trafficInfos' in data;

			assert.is(actual, expected);
		})
		.catch();
});

test('trafficInfoList() returns "trafficInfos"', () => {
	return Promise.resolve(wl.trafficInfoList())
		.then((data) => {
			const expected = true;
			const actual = 'trafficInfos' in data;

			assert.is(actual, expected);
		})
		.catch();
});

test.run();

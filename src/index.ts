import type * as Wili from './types.ts';

export type * from './types.ts';

/**
 * Creates an instance of the WienerLinien API client.
 * @param fetchParam The fetch function to use for making HTTP requests.
 * @returns The WienerLinien API client.
 * @throws If the supplied fetch parameter is not a function.
 */
export function createWienerLinien(fetchParam = globalThis.fetch) {
	if (typeof fetchParam !== 'function') {
		throw new TypeError('The supplied fetch parameter is not a function');
	}

	if (fetchParam !== globalThis.fetch) {
		console.warn('Providing a custom fetch implementation is deprecated and will be removed in future versions.');
	}

	/**
	 * Returns real-time data for a station.
	 * @param stopId The stop ID (formerly RBL number), or the monitor options.
	 * @param options The monitor options.
	 * @returns The real-time data for the station.
	 */
	async function monitor(
		stopId: Wili.StringNumbers | Wili.MonitorOptions,
		options: Wili.MonitorOptions = {},
	): Promise<Wili.MonitorResponse> {
		const urlParams: Wili.MonitorOptions = {
			...options,
			...(typeof stopId === 'object' && !Array.isArray(stopId) ? stopId : { stopId }),
		};

		return (await apiCall('monitor', urlParams)) as Wili.MonitorResponse;
	}

	/**
	 * Returns news, elevator maintenance, and other information.
	 * @param options The news list options.
	 * @returns The news and information.
	 */
	async function newsList(options: Wili.NewsListOptions = {}): Promise<Wili.NewsListResponse> {
		return (await apiCall('newsList', options)) as Wili.NewsListResponse;
	}

	/**
	 * Returns interruptions of operations and elevator outages.
	 * @param options The traffic info options.
	 * @returns The traffic information.
	 */
	async function trafficInfoList(options: Wili.TrafficInfoOptions = {}): Promise<Wili.TrafficInfoListResponse> {
		return (await apiCall('trafficInfoList', options)) as Wili.TrafficInfoListResponse;
	}

	/**
	 * Builds the URL for making API requests.
	 * @param urlPath The URL path.
	 * @param urlParams The URL parameters.
	 * @returns The constructed URL.
	 */
	function buildUrl(urlPath: string, urlParams: Wili.UrlParams) {
		const searchParams = new URLSearchParams();

		for (const [key, value] of Object.entries(urlParams)) {
			if (value === undefined) {
				continue;
			}

			if (typeof value === 'boolean') {
				// The API only understands 0 and 1
				searchParams.set(key, value ? '1' : '0');
			} else if (Array.isArray(value)) {
				for (const item of value) {
					searchParams.append(key, String(item));
				}
			} else {
				searchParams.set(key, String(value));
			}
		}

		return new URL(`https://www.wienerlinien.at/ogd_realtime/${urlPath}?${searchParams.toString()}`);
	}

	/**
	 * Checks the response status and throws an error if it's not OK.
	 * @param response - The HTTP response.
	 * @returns The resolved response if the status is OK.
	 * @throws If the response status is not OK.
	 */
	async function checkStatus(response: Response) {
		if (response.ok) {
			return response;
		} else {
			throw new Error(`HTTP ${response.status}: ${response.statusText} (${response.url})`);
		}
	}

	/**
	 * Makes an API call to the specified URL path with the given parameters.
	 * @param urlPath The URL path.
	 * @param urlParams The URL parameters.
	 * @returns The API response data.
	 */
	async function apiCall(urlPath: string, urlParams: Wili.UrlParams) {
		const url = buildUrl(urlPath, urlParams);

		const response = await fetchParam(url.href);
		const checkedResponse = await checkStatus(response);
		const json = (await checkedResponse.json()) as {
			data?: unknown;
			message?: { value: string; messageCode: number };
		};

		// The API reports errors with HTTP 200 and a messageCode other than 1 (OK)
		if (json.message?.messageCode !== 1) {
			throw new Error(`API ${json.message?.messageCode}: ${json.message?.value} (${url.href})`);
		}

		return json.data;
	}

	return {
		monitor,
		newsList,
		trafficInfoList,
	};
}

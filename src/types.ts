export type StringNumbers = number | string | number[] | string[];
export type UrlParams = MonitorOptions | NewsListOptions | TrafficInfoOptions;

export type MonitorOptions = {
	activateTrafficInfo?: string | string[];
	/** Include all platforms of the stop's area. */
	aArea?: boolean;
	/** DIVA number of a station. */
	diva?: StringNumbers;
	/** Stop ID (formerly RBL number). */
	stopId?: StringNumbers;
};

export type NewsListOptions = {
	name?: string | string[];
	relatedLine?: StringNumbers;
	relatedStop?: StringNumbers;
};

export type TrafficInfoOptions = {
	name?: string | string[];
	relatedLine?: StringNumbers;
	relatedStop?: StringNumbers;
};

export type MonitorResponse = {
	monitors: unknown[];
	[key: string]: unknown;
};

export type NewsListResponse = {
	pois: unknown[];
	[key: string]: unknown;
};

export type TrafficInfoListResponse = {
	trafficInfos: unknown[];
	[key: string]: unknown;
};

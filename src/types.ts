export type StringNumbers = number | string | number[] | string[];
export type UrlParams = MonitorParams | NewsListOptions | TrafficInfoOptions;

export type MonitorOptions = {
	activateTrafficInfo?: string | string[];
};

export interface MonitorParams extends MonitorOptions {
	rbl?: StringNumbers;
}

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

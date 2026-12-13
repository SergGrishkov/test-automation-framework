import type { AxiosResponse } from 'axios';

export interface ApiError {
	message?: string;
	code?: string;
	status?: number;
	statusText?: string;
}

export interface ApiCredentials {
	username: string;
	password: string;
}

export type ApiResponse<T, D = unknown> = AxiosResponse<T, D>;

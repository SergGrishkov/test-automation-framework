import { HttpMethod } from '@enums';
import { Logger } from '@src/logger/Logger';
import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse, CreateAxiosDefaults } from 'axios';

export class ApiClient {
	private readonly client: AxiosInstance;
	private readonly logger: Logger;

	constructor(config: CreateAxiosDefaults = {}) {
		this.client = axios.create({
			headers: {
				'Content-Type': 'application/json',
			},
			validateStatus: () => true,
			...config,
		});
		this.logger = new Logger('ApiClient');
		this.setupInterceptors();
	}

	private setupInterceptors<T>(): void {
		this.client.interceptors.request.use(
			(config) => {
				this.logger.info(`[API Request] ${config.method?.toUpperCase()} ${config.url}`);
				return config;
			},
			(error) => Promise.reject(error),
		);

		this.client.interceptors.response.use(
			(response: AxiosResponse<T>) => {
				this.logger.info(`[API Response] ${response.status} ${response.config.url}`);
				return response;
			},
			(error) => {
				this.logger.error(`[API Error] ${error.response?.status} ${error.config?.url}`);
				return Promise.reject(error);
			},
		);
	}

	public setToken(token: string): void {
		this.client.defaults.headers.common['Authorization'] = `Bearer ${token}`;
	}

	public removeToken(name: string): void {
		delete this.client.defaults.headers.common[name];
	}

	public request<T = unknown, D = unknown>(config: AxiosRequestConfig<D>): Promise<AxiosResponse<T, D>> {
		return this.client.request<T, AxiosResponse<T, D>, D>(config);
	}

	public get<T = unknown, D = unknown>(url: string, config?: AxiosRequestConfig<D>): Promise<AxiosResponse<T, D>> {
		return this.client.request<T, AxiosResponse<T, D>, D>({
			method: HttpMethod.GET,
			url,
			...config,
		});
	}

	public post<T = unknown, D = unknown>(
		url: string,
		data?: D,
		config?: AxiosRequestConfig<D>,
	): Promise<AxiosResponse<T, D>> {
		return this.client.request<T, AxiosResponse<T, D>, D>({
			...config,
			method: HttpMethod.POST,
			url,
			data,
		});
	}

	public put<T = unknown, D = unknown>(
		url: string,
		data?: D,
		config?: AxiosRequestConfig<D>,
	): Promise<AxiosResponse<T, D>> {
		return this.client.request<T, AxiosResponse<T, D>, D>({
			...config,
			method: HttpMethod.PUT,
			url,
			data,
		});
	}

	public patch<T = unknown, D = unknown>(
		url: string,
		data?: D,
		config?: AxiosRequestConfig<D>,
	): Promise<AxiosResponse<T, D>> {
		return this.client.request<T, AxiosResponse<T, D>, D>({
			...config,
			method: HttpMethod.PATCH,
			url,
			data,
		});
	}

	public delete<T = unknown, D = unknown>(url: string, config?: AxiosRequestConfig<D>): Promise<AxiosResponse<T, D>> {
		return this.client.request<T, AxiosResponse<T, D>, D>({
			...config,
			method: HttpMethod.DELETE,
			url,
		});
	}
}

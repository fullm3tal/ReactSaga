import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from "axios";

const BASE_URL = "https://jsonplaceholder.typicode.com"

const apiClient: AxiosInstance = axios.create({
	baseURL: BASE_URL,
	timeout: 10000, // 10 seconds
	headers: {
		'Content-Type': 'application/json',
		Accept: 'application/json',
	},
});

export interface ApiError {
	message: string;
	statusCode: number;
	errors?: Record<string, string[]>;
	data?: Record<string, unknown>;
}


/**
 * Request Interceptor
 * Automatically adds auth token to requests
 */
apiClient.interceptors.request.use(
	async (config) => {

		// if (token) {
		// 	config.headers.Authorization = `Bearer ${token}`;
		// }

		// if (__DEV__) {
		// 	console.log(
		// 		`🚀 API Request: ${config.method?.toUpperCase()} ${config.url}`,
		// 		{
		// 			headers: config.headers,
		// 			data: config.data,
		// 		}
		// 	);
		// }
		return config;
	},
	(error) => {
		console.error('Request interceptor error:', error);
		return Promise.reject(error);
	}
);

/**
 * Response Interceptor
 * Handles common response scenarios and token refresh
 */
apiClient.interceptors.response.use(
	(response: AxiosResponse) => {
		if (__DEV__) {
			console.log(
				`✅ API Response: ${response.status} ${response.config.url}`,
				response.data
			);
		}
		return response;
	},
	async (error) => {
		const originalRequest = error.config;

		if (__DEV__) {
			console.log(
				`❌ API Error: ${error.response?.status} ${error.config?.url}`,
				{
					status: error.response?.status,
					data: error.response?.data,
					message: error.message,
				}
			);
		}

		const apiError: ApiError = {
			message:
				"MMMmm " + error.response?.data?.message || error.message || 'An error occurred',
			statusCode: error.response?.status || 500,
			errors: error.response?.data?.errors,
			data: error.response?.data,
		};

		return Promise.reject(apiError);
	}
);

/**
 * API Client Wrapper with typed methods
 */
export class ApiClient {
	private static instance: AxiosInstance = apiClient;

	static async get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
		const response = await this.instance.get<T>(url, config);
		return response.data;
	}

	static async post<T>(
		url: string,
		data?: any,
		config?: AxiosRequestConfig
	): Promise<T> {
		const response = await this.instance.post<T>(url, data, config);
		return response.data;
	}

	static async put<T>(
		url: string,
		data?: any,
		config?: AxiosRequestConfig
	): Promise<T> {
		const response = await this.instance.put<T>(url, data, config);
		return response.data;
	}

	static async patch<T>(
		url: string,
		data?: any,
		config?: AxiosRequestConfig
	): Promise<T> {
		const response = await this.instance.patch<T>(url, data, config);
		return response.data;
	}

	static async delete<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
		const response = await this.instance.delete<T>(url, config);
		return response.data;
	}

	static get axios(): AxiosInstance {
		return this.instance;
	}
}


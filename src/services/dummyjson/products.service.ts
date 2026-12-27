import { ApiClient } from '@clients/api.client';
import { ApiConfig } from '@configs/api.config';
import { BaseService } from '@services/BaseService';
import { ApiError, ApiResponse } from '@models/common/api.types';
import { ProductResponse } from '@models/dummyjson/user/product.model';
import { DummyJsonEndpoints } from '@src/constants/dummyjson.endpoints';

export class ProductService extends BaseService<ApiClient> {
	constructor(apiClient: ApiClient) {
		super(apiClient);
	}

	public static async init(): Promise<ProductService> {
		const apiClient = new ApiClient({ baseURL: ApiConfig.DUMMY_JSON.baseURL });
		return new ProductService(apiClient);
	}

	public async getProducts(): Promise<ApiResponse<ProductResponse | ApiError>> {
		const response = await this.client.get<ProductResponse | ApiError>(DummyJsonEndpoints.PRODUCTS);
		return response;
	}
}

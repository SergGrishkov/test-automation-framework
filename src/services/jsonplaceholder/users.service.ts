import { BaseService } from '../BaseService';
import { ApiClient } from '@src/clients/api.client';
import { ApiConfig } from '@src/configs/api.config';
import { User } from '@models/jsonplaceholder/user/user.model';
import { ApiError, ApiResponse } from '@models/common/api.types';
import { JsonPlaceholderEndpoints } from '@src/constants/jsonplaceholder.endpoints';

export class UsersService extends BaseService<ApiClient> {
	constructor(apiClient: ApiClient) {
		super(apiClient);
	}

	public static async init(): Promise<UsersService> {
		const apiClient = new ApiClient({
			baseURL: ApiConfig.JSON_PLACEHOLDER.baseURL,
		});
		return new UsersService(apiClient);
	}

	public async getUserById(userId: number): Promise<ApiResponse<User | ApiError>> {
		const response = await this.client.get<User | ApiError>(JsonPlaceholderEndpoints.USER_BY_ID(userId));
		return response;
	}
}

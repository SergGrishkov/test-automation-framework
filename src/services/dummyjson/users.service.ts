import { BaseService } from '../BaseService';
import { ApiConfig } from '@configs/api.config';
import { ApiClient } from '@src/clients/api.client';
import { PostResponse } from '@models/dummyjson/user/post.model';
import { ApiError, ApiResponse } from '@models/common/api.types';
import { DummyJsonEndpoints } from '@src/constants/dummyjson.endpoints';
import { UserAddRequest, UserResponse } from '@models/dummyjson/user/user.model';

export class UsersService extends BaseService<ApiClient> {
	constructor(apiClient: ApiClient) {
		super(apiClient);
	}

	public static async init(): Promise<UsersService> {
		const apiClient = new ApiClient({
			baseURL: ApiConfig.DUMMY_JSON.baseURL,
		});
		return new UsersService(apiClient);
	}

	public async getUsers(): Promise<ApiResponse<UserResponse | ApiError>> {
		const response = await this.client.get<UserResponse | ApiError>(DummyJsonEndpoints.USERS);
		return response;
	}

	public async addUser<T>(user: UserAddRequest): Promise<ApiResponse<T>> {
		const response = await this.client.post<UserResponse | ApiError>(DummyJsonEndpoints.ADD_USER, {
			body: JSON.stringify(user),
		});
		return response as ApiResponse<T>;
	}

	public async getPosts(): Promise<ApiResponse<PostResponse | ApiError>> {
		const response = await this.client.get<PostResponse | ApiError>(DummyJsonEndpoints.POSTS);
		return response;
	}
}

import { ApiClient } from '@clients/api.client';
import { ApiConfig } from '@configs/api.config';
import { BaseService } from '@services/BaseService';
import { ApiError, ApiResponse } from '@models/common/api.types';
import { PostResponse } from '@models/dummyjson/user/post.model';
import { DummyJsonEndpoints } from '@src/constants/dummyjson.endpoints';

export class PostsService extends BaseService<ApiClient> {
	constructor(apiClienc: ApiClient) {
		super(apiClienc);
	}

	public static async init(): Promise<PostsService> {
		const apiClient = new ApiClient({ baseURL: ApiConfig.DUMMY_JSON.baseURL });
		return new PostsService(apiClient);
	}

	public async getPosts(): Promise<ApiResponse<PostResponse | ApiError>> {
		const response = await this.client.get<PostResponse | ApiError>(DummyJsonEndpoints.POSTS);
		return response;
	}
}

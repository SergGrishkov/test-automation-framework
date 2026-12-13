import { Timeout } from '@enums';
import type { CreateAxiosDefaults } from 'axios';

export const ApiConfig: Record<string, CreateAxiosDefaults> = {
	JSON_PLACEHOLDER: {
		baseURL: 'https://jsonplaceholder.typicode.com',
		timeout: Timeout.SHORT,
	},

	DUMMY_JSON: {
		baseURL: 'https://dummyjson.com',
		timeout: Timeout.DEFAULT,
	},
};

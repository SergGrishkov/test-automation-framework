import { Timeout } from '@enums';

export const ApiConfig = {
	JSON_PLACEHOLDER: {
		baseURL: 'https://jsonplaceholder.typicode.com',
		timeout: Timeout.SHORT,
	},

	DUMMY_JSON: {
		baseURL: 'https://dummyjson.com',
		timeout: Timeout.DEFAULT,
	},
};

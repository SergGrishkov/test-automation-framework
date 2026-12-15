import { describe, test, expect, beforeAll } from '@jest/globals';
import { Schema } from '@src/schemas/responseSchemas';
import { UsersService as JsonPlaceholderUsersService } from '@services/jsonplaceholder/users.service';

describe('JsonPlaceholder. API Test Suite', () => {
	let jphService: JsonPlaceholderUsersService;

	beforeAll(async () => {
		jphService = await JsonPlaceholderUsersService.init();
	});

	test('Get user by ID and schema validation', async () => {
		const { data, status } = await jphService.getUserById(1);

		expect(status).toBe(200);
		expect(data).validateSchema(Schema.UserJph);
	});

	test('Get user by ID with invalid ID', async () => {
		const { statusText, status } = await jphService.getUserById(-1);

		expect(status).toBe(404);
		expect(statusText).toBe('Not Found');
	});
});

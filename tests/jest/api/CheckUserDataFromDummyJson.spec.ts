import { describe, test, expect, beforeAll, afterAll } from '@jest/globals';
import { Table } from '@enums/table.enum';
import { DuckDBConnection } from '@duckdb/node-api';
import { DuckDbClient } from '@clients/duckDb.client';
import { Schema } from '@src/schemas/responseSchemas';
import { User } from '@models/dummyjson/user/user.model';
import { DuckDb } from '@src/db/DuckDBRepository/DuckDb';
import { UsersService as DummyJsonUsersService } from '@services/dummyjson/users.service';

describe('Dummy JSON. API/DB Test Suite', () => {
	let dmService: DummyJsonUsersService;
	let db: DuckDBConnection;

	beforeAll(async () => {
		dmService = await DummyJsonUsersService.init();
		db = await DuckDbClient.connect();
	});

	afterAll(async () => {
		await DuckDbClient.close(db);
	});

	test('Get users and schema validation', async () => {
		const { data, status } = await dmService.getUsers();

		expect(status).toBe(200);
        expect(data).validateSchema(Schema.UserDummy);
	});

	test('Verification of core user parameters in the API and DB', async () => {
		const { data, status } = await dmService.getUsers();

		expect(status).toBe(200);
		expect(data).validateSchema(Schema.UserDummy);

		if ('users' in data) {
			const usersUpd = data.users.map((u: User) => {
				return {
					id: u.id,
					firstName: u.firstName,
					lastName: u.lastName,
					maidenName: u.maidenName,
                    gender: u.gender,
					email: u.email,
                    age: u.age,
					username: u.username,
					password: u.password,
					phone: u.phone,
					birthDate: u.birthDate,
					ip: u.ip,
					university: u.university,
				};
			});

			const dbUsers = await DuckDb.getDataFromTable(db, Table.Users);

			expect(dbUsers).toEqual(usersUpd);
		}
	});
});

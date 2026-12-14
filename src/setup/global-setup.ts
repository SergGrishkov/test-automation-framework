import 'tsconfig-paths/register';

import { DuckDbClient } from '@clients/duckDb.client';
import { User, UserResponse } from '@models/dummyjson/user/user.model';
import { UsersService as DummyJsonUsersService } from '@services/dummyjson/users.service';
import { Logger } from '@src/logger/Logger';
import fs from 'node:fs';
import path from 'node:path';

const folders = ['logs', 'tmp'];

export default async function globalSetup() {
	const logger = new Logger('GLOBAL SETUP');
	const db = await DuckDbClient.connect();

	console.log('\nGLOBAL SETUP.');
	console.log('Node version: ', process.version);
	console.log('Debug mode: ', process.env.RUN_MODE);
	console.log('Env: ', process.env.ENV);
	folders.forEach((f) => {
		try {
			if (!fs.existsSync(path.resolve(f))) {
				fs.mkdirSync(path.resolve(f));
				console.log(`Folder ${f} created.`);
			}
		} catch (err) {
			console.log(err instanceof Error ? err.message : String(err));
		}
	});

	try {
		const dmService = await DummyJsonUsersService.init();

		logger.info('Fetching users from Dummy JSON API...');
		const { data, statusText, status } = await dmService.getUsers();
		if (status !== 200) {
			logger.error(`Failed to fetch users. Status: ${status}, Status Text: ${statusText}`);
			throw new Error(`Failed to fetch users. Status: ${status}, Status Text: ${statusText}`);
		}

		const usersUpd = (data as UserResponse).users.map((u: User) => {
			return {
				id: u.id,
				firstName: u.firstName,
				lastName: u.lastName,
				email: u.email,
				username: u.username,
				password: u.password,
				phone: u.phone,
				birthDate: u.birthDate,
				ip: u.ip,
				university: u.university,
			};
		});

		logger.info('Inserting users into DuckDB...');
		await db.run(
			`
    CREATE OR REPLACE TABLE Users AS
    SELECT
      CAST(value->>'id' AS INTEGER) AS id,
      value->>'firstName' AS firstName,
      value->>'lastName' AS lastName,
      value->>'email' AS email,
      value->>'username' AS username,
      value->>'password' AS password,
      value->>'phone' AS phone,
      value->>'birthDate' AS birthDate,
      value->>'ip' AS ip,
      value->>'university' AS university
    FROM json_each(CAST(? AS JSON))
  `,
			[JSON.stringify(usersUpd)],
		);
	} catch (error) {
		logger.error(`Error inserting users into DuckDB: ${error}`);
		throw error;
	} finally {
		DuckDbClient.closeConnection(db);
		await DuckDbClient.close();
	}
	logger.info('Users inserted into DuckDB successfully.');
}

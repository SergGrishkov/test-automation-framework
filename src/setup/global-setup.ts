import 'tsconfig-paths/register';

import { Logger } from '@src/logger/Logger';
import { DuckDbClient } from '@clients/duckDb.client';
import { DuckDb } from '@src/db/DuckDBRepository/DuckDb';
import { UsersService } from '@services/dummyjson/users.service';
import { PostsService } from '@services/dummyjson/posts.service';
import { ProductService } from '@services/dummyjson/products.service';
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

	const userService = await UsersService.init();
	const postService = await PostsService.init();
	const prodictService = await ProductService.init();

	try {
		{
			logger.info('Fetching users from Dummy JSON API...');
			const { data, statusText, status } = await userService.getUsers();
			if (status !== 200) {
				logger.error(`Failed to fetch users. Status: ${status}, Status Text: ${statusText}`);
				throw new Error(`Failed to fetch users. Status: ${status}, Status Text: ${statusText}`);
			}

			if (!('users' in data)) {
				throw new Error('The API response does not contain USERS.');
			}

			logger.info('Inserting users into DuckDB...');
			await DuckDb.initTableUsers(db, data.users);
		}

		{
			logger.info('Fetching users posts from Dummy JSON API...');
			const { data, statusText, status } = await postService.getPosts();
			if (status !== 200) {
				logger.error(`Failed to fetch users posts. Status: ${status}, Status Text: ${statusText}`);
				throw new Error(`Failed to fetch users posts. Status: ${status}, Status Text: ${statusText}`);
			}

			if (!('posts' in data)) {
				throw new Error('The API response does not contain POSTS.');
			}

			logger.info('Inserting users posts into DuckDB...');
			await DuckDb.initTablePosts(db, data.posts);
		}

		{
			logger.info('Fetching users products from Dummy JSON API...');
			const { data, statusText, status } = await prodictService.getProducts();
			if (status !== 200) {
				logger.error(`Failed to fetch users products. Status: ${status}, Status Text: ${statusText}`);
				throw new Error(`Failed to fetch users products. Status: ${status}, Status Text: ${statusText}`);
			}

			if (!('products' in data)) {
				throw new Error('The API response does not contain PRODUCTS.');
			}

			logger.info('Inserting users products into DuckDB...');
			await DuckDb.initTableProducts(db, data.products);
		}
	} catch (error) {
		logger.error(`Error inserting data into DuckDB: ${error}`);
		throw error;
	} finally {
		await DuckDbClient.close(db);
	}
	logger.info('Data inserted into DuckDB successfully.');
}

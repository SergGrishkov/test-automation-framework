import { test, expect } from '@playwright/test';
import { Table } from '@enums/table.enum';
import { SQLite } from '@src/db/DuckDBRepository/SQLite';
import { User } from '@models/dummyjson/user/user.model';
import { Post } from '@models/dummyjson/user/post.model';
import { UsersService } from '@services/dummyjson/users.service';
import { PostsService } from '@services/dummyjson/posts.service';

test.describe('Dummy JSON. API/DB Test Suite', () => {
	let userService: UsersService;
	let postService: PostsService;
	let db: SQLite;

	test.beforeAll(async () => {
		db = new SQLite();
		userService = await UsersService.init();
		postService = await PostsService.init();
	});

	test.afterAll(async () => {
		db.close();
	});

	test('Initial table', async () => {
		await test.step('Users in SQLite DB', async () => {
			const { data, status } = await userService.getUsers();
			expect.soft(status, 'Check status 200').toBe(200);

			db.createTableUsers();

			if ('users' in data) {
				db.initTableUsers(data.users);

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

				const resultDb = db.getDataFromTable(Table.Users);
				expect.soft(resultDb).toEqual(usersUpd);
			}
		});

		await test.step('Posts in SQLite DB', async () => {
			const { data, status } = await postService.getPosts();
			expect.soft(status, 'Check status 200').toBe(200);

			db.createTablePosts();
			if ('posts' in data) {
				db.initTablePosts(data.posts);

				const postsUpd = data.posts.map((u: Post) => {
					return {
						id: u.id,
						title: u.title,
						body: u.body,
						views: u.views,
						userId: u.userId,
					};
				});

				const resultDb = db.getDataFromTable(Table.Posts);
				expect.soft(resultDb).toEqual(postsUpd);
			}
		});

		//TODO: Add initialization for the Products table
		await test.step('Products in SQLite DB', async () => {});
	});
});

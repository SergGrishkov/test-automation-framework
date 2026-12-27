import { test, expect } from '@playwright/test';
import { Table } from '@enums/table.enum';
import { SQLite } from '@src/db/DuckDBRepository/SQLite';
import { Product } from '@models/dummyjson/user/product.model';
import { UsersService } from '@services/dummyjson/users.service';
import { PostsService } from '@services/dummyjson/posts.service';
import { ProductService } from '@services/dummyjson/products.service';

test.describe('Dummy JSON. API/DB Test Suite', () => {
	let userService: UsersService;
	let postService: PostsService;
	let productService: ProductService;
	let db: SQLite;

	test.beforeAll(async () => {
		db = new SQLite();
		userService = await UsersService.init();
		postService = await PostsService.init();
		productService = await ProductService.init();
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

				const usersUpd = data.users.map((u) => {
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

				const postsUpd = data.posts.map((p) => {
					return {
						id: p.id,
						title: p.title,
						body: p.body,
						views: p.views,
						userId: p.userId,
					};
				});

				const resultDb = db.getDataFromTable(Table.Posts);
				expect.soft(resultDb).toEqual(postsUpd);
			}
		});

		await test.step('Products in SQLite DB', async () => {
			const { data, status } = await productService.getProducts();
			expect.soft(status, 'Check status 200').toBe(200);

			db.createTableProducts();
			if ('products' in data) {
				db.initTableProducts(data.products);

				const productsUpd = data.products.map((p: Product) => {
					return {
						id: p.id,
						title: p.title,
						description: p.description,
						category: p.category,
						price: p.price,
						discountPercentage: p.discountPercentage,
						rating: p.rating,
						stock: p.stock,
						sku: p.sku,
						weight: p.weight,
						warrantyInformation: p.warrantyInformation,
						shippingInformation: p.shippingInformation,
						availabilityStatus: p.availabilityStatus,
						returnPolicy: p.returnPolicy,
						minimumOrderQuantity: p.minimumOrderQuantity,
						thumbnail: p.thumbnail,
					};
				});

				const resultDb = db.getDataFromTable(Table.Products);
				expect.soft(resultDb).toEqual(productsUpd);
			}
		});
	});
});

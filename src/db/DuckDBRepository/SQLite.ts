import { Table } from '@enums/table.enum';
import { SQLiteClient } from '@clients/SQLite.client';
import { User } from '@models/dummyjson/user/user.model';
import { Post } from '@models/dummyjson/user/post.model';

export class SQLite {
	private db: SQLiteClient;

	constructor() {
		this.db = new SQLiteClient();
		this.db.open();
	}

	public close(): void {
		this.db.close();
	}

	public getDataFromTable<T>(tableName: Table): T[] {
		const result = this.db.all(`SELECT * FROM ${tableName}`);
		return result as T[];
	}

	public createTableUsers() {
		const sql = `
            DROP TABLE IF EXISTS Users;
            CREATE TABLE IF NOT EXISTS Users (
                id INTEGER,
                firstName TEXT,
                lastName TEXT,
                maidenName TEXT,
                age INTEGER,
                gender TEXT,
                email TEXT,
                phone TEXT,
                username TEXT,
                password TEXT,
                birthDate TEXT,
                ip TEXT,
                university TEXT
            );
        `;
		this.db.exec(sql);
	}

	public initTableUsers(users: User[]) {
		const sql = `
            INSERT INTO Users (
                id, firstName, lastName, maidenName, age, gender, email,
                phone, username, password, birthDate, ip, university
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `;

		for (const user of users) {
			this.db.run(
				sql,
				user.id,
				user.firstName,
				user.lastName,
				user.maidenName,
				user.age,
				user.gender,
				user.email,
				user.phone,
				user.username,
				user.password,
				user.birthDate,
				user.ip ?? 'Without IP',
				user.university ?? 'Without university',
			);
		}
	}

	public createTablePosts() {
		const sql = `
            DROP TABLE IF EXISTS Posts;
            CREATE TABLE IF NOT EXISTS Posts (
                id INTEGER,
                title TEXT,
                body TEXT,
                views INTEGER,
                userId INTEGER
            );
        `;
		this.db.exec(sql);
	}

	public initTablePosts(posts: Post[]) {
		const sql = `
            INSERT INTO Posts (
                id, title, body, views, userId) 
                VALUES (?, ?, ?, ?, ?)
        `;

		for (const post of posts) {
			this.db.run(sql, post.id, post.title, post.body, post.views, post.userId);
		}
	}
}

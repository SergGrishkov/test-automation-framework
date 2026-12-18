import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync, SQLInputValue, StatementResultingChanges } from 'node:sqlite';

export class SQLiteClient {
	private db: DatabaseSync | undefined;
	private readonly databasePath = process.env.SQLLITE_PATH ?? path.resolve(__dirname, '../../tmp/test-data.db');

	constructor(databasePath: string = this.databasePath) {
		const resolvedDatabasePath = databasePath || this.databasePath;
		fs.mkdirSync(path.dirname(resolvedDatabasePath), { recursive: true });
		this.db = new DatabaseSync(resolvedDatabasePath, { open: false });
	}

	public open(): void {
		this.db?.open();
	}

	public close(): void {
		this.db?.close();
	}

	public exec(sql: string): void {
		this.db?.exec(sql);
	}

	public get<T>(sql: string, ...params: SQLInputValue[]): T | undefined {
		return this.db?.prepare(sql).get(...params) as T | undefined;
	}

	public all<T>(sql: string, ...params: SQLInputValue[]): T[] {
		return this.db?.prepare(sql).all(...params) as T[];
	}

	public run(sql: string, ...params: SQLInputValue[]): StatementResultingChanges | undefined {
		return this.db?.prepare(sql).run(...params);
	}
}

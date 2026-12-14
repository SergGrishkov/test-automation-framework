import { DuckDBConnection, DuckDBInstance } from '@duckdb/node-api';
import fs from 'node:fs';
import path from 'node:path';

export class DuckDbClient {
	private static instance: Promise<DuckDBInstance> | undefined;
	private static readonly databasePath = process.env.DUCKDB_PATH ?? path.resolve(__dirname, '../../tmp/tests.duckdb');

	private static getInstance(): Promise<DuckDBInstance> {
		if (!this.instance) {
			fs.mkdirSync(path.dirname(this.databasePath), { recursive: true });
			this.instance = DuckDBInstance.create(this.databasePath);
		}
		return this.instance;
	}

	public static async connect(): Promise<DuckDBConnection> {
		const instance = await this.getInstance();
		return await instance.connect();
	}

	public static closeConnection(connection: DuckDBConnection): void {
		connection.disconnectSync();
	}

	public static async close(): Promise<void> {
		if (!this.instance) {
			return;
		}

		const instance = await this.instance;
		instance.closeSync();
		this.instance = undefined;
	}
}

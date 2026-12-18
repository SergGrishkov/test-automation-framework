import { DuckDBConnection } from '@duckdb/node-api';
import { Table } from '@enums/table.enum';
import { Post } from '@models/dummyjson/user/post.model';
import { User } from '@models/dummyjson/user/user.model';

export class DuckDb {
	public static async getDataFromTable<T>(db: DuckDBConnection, tableName: Table): Promise<T[]> {
		const result = await db.run(`SELECT * FROM ${tableName}`);
		return (await result.getRowObjectsJson()) as T[];
	}

	public static async initTableUsers(db: DuckDBConnection, data: User[]): Promise<void> {
		await db.run(
			`
    CREATE OR REPLACE TABLE Users AS
    SELECT
      CAST(value->>'id' AS INTEGER) AS id,
      value->>'firstName' AS firstName,
      value->>'lastName' AS lastName,
      value->>'maidenName' AS maidenName,
      CAST(value->>'age' AS INTEGER) AS age,
      value->>'gender' AS gender,
      value->>'email' AS email,
      value->>'phone' AS phone,
      value->>'username' AS username,
      value->>'password' AS password,
      value->>'birthDate' AS birthDate,
      value->>'ip' AS ip,
      value->>'university' AS university
    FROM json_each(CAST(? AS JSON))
  `,
			[JSON.stringify(data)],
		);
	}

	public static async initTablePosts(db: DuckDBConnection, data: Post[]): Promise<void> {
		await db.run(
			`
    CREATE OR REPLACE TABLE Posts AS
    SELECT
      CAST(value->>'id' AS INTEGER) AS id,
      value->>'title' AS title,
      value->>'body' AS body,
      CAST(value->>'views' AS INTEGER) AS views,
      CAST(value->>'userId' AS INTEGER) AS userId
    FROM json_each(CAST(? AS JSON))
  `,
			[JSON.stringify(data)],
		);
	}
}

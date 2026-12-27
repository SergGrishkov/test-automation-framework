import { DuckDBConnection } from '@duckdb/node-api';
import { Table } from '@enums/table.enum';
import { Post } from '@models/dummyjson/user/post.model';
import { Product } from '@models/dummyjson/user/product.model';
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

	public static async initTableProducts(db: DuckDBConnection, data: Product[]): Promise<void> {
		await db.run(
			`
    CREATE OR REPLACE TABLE Products AS
    SELECT
      CAST(value->>'id' AS INTEGER) AS id,
      value->>'title' AS title,
      value->>'description' AS description,
      value->>'category' AS category,
      CAST(value->>'price' AS INTEGER) AS price,
      CAST(value->>'discountPercentage' AS INTEGER) AS discountPercentage,
      CAST(value->>'rating' AS INTEGER) AS rating,
      CAST(value->>'stock' AS INTEGER) AS stock,
      value->>'sku' AS sku,
      CAST(value->>'weight' AS INTEGER) AS weight,
      value->>'warrantyInformation' AS warrantyInformation,
      value->>'shippingInformation' AS shippingInformation,
      value->>'availabilityStatus' AS availabilityStatus,
      value->>'returnPolicy' AS returnPolicy,
      CAST(value->>'minimumOrderQuantity' AS INTEGER) AS minimumOrderQuantity,
      value->>'thumbnail' AS thumbnail
    FROM json_each(CAST(? AS JSON))
  `,
			[JSON.stringify(data)],
		);
	}
}

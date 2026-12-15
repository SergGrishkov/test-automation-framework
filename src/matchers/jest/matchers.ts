import util from 'node:util';
import type { Schema } from 'joi';

export const customMatchers = {
	toBeIncludeDataFromArray(recieved: any[], etalon: any[]) {
		const diff: any[] = [];
		const set1 = new Set(recieved.map((i: any) => JSON.stringify(i)));
		const set2 = new Set(etalon.map((i: any) => JSON.stringify(i)));
		set2.forEach((obj1: any) => {
			if (!set1.has(obj1)) {
				diff.push(JSON.parse(obj1));
			}
		});

		if (diff.length === 0) {
			return {
				message: () => `Expected that arrays is equal.`,
				pass: true,
			};
		} else {
			return {
				message: () =>
					`Expected that arrays is equal. ${diff.length} of ${
						etalon.length > recieved.length ? etalon.length : recieved.length
					} items are not equal. 
                    \nExpected count: ${recieved.length}, \nRecieved count: ${etalon.length}.\nDifferent items: \n${diff
						.map((x: object) => JSON.stringify(x, null, 4))
						.join(',\n')}`,
				pass: false,
			};
		}
	},
	validateSchema(data: unknown, schema: Schema) {
		const { error } = schema.validate(data, {
			convert: false,
			abortEarly: false,
		});

		if (error) {
			console.error(
				util.inspect(
					{
						message: error.message,
						details: error.details?.map((d: any) => ({
							path: d.path?.join('.'),
							message: d.message,
							type: d.type,
							context: d.context,
						})),
					},
					{ depth: null, colors: true },
				),
			);
		}

		return {
			message: () =>
				!error ? 'The schema is valid' : 'Schema validation failed. See console output for details.',
			pass: !error,
		};
	},
};

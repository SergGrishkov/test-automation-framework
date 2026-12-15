import 'expect';
import type { Schema } from 'joi';

declare module 'expect' {
	interface Matchers<R> {
		toBeIncludeDataFromArray(arr: any[]): R;
		validateSchema(schema: Schema): R;
	}
}

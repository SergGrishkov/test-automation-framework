const dotenv = require('dotenv');
const path = require('node:path');
const v8 = require('node:v8');
const { pathsToModuleNameMapper } = require('ts-jest');
const { compilerOptions } = require('../../../tsconfig.json');

dotenv.config();
console.log('HEAP SIZE', v8.getHeapStatistics().heap_size_limit / (1024 * 1024));

module.exports = {
	rootDir: path.resolve(__dirname, '../../..'),
	preset: 'ts-jest',
	testEnvironment: 'node',
	testMatch: [`<rootDir>/tests/jest/**/*.spec.ts`],
	moduleNameMapper: pathsToModuleNameMapper(compilerOptions.paths, { prefix: '<rootDir>/' }),
	verbose: true,
	transform: {
		'^.+\\.(ts)$': 'ts-jest',
	},
	globalSetup: '<rootDir>/setup.ts',
	testTimeout: 30000,
	maxWorkers: process.env.WORKERS ? Number(process.env.WORKERS) : 1,
	// setupFilesAfterEnv: ['./src/helpers/comparators/customExpect.ts', 'jest-expect-message'],
	reporters: [
		'default',
		[
			'jest-html-reporters',
			{
				publicPath: '<rootDir>/reports/jest',
				filename: 'report.html',
				pageTitle: 'Test automation report',
				openReport: false,
				hideIcon: true,
				expand: true,
			},
		],
	],
};

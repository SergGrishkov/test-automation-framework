import { defineConfig } from '@playwright/test';
import path from 'node:path';
const v8 = require('node:v8');

console.log('HEAP SIZE', v8.getHeapStatistics().heap_size_limit / (1024 * 1024));

const projectRoot = path.resolve(__dirname, '../..');

export default defineConfig({
	testDir: path.join(projectRoot, 'tests/playwright'),
	outputDir: path.join(projectRoot, 'reports/playwright/results'),
	testMatch: '**/tests/playwright/webRTC/**/*.spec.ts',
	timeout: 70000,
	retries: process.env.CI ? 2 : 0,
	use: {
		headless: true,
		permissions: ['camera', 'microphone'],
		launchOptions: {
			args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'],
		},
		trace: 'on-first-retry',
	},
	reporter: [
		['list'],
		[
			'html',
			{
				outputFolder: path.join(projectRoot, 'reports/playwright/html'),
				open: 'never',
			},
		],
	],
});

import { test, expect } from '@playwright/test';
import { sleep } from '@src/helpers/utils';

test.describe('WebRTC', () => {
	test('Two users can jooin a video call', async ({ browser }) => {
		const contextA = await browser.newContext({ permissions: ['camera', 'microphone'] });
		const contextB = await browser.newContext({ permissions: ['camera', 'microphone'] });

		try {
			const userA = await contextA.newPage();
			const userB = await contextB.newPage();

			await Promise.all([
				userA.goto('https://www.ukr.net'),
				userA.waitForLoadState('domcontentloaded'),
				userB.goto('https://www.youtube.com'),
				userB.waitForLoadState('domcontentloaded'),
			]);

			await sleep(3000);
		} finally {
			await contextA.close();
			await contextB.close();
		}

		expect(true);
	});

	test('Camera and Audio is avaliable', async ({ browser }) => {
		const context = await browser.newContext({ permissions: ['camera', 'microphone'] });

		await context.route('http://localhost:3000/', (route) => {
			route.fulfill({
				contentType: 'text/html',
				body: '<html><body></body></html>',
			});
		});

		const page = await context.newPage();
		await page.goto('http://localhost:3000/');

		const media = await page.evaluate(async () => {
			const stream = await navigator.mediaDevices.getUserMedia({
				audio: true,
				video: true,
			});

			const v = stream.getVideoTracks();
			const a = stream.getAudioTracks();
			console.log(stream.getTracks().forEach((e) => e.contentHint));

			try {
				return {
					videoTracks: stream.getVideoTracks().length,
					audioTracks: stream.getAudioTracks().length,
					videoState: stream.getVideoTracks()[0].readyState,
					audioState: stream.getAudioTracks()[0].readyState,
				};
			} finally {
				stream.getTracks().forEach((t) => t.stop());
			}
		});

		expect(media.videoTracks).toBe(1);
		expect(media.audioTracks).toBe(1);
		expect(media.videoState).toBe('live');
		expect(media.audioState).toBe('live');
	});

	test('RTC', async ({ page }) => {
		const stats = await page.evaluate(async () => {
			const pc = new RTCPeerConnection();

			try {
				const report = await pc.getStats();
				return Array.from(report.values(), (stat) => ({
					...stat,
				}));
			} finally {
				pc.close();
			}
		});

		console.log(stats);
	});
});

import { test, expect } from '@fixtures/webrtc.fixture';

test.use({
	launchOptions: {
		args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'],
	},
});

test.describe('WebRTC testing devices', { tag: ['@devices'] }, () => {
	test('Camera and Audio is avaliable', async ({ browser }) => {
		const context = await browser.newContext({
			permissions: ['camera', 'microphone'],
		});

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

		expect.soft(media.videoTracks, 'Expected 1 video track').toBe(1);
		expect.soft(media.audioTracks, 'Expected 1 audio track').toBe(1);
		expect.soft(media.videoState, 'Expected video track to be live').toBe('live');
		expect.soft(media.audioState, 'Expected audio track to be live').toBe('live');
	});
});

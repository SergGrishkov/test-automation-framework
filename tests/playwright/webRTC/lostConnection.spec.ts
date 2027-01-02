import { CICD } from '@enums';
import { test, expect } from '@fixtures/webrtc.fixture';
import { WebRTCStats } from '@models/webrtc/webrtc.models';
import { isVideoPlaying, sleep } from '@src/helpers/utils';

test.describe('WebRTC', { tag: ['@lost-packets', '@run-only-github'] }, () => {
	test('Two users can join a video call', async ({ webrtc, webrtcPage }) => {
		test.setTimeout(90_000);

		await test.step('Navigate to the WebRTC sample page and check initial state', async () => {
			await webrtcPage.navigate();
			expect.soft(webrtcPage.urlInfo, 'URL info contains webrtc').toContain('webrtc');
			await expect.soft(webrtcPage.header, 'Header is visible').toBeVisible();
			await expect
				.soft(webrtcPage.header, 'Header shows the expected text')
				.toHaveText('WebRTC samples Peer connection');
			await expect.soft(webrtcPage.button.start, 'Start button is enabled').toBeEnabled();
			await expect.soft(webrtcPage.button.call, 'Call button is disabled').toBeDisabled();
			await expect.soft(webrtcPage.button.hangUp, 'Hang Up button is disabled').toBeDisabled();
			expect.soft(await isVideoPlaying(webrtcPage.video.local), 'Local video is not visible').toBe(false);
			expect.soft(await isVideoPlaying(webrtcPage.video.remote), 'Remote video is not visible').toBe(false);
		});

		await test.step('Start the WebRTC connection and verify local video', async () => {
			await webrtcPage.button.start.click();
			await expect
				.poll(() => isVideoPlaying(webrtcPage.video.local), {
					timeout: 15_000,
					message: 'Waiting for local video to start',
				})
				.toBe(true);
			expect.soft(await isVideoPlaying(webrtcPage.video.remote), 'Remote video is not visible').toBe(false);
			await expect.soft(webrtcPage.button.start, 'Start button is disabled').toBeDisabled();
			await expect.soft(webrtcPage.button.call, 'Call button is enabled').toBeEnabled();
			await expect.soft(webrtcPage.button.hangUp, 'Hang Up button is disabled').toBeDisabled();
		});

		await test.step('Initiate the call and verify remote video', async () => {
			await webrtcPage.button.call.click();
			await expect
				.poll(() => isVideoPlaying(webrtcPage.video.local), {
					timeout: 15_000,
					message: 'Waiting for local video to start',
				})
				.toBe(true);
			await expect
				.poll(() => isVideoPlaying(webrtcPage.video.remote), {
					timeout: 15_000,
					message: 'Waiting for remote video to start',
				})
				.toBe(true);
			await expect.soft(webrtcPage.button.start, 'Start button is disabled').toBeDisabled();
			await expect.soft(webrtcPage.button.call, 'Call button is disabled').toBeDisabled();
			await expect.soft(webrtcPage.button.hangUp, 'Hang Up button is enabled').toBeEnabled();

			const [local, remote] = await Promise.all([webrtc.getOutboundVideoStats(), webrtc.getInboundVideoStats()]);
			expect.soft(local?.streamId, 'Local stream ID is not equal to remote stream ID').not.toBe(remote?.streamId);

			const localSamples: Array<{ time: string; stats: WebRTCStats }> = [];
			const remoteSamples: Array<{ time: string; stats: WebRTCStats }> = [];
			const endTime = Date.now() + 30_000;

			try {
				while (Date.now() < endTime) {
					const [local, remote] = await Promise.all([
						webrtc.getOutboundVideoStats(),
						webrtc.getInboundVideoStats(),
					]);
					if (!local || !remote) throw new Error('Local or remote video stats are unavailable');

					const time = new Date().toISOString();
					localSamples.push({ time, stats: local });
					remoteSamples.push({ time, stats: remote });
					await sleep(Math.min(1000, Math.max(0, endTime - Date.now())));
				}
			} finally {
				await test.info().attach('local-video-stats.json', {
					body: Buffer.from(JSON.stringify(localSamples, null, 2)),
					contentType: 'application/json',
				});
				await test.info().attach('remote-video-stats.json', {
					body: Buffer.from(JSON.stringify(remoteSamples, null, 2)),
					contentType: 'application/json',
				});
			}

			expect.soft(localSamples.length).toBeGreaterThan(0);
			expect.soft(remoteSamples.length).toBeGreaterThan(0);

			if (process.env.CICD === CICD.TRUE) {
				expect
					.soft(
						remoteSamples.some((sample) => sample.stats.packetsLost > 0),
						'Packets lost is absent in remote video stats',
					)
					.toBe(true);
			}
		});

		await test.step('Hang up the call and verify buttons', async () => {
			await webrtcPage.button.hangUp.click();
			expect.soft(await isVideoPlaying(webrtcPage.video.local), 'Local video is visible').toBe(true);
			await expect
				.poll(() => webrtc.getInboundVideoStats(), {
					timeout: 5_000,
					message: 'Waiting for peer connection to close',
				})
				.toBeNull();
			await expect.soft(webrtcPage.button.start, 'Start button is disabled').toBeDisabled();
			await expect.soft(webrtcPage.button.call, 'Call button is enabled').toBeEnabled();
			await expect.soft(webrtcPage.button.hangUp, 'Hang Up button is disabled').toBeDisabled();
		});
	});
});

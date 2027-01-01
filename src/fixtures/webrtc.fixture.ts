import { test as base } from '@playwright/test';
import { WebRTCMonitor } from '../utils/webrtc/webrtc.monitor';
import { WebRTCpage } from '@src/UI/pages/webRTCpage/WebRTCpage';

interface WebRTCFixtures {
	webrtc: WebRTCMonitor;
	webrtcPage: WebRTCpage;
}

export const test = base.extend<WebRTCFixtures>({
	webrtc: [
		async ({ page }, use) => {
			const monitor = new WebRTCMonitor(page);
			await monitor.init();
			await use(monitor);
		},
		{ auto: true },
	],
	webrtcPage: [
		async ({ page }, use) => {
			const webrtcPage = new WebRTCpage(page);
			await use(webrtcPage);
		},
		{ auto: true },
	],
});

export { expect } from '@playwright/test';

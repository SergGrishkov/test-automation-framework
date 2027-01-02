import { Locator } from '@playwright/test';

export function sleep(ms: number) {
	return new Promise((resolve) => setTimeout(resolve, ms));
}

export const isVideoPlaying = async (video: Locator): Promise<boolean> => {
	const state = await video.evaluate((element: HTMLVideoElement) => {
		return {
			readyState: element.readyState,
			videoWidth: element.videoWidth,
			videoHeight: element.videoHeight,
			paused: element.paused,
			currentTime: element.currentTime,
		};
	});

	return (
		state.readyState >= 2 && state.videoWidth > 0 && state.videoHeight > 0 && !state.paused && state.currentTime > 0
	);
};

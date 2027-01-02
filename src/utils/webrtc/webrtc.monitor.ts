import { WebRTCStats } from '@models/webrtc/webrtc.models';
import { Page } from '@playwright/test';

interface WebRTCWindow extends Window {
	__peerConnections?: RTCPeerConnection[];
}

export class WebRTCMonitor {
	constructor(private readonly page: Page) {}

	public async init(): Promise<void> {
		await this.page.addInitScript(() => {
			const win = window as WebRTCWindow;

			if (win.__peerConnections) {
				return;
			}

			win.__peerConnections = [];

			window.RTCPeerConnection = new Proxy(window.RTCPeerConnection, {
				construct(target, argArray, newTarget) {
					const pc = Reflect.construct(target, argArray, newTarget);
					win.__peerConnections!.push(pc);
					return pc;
				},
			});
		});
	}

	public async getConnectionCount(): Promise<number> {
		return this.page.evaluate(() => {
			const win = window as WebRTCWindow;

			return win.__peerConnections?.length ?? 0;
		});
	}

	public async getInboundVideoStats(): Promise<WebRTCStats | null> {
		return this.page.evaluate(async () => {
			const win = window as WebRTCWindow;
			const connections = win.__peerConnections ?? [];

			for (const [peerIndex, pc] of connections.entries()) {
				if (pc.connectionState != 'connected') {
					continue;
				}

				const report = await pc.getStats();
				const stats = Array.from(report.values());
				const inbound = stats.find(
					(stat) => stat.type === 'inbound-rtp' && stat.kind === 'video' && stat.bytesReceived > 0,
				);

				if (!inbound) {
					continue;
				}

				const transport = report.get(inbound.transportId);

				const candidatePair = transport?.selectedCandidatePairId
					? report.get(transport.selectedCandidatePairId)
					: undefined;

				return {
					peerIndex,
					streamId: inbound.id,
					connectionState: pc.connectionState,
					timestamp: inbound.timestamp,

					bytesReceived: inbound.bytesReceived,
					packetsReceived: inbound.packetsReceived,
					packetsLost: inbound.packetsLost,

					framesDecoded: inbound.framesDecoded,
					freezeCount: inbound.freezeCount,

					jitterMs: inbound.jitter * 1000,

					rttMs:
						candidatePair?.currentRoundTripTime !== undefined
							? candidatePair.currentRoundTripTime * 1000
							: undefined,

					fps: inbound.framesPerSecond,
					width: inbound.frameWidth,
					height: inbound.frameHeight,
				};
			}

			return null;
		});
	}

	public async getOutboundVideoStats(): Promise<WebRTCStats | null> {
		return this.page.evaluate(async () => {
			const win = window as WebRTCWindow;
			const connections = win.__peerConnections ?? [];

			for (const [peerIndex, pc] of connections.entries()) {
				if (pc.connectionState != 'connected') {
					continue;
				}

				const report = await pc.getStats();
				const stats = Array.from(report.values());
				const outbound = stats.find(
					(stat) => stat.type === 'outbound-rtp' && stat.kind === 'video' && stat.bytesSent > 0,
				);

				if (!outbound) {
					continue;
				}

				const transport = report.get(outbound.transportId);

				const candidatePair = transport?.selectedCandidatePairId
					? report.get(transport.selectedCandidatePairId)
					: undefined;

				return {
					peerIndex,
					streamId: outbound.id,
					connectionState: pc.connectionState,
					timestamp: outbound.timestamp,

					bytesReceived: outbound.bytesReceived,
					packetsReceived: outbound.packetsReceived,
					packetsLost: outbound.packetsLost,

					framesDecoded: outbound.framesDecoded,
					freezeCount: outbound.freezeCount,

					jitterMs: outbound.jitter * 1000,

					rttMs:
						candidatePair?.currentRoundTripTime !== undefined
							? candidatePair.currentRoundTripTime * 1000
							: undefined,

					fps: outbound.framesPerSecond,
					width: outbound.frameWidth,
					height: outbound.frameHeight,
				};
			}

			return null;
		});
	}
}

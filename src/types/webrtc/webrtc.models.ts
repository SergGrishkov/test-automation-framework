export interface WebRTCStats {
	peerIndex: number;
	streamId: string;
	connectionState: RTCPeerConnectionState;
	timestamp: number;

	bytesReceived: number;
	packetsReceived: number;
	packetsLost: number;

	framesDecoded: number;
	freezeCount?: number;

	rttMs?: number;
	jitterMs: number;

	fps?: number;
	width?: number;
	height?: number;
}

export interface WebRTCMetrics {
	durationSeconds: number;
	connectionState: RTCPeerConnectionState;

	bitrateKbps: number;
	packetLossPercent: number | null;

	bytesReceived: number;
	packetsReceived: number;
	packetsLost: number;

	framesDecoded: number;
	freezeCount?: number;

	rttMs?: number;
	jitterMs: number;

	fps?: number;
	width?: number;
	height?: number;
}

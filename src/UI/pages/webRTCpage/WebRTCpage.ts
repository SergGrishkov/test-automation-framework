import { Locator, Page } from '@playwright/test';
import { BasePage } from '@src/UI/base/BasePage';

export class WebRTCpage extends BasePage {
	private readonly _header: Locator;
	private readonly _startBtn: Locator;
	private readonly _callBtn: Locator;
	private readonly _hangUpBtn: Locator;
	private readonly _localVideo: Locator;
	private readonly _remoteVideo: Locator;

	constructor(page: Page) {
		super(page, 'WebRTCpage');
		this._url = 'https://webrtc.github.io/samples/src/content/peerconnection/pc1/';
		this._header = this._page.locator('div h1');
		this._startBtn = this._page.locator('button#startButton');
		this._callBtn = this._page.locator('button#callButton');
		this._hangUpBtn = this._page.locator('button#hangupButton');
		this._localVideo = this._page.locator('video#localVideo');
		this._remoteVideo = this._page.locator('video#remoteVideo');
	}

	get header(): Locator {
		return this._header;
	}

	get video() {
		return {
			local: this._localVideo,
			remote: this._remoteVideo,
		};
	}

	get button() {
		return {
			start: this._startBtn,
			call: this._callBtn,
			hangUp: this._hangUpBtn,
		};
	}
}

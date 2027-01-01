import { Page } from '@playwright/test';
import { Base } from './Base';

export class BasePage extends Base {
	protected _url: string;
	constructor(page: Page, pageName: string) {
		super(page, pageName);
		this._url = '';
	}

	get urlInfo(): string {
		return this._url;
	}

	async navigate(url?: string): Promise<Page> {
		await this._page.goto(url ? url : this._url, { waitUntil: 'domcontentloaded' });
		return this._page;
	}

	async restartPage(): Promise<void> {
		await this._page.reload({ waitUntil: 'domcontentloaded' });
	}
}

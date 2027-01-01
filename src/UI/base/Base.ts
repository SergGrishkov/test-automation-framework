import { Page } from '@playwright/test';

export abstract class Base {
	protected _page: Page;
	protected _name: string;

	constructor(page: Page, name: string) {
		this._page = page;
		this._name = name;
	}

	get page(): Page {
		return this._page;
	}
}

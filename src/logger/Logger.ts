import { getLogger, Logger as log4js } from 'log4js';

export class Logger {
	private logger: log4js;

	constructor(category: string) {
		this.logger = getLogger(category);
		this.logger.level = process.env.LOG_LEVEL ?? 'info';
	}

    public trace(message: string, ...args: any[]): void {
        this.logger.trace(message, ...args);
    }

    public info(message: string, ...args: any[]): void {
        this.logger.info(message, ...args);
    }

    public warn(message: string, ...args: any[]): void {
        this.logger.warn(message, ...args);
    }

    public error(message: string, ...args: any[]): void {
        this.logger.error(message, ...args);
    }
}

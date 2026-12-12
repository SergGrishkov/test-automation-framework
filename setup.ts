import fs from 'fs';
import path from 'path';
const folders = ['logs', 'tmp'];
import { Logger } from './src/core/logger/Logger';

export default () => {
    const logger = new Logger('Global Setup');
    logger.info('\nGLOBAL SETUP.');
    logger.info('Node version: ', process.version);
    logger.info('Debug mode: ', process.env.RUN_MODE);
    logger.info('Env: ', process.env.ENV);
    folders.forEach((f) => {
        try {
            if (!fs.existsSync(path.resolve(f))) {
                fs.mkdirSync(path.resolve(f));
                logger.info(`Folder ${f} created.`);
            }
        } catch (err) {
            logger.error(err instanceof Error ? err.message : String(err));
        }
    });
};

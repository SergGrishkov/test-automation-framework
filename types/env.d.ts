export {};

declare global {
    namespace NodeJS {
        interface ProcessEnv {
            ENV: 'QA' | 'DEV' | 'STAGE' | 'PROD';
            BASE_URL: string;
            WORKERS: string;
            RUN_MORE: 'debug';
            UI_LOGIN: string;
            UI_PASS: string;
            EMAIL: string;
            TOKEN: string;
            TEST_IDS_TO_RUN: string;
            LOG_LEVEL: 'trace' | 'debug' | 'info' | 'warn' | 'error' | 'fatal';
        }
    }
}
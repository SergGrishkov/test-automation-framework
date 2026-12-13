import fs from 'fs';
import path from 'path';
const folders = ['logs', 'tmp'];

export default () => {
	console.log('\nGLOBAL SETUP.');
	console.log('Node version: ', process.version);
	console.log('Debug mode: ', process.env.RUN_MODE);
	console.log('Env: ', process.env.ENV);
	folders.forEach((f) => {
		try {
			if (!fs.existsSync(path.resolve(f))) {
				fs.mkdirSync(path.resolve(f));
				console.log(`Folder ${f} created.`);
			}
		} catch (err) {
			console.log(err instanceof Error ? err.message : String(err));
		}
	});
};

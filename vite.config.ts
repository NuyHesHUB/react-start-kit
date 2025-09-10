import { dirname, resolve } from 'path';
import { fileURLToPath } from 'url';
import react from '@vitejs/plugin-react-swc';
import dotenv from 'dotenv';
import { defineConfig, loadEnv } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default defineConfig(( { mode } ) => {
	const envPath = resolve(new URL(import.meta.url).pathname, `.env.${mode}`);
	dotenv.config({ path: envPath });
	const env = loadEnv(mode, process.cwd(), 'VITE_');
	return {
    	plugins: [react()],
		server: {
			port: 8080,
			proxy: {
				'/api': {
					target: env.VITE_APP_SERVER,
					changeOrigin: true,
				}
			}
		},
		resolve: {
			alias: [
				{ find: '@', replacement: resolve(__dirname, './src') }
			]
		}
	};
});

import { defineConfig } from 'vite';
import { devSSR } from './dev-ssr.ts';

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  appType: 'custom',
  plugins: [devSSR()],
  build: isSsrBuild
    ? {
        outDir: 'dist-ssr',
        copyPublicDir: false,
        ssrEmitAssets: true,
      }
    : {
        outDir: 'dist',
        manifest: true,
        rolldownOptions: {
          input: 'src/client.ts',
        },
      },
}));

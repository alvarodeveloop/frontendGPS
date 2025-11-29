import tsconfigPaths from 'vite-tsconfig-paths';
import fonts from 'vite-plugin-webfont-dl';
import { defineConfig, loadEnv } from 'vite';
import svg from 'vite-plugin-svgr';
import { createHtmlPlugin as html } from 'vite-plugin-html';
import { checker } from 'vite-plugin-checker';
import { normalizePath } from 'vite';
import react from '@vitejs/plugin-react-swc';



export default ({ mode }: { mode: string }) => {
    process.env = {...process.env, ...loadEnv(mode, process.cwd())};
    
    // import.meta.env.VITE_NAME available here with: process.env.VITE_NAME
    // import.meta.env.VITE_PORT available here with: process.env.VITE_PORT

    const fontFamily = process.env.VITE_FONT_FAMILY;
    const fontWeight = process.env.VITE_FONT_WEIGHT;

    return defineConfig({
      base: normalizePath(`/`),
      server: {
        port: Number(process.env.VITE_PORT ?? 3001), 
        open: true,
        cors: true,
      },
      preview: {
        open: true,
        https: {},
        cors: true,
      },
      build: {
        sourcemap: process.env.VITE_SOURCEMAP === 'true',
        emptyOutDir: true,
        minify: true,
        target: process.env.VITE_TARGET,
        rollupOptions: {
          output: {
            manualChunks: {
              react: ['react', 'react-dom'],
            },
          },
        },
      },
      plugins: [
        checker({
          typescript: true,
          enableBuild: false,
          terminal: false,
        }),
        react(),
        svg(),
        tsconfigPaths(),
        fonts(
          [
            `https://fonts.googleapis.com/css2?family=${fontFamily}:wght@${fontWeight}&display=swap`,
          ],
          {
            injectAsStyleTag: true,
            minifyCss: true,
            async: true,
            cache: true,
          },
        ),
        html({
          inject: {
            data: process.env,
          },
          minify: true,
        }),
      ],
    });
}


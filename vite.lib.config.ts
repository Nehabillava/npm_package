import { defineConfig } from 'vite';

// Library build for the npm package. Kept separate from Storybook's Vite config on purpose.
export default defineConfig({
    build: {
        lib: {
            entry: 'src/index.ts',
            formats: ['es'],
            fileName: 'index',
        },
        sourcemap: true,
        emptyOutDir: true,
    },
});
// Copies the generated token CSS into dist/ so it is published with the package.
import { copyFileSync, mkdirSync } from 'node:fs';

mkdirSync('dist', { recursive: true });
copyFileSync('tokens/tokens.css', 'dist/tokens.css');
copyFileSync('tokens/text.css', 'dist/text.css');
console.log('copied tokens.css and text.css to dist/');
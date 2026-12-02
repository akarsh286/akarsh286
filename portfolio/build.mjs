import { mkdir, rm, cp, readFile, writeFile } from 'node:fs/promises';
import { build } from 'esbuild';
await rm('dist', { recursive: true, force: true });
await mkdir('dist/assets', { recursive: true });
await cp('public', 'dist', { recursive: true });
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
if (host) {
  const origin = new URL('https://' + host).origin;
  const html = await readFile('dist/index.html', 'utf8');
  await writeFile('dist/index.html', html.replace(
    '<meta property="og:image" content="./assets/portfolio-preview.png">',
    '<meta property="og:url" content="' + origin + '/">\n  ' +
    '<meta property="og:image" content="' + origin + '/assets/portfolio-preview.png">'
  ));
}
await build({
  entryPoints: ['src/main.jsx'],
  outfile: 'dist/assets/app.js',
  bundle: true,
  minify: true,
  target: ['es2020'],
  define: { 'process.env.NODE_ENV': '"production"' },
  legalComments: 'eof'
});

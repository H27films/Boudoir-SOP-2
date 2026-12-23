import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildPublication } from './scripts/build.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Ensure src/index.html is always freshly assembled from components + chapters on boot
try {
  const { outPath, chapterFiles } = buildPublication();
  console.log(`Built ${outPath} from ${chapterFiles.length} chapter files.`);
} catch (err) {
  console.error('Failed to assemble publication on startup:', err);
}

const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const app = express();

// Static assets and publication directories so relative paths resolve cleanly
// from both "/" and "/src/index.html" as well as "/previews/*.html".
app.use('/assets/images', express.static(path.join(__dirname, 'src', 'assets', 'images')));
app.use('/assets', express.static(path.join(__dirname, 'assets')));
app.use('/css', express.static(path.join(__dirname, 'src', 'css')));
app.use('/js', express.static(path.join(__dirname, 'src', 'js')));
app.use('/src', express.static(path.join(__dirname, 'src')));
app.use('/previews', express.static(path.join(__dirname, 'previews')));
app.use('/output', express.static(path.join(__dirname, 'output')));

app.get('/', (_req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.sendFile(path.join(__dirname, 'src', 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`BOUDOIR S.O.P. 2026 running at http://${HOST}:${PORT}`);
});

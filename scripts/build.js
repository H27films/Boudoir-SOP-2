/**
 * Build src/index.html from the chapter files.
 *
 * Run from the repo root:   npm run build   (or node scripts/build.js)
 *
 * Order of assembly:
 *   src/components/head.html        (page head, styles, reader shell top)
 *   src/chapters/*.html             (in the explicit publication order below)
 *   src/components/foot.html        (flipbook, overview, closing tags)
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, 'src');

export function buildPublication() {
  const head = fs.readFileSync(path.join(SRC, 'components', 'head.html'), 'utf-8');
  const foot = fs.readFileSync(path.join(SRC, 'components', 'foot.html'), 'utf-8');

  const chaptersDir = path.join(SRC, 'chapters');
  const chapterFiles = [
    '00-front-matter.html', 'contents.html', '00-about.html', 'section-1.html',
    '01-employee-rules.html', '02-front-desk.html', '03-inventory-management.html',
    '04-pos-cash-handling.html', 'section-2.html', '05-therapist-standards.html',
    '06-menu-services.html', '06z-index.html', '07-back-cover.html'
  ];

  const parts = [head];
  for (const name of chapterFiles) {
    const content = fs.readFileSync(path.join(chaptersDir, name), 'utf-8').trim();
    parts.push(`\n<!-- ===== ${name} ===== -->\n`);
    parts.push(`${content}\n`);
  }
  parts.push(foot);

  const outPath = path.join(SRC, 'index.html');
  const rawOutput = parts.join('');
  const pageCount = (rawOutput.match(/<section\b[^>]*class="[^"]*\bpage\b/g) || []).length;
  const totalLeaves = Math.ceil(pageCount / 2);
  const output = rawOutput
    .replace(/(<span\b[^>]*data-page-count[^>]*>)[^<]*(<\/span>)/i, `$1${pageCount} ${pageCount === 1 ? 'Page' : 'Pages'}$2`)
    .replace(/(<div\b[^>]*id="flipbook-status"[^>]*>Cover <span>01 of )\d+(<\/span><\/div>)/i, `$1${pageCount}$2`)
    .replace(/(<input\b[^>]*id="flipbook-range"[^>]*\bmax=")\d+(")/i, `$1${totalLeaves}$2`);
  fs.writeFileSync(outPath, output, 'utf-8');

  return { outPath: path.relative(ROOT, outPath), chapterFiles, pageCount, bytes: Buffer.byteLength(output, 'utf-8') };
}

const isDirectRun = process.argv[1] && path.resolve(process.argv[1]) === __filename;
if (isDirectRun) {
  const { outPath, chapterFiles } = buildPublication();
  console.log(`Built ${outPath} from ${chapterFiles.length} chapter files:`);
  for (const name of chapterFiles) {
    console.log(`  - ${name}`);
  }
}

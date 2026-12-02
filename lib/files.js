/**
 * Publishes the materials in content/files/ (PDFs and other documents) unchanged at /files/.
 * Only the file types listed in src/_data/site.js are published; the build log names any other file.
 */
import fs from 'node:fs';
import path from 'node:path';

export function writeFiles(outputDir) {
  const out = path.join(outputDir, 'files');
  const jobs = globalThis.osiFileJobs || [];
  if (!jobs.length) return;
  fs.mkdirSync(out, { recursive: true });
  for (const job of jobs) {
    const target = path.join(out, job.name);
    if (fs.existsSync(target) && fs.statSync(target).mtimeMs >= fs.statSync(job.src).mtimeMs) continue;
    fs.copyFileSync(job.src, target);
  }
}

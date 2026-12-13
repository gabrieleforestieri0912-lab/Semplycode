// Rigenera CHANGELOG.md da src/lib/docs/changelog.ts: npm run changelog
import { pathToFileURL } from 'node:url';
import { writeFileSync } from 'node:fs';
const root = process.argv[2] ?? process.cwd();
const m = await import(pathToFileURL(`${root}/src/lib/docs/changelog.ts`).href);
const { RELEASES, CHANGE_KIND_ORDER, CHANGE_KIND_LABEL } = m;
let out = `# Changelog

Tutte le modifiche rilevanti di Semplycode. Il formato segue [Keep a Changelog](https://keepachangelog.com/it/1.1.0/) e il progetto usa il [versionamento semantico](https://semver.org/lang/it/).

Le versioni fino alla 0.9.0 sono state ricostruite a posteriori dalla cronologia git, raggruppando i commit per data e tema. La stessa cronologia, in italiano e inglese, è visibile su [/changelog](https://semplycode.vercel.app/changelog); la fonte è \`src/lib/docs/changelog.ts\`.
`;
for (const r of RELEASES) {
  const head = r.version === 'unreleased' ? '[Non rilasciato]' : `[${r.version}] - ${r.date}`;
  out += `\n## ${head}\n\n${r.title.it}\n`;
  for (const k of CHANGE_KIND_ORDER) {
    const items = r.changes[k];
    if (!items?.length) continue;
    out += `\n### ${CHANGE_KIND_LABEL[k].it}\n\n`;
    for (const i of items) out += `- ${i.it}\n`;
  }
}
writeFileSync(`${root}/CHANGELOG.md`, out);
console.log('written', out.length);

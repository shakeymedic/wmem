// Bundled by tools/build-questions-index.sh. Reads the RCEM Revision question and
// station banks from a local clone of shakeymedic/frcem-osce-prep and writes a
// small index: for each item its id, bank, label, the NICE codes it cites and the
// guideline-watch topics it matches. No question text leaves this script.
import { QUESTIONS } from '@frcem/question-bank';
import { MRCEM_QUESTIONS } from '@frcem/mrcem-questions';
import { PRIMARY_QUESTIONS } from '@frcem/primary-questions';
import { STATIONS } from '@frcem/station-bank';
import { MRCEM_STATIONS } from '@frcem/mrcem-stations';
import topicsFile from '../topics.json';

const CODE = /\b(NG|CG|QS|TA|IPG|HTG|DG|MTG|PH)\s?(\d{1,4})\b/g;
const topics = (topicsFile as any).topics.map((t: any) => ({ id: t.id, re: new RegExp(t.pattern, 'i') }));

function codesIn(text: string): string[] {
  const out = new Set<string>();
  for (const m of text.matchAll(CODE)) out.add(m[1] + m[2]);
  return [...out].sort();
}
function topicsIn(text: string): string[] {
  return topics.filter((t: any) => t.re.test(text)).map((t: any) => t.id);
}

const mrcemStationIds = new Set(MRCEM_STATIONS.map((s: any) => s.id));
const items: any[] = [];
const banks: [string, any[]][] = [
  ['FRCEM SBA', QUESTIONS], ['MRCEM SBA', MRCEM_QUESTIONS], ['Primary SBA', PRIMARY_QUESTIONS],
];
for (const [bank, list] of banks) {
  for (const q of list) {
    const focus = [q.topic, q.subtopic, q.stem, q.explanation].join(' \n ');
    items.push({ id: q.id, bank, label: [q.topic, q.subtopic].filter(Boolean).join(': '),
      codes: codesIn(JSON.stringify(q)), topics: topicsIn(focus) });
  }
}
for (const s of STATIONS as any[]) {
  const focus = [s.title, s.category, s.clinicalReference].filter(Boolean).join(' \n ');
  items.push({ id: s.id, bank: mrcemStationIds.has(s.id) ? 'MRCEM OSCE' : 'FRCEM OSCE', label: s.title ?? '',
    codes: codesIn(JSON.stringify(s)), topics: topicsIn(focus) });
}
console.log(JSON.stringify({ built: new Date().toISOString().slice(0, 10), count: items.length, items }));

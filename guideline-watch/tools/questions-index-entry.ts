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

// A code named only as the old guideline ("NG253, which replaced NG51", "HTG552 (formerly
// DG40)", "CG176 was replaced by NG232") is not a citation: the item already follows the
// newer guideline. Such codes go in `old` instead, so the watch doesn't list the item as
// citing replaced guidance. The rules look at the direction of the sentence, so the newer
// code in "NG253, which replaced NG51" still counts as cited.
const OLD_BEFORE = /(\breplac(?:ed|es|ing)|\bsupersed(?:ed|es|ing)|\bformerly|\bthe former|\bcarried over from|\bpreviously|\bpredecessor|\boutdated(?: guideline)?)\b[^.;:()\]]{0,30}?[(\s]*(?:NICE\s+)?$/i;
const NEW_BEFORE = /\b(?:replaced|superseded)\s+by\b[^.;:()]{0,30}$/i;
const OLD_AFTER = /^[^.;]{0,80}?(?:\b(?:was|were|has been|have been|is now|now|it was)\s+(?:replaced|superseded|withdrawn)|\b(?:replaced|superseded)\s+by\b|,?\s+now\s+(?:NICE\s+)?(?:NG|CG|QS|TA|HTG|PH)\s?\d)/i;

function codesIn(text: string): { codes: string[]; old: string[] } {
  const cited = new Set<string>();
  const historical = new Set<string>();
  for (const m of text.matchAll(CODE)) {
    const code = m[1] + m[2];
    const start = m.index ?? 0;
    const before = text.slice(Math.max(0, start - 60), start);
    const after = text.slice(start + m[0].length, start + m[0].length + 90);
    const isOld = (OLD_BEFORE.test(before) && !NEW_BEFORE.test(before)) || OLD_AFTER.test(after);
    (isOld ? historical : cited).add(code);
  }
  // a code cited plainly anywhere in the item counts as cited
  for (const c of cited) historical.delete(c);
  return { codes: [...cited].sort(), old: [...historical].sort() };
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
      ...codesIn(JSON.stringify(q)), topics: topicsIn(focus) });
  }
}
for (const s of STATIONS as any[]) {
  const focus = [s.title, s.category, s.clinicalReference].filter(Boolean).join(' \n ');
  items.push({ id: s.id, bank: mrcemStationIds.has(s.id) ? 'MRCEM OSCE' : 'FRCEM OSCE', label: s.title ?? '',
    ...codesIn(JSON.stringify(s)), topics: topicsIn(focus) });
}
console.log(JSON.stringify({ built: new Date().toISOString().slice(0, 10), count: items.length, items }));

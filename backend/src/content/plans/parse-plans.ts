type Text = { uz: string; ru: string; en: string };
type Row = { text: Text };
export type Plan = {
  weeks: { title: Text; goal: Text; days: Row[] }[];
  projectTitle: Text;
  project: Row[];
  checkpoints: Row[];
};

/** "Shart | Условие | Condition". Bitta bo'lsa (masalan, faqat kod), uch tilda ham o'sha. */
function texts(line: string): Text {
  const parts = line.split(' | ').map((part) => part.replaceAll('~', '`'));
  if (parts.length !== 1 && parts.length !== 3)
    throw new Error(`Rejada uch til bo'lishi kerak: ${line}`);
  const [uz, ru = uz, en = uz] = parts;
  return { uz, ru, en };
}

const rows = (lines: string[]): Row[] =>
  lines.map((line) => ({ text: texts(line) }));

/**
 * Rejalar oddiy matn bo'lib yoziladi, har qator uch tilda:
 *
 *   @ docker                      fan (subjects.items dagi `art`)
 *   # Hafta nomi :: Maqsad        yangi hafta
 *   Kun mavzusi                   har qator bitta kun, ~kod~ shunday yoziladi
 *   ! Izoh                        yakuniy loyiha nomi
 *   - Talab                       yakuniy loyiha talabi
 *   ? Checkpoint
 */
export function parsePlans(source: string): Record<string, Plan> {
  const blocks = source.trim().split(/^@ /m).slice(1);
  return Object.fromEntries(
    blocks.map((block) => {
      const [art, ...lines] = block.trim().split('\n');
      const starting = (sign: string) =>
        lines
          .filter((line) => line.startsWith(`${sign} `))
          .map((line) => line.slice(2));
      const weeks: { head: string; days: string[] }[] = [];
      for (const line of lines) {
        if (line.startsWith('# '))
          weeks.push({ head: line.slice(2), days: [] });
        else if (!/^[!?-] /.test(line)) weeks.at(-1)!.days.push(line);
      }
      const plan: Plan = {
        weeks: weeks.map(({ head, days }) => {
          const [title, goal] = head.split(' :: ');
          return { title: texts(title), goal: texts(goal), days: rows(days) };
        }),
        projectTitle: texts(starting('!')[0]),
        project: rows(starting('-')),
        checkpoints: rows(starting('?')),
      };
      return [art, plan];
    }),
  );
}

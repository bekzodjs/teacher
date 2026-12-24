type Text = { uz: string; ru: string; en: string };
export type Plan = {
  weeks: { title: Text; goal: Text; days: Text }[];
  /** Har qatorda bitta talab. */
  project: Text;
  /** Har qatorda bittadan. */
  checkpoints: Text;
};

const LANGS = ['uz', 'ru', 'en'] as const;

/** "Shart | Условие | Condition". Bitta bo'lsa (masalan, faqat kod), uch tilda ham o'sha. */
function texts(line: string): Text {
  const parts = line.split(' | ').map((part) => part.replaceAll('~', '`'));
  if (parts.length !== 1 && parts.length !== 3)
    throw new Error(`Rejada uch til bo'lishi kerak: ${line}`);
  const [uz, ru = uz, en = uz] = parts;
  return { uz, ru, en };
}

const joined = (lines: string[]): Text => {
  const all = lines.map(texts);
  return Object.fromEntries(
    LANGS.map((lang) => [lang, all.map((text) => text[lang]).join('\n')]),
  ) as Text;
};

/**
 * Rejalar oddiy matn bo'lib yoziladi, har qator uch tilda:
 *
 *   @ docker                      fan (subjects.items dagi `art`)
 *   # Hafta nomi :: Maqsad        yangi hafta
 *   Kun mavzusi                   har qator bitta kun, ~kod~ shunday yoziladi
 *   ! Izoh                        yakuniy loyiha nomi, birinchi band bo'ladi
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
          return { title: texts(title), goal: texts(goal), days: joined(days) };
        }),
        project: joined([...starting('!'), ...starting('-')]),
        checkpoints: joined(starting('?')),
      };
      return [art, plan];
    }),
  );
}

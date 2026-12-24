function texts(line) {
    const parts = line.split(' | ').map((part) => part.replaceAll('~', '`'));
    if (parts.length !== 1 && parts.length !== 3)
        throw new Error(`Rejada uch til bo'lishi kerak: ${line}`);
    const [uz, ru = uz, en = uz] = parts;
    return { uz, ru, en };
}
const rows = (lines) => lines.map((line) => ({ text: texts(line) }));
export function parsePlans(source) {
    const blocks = source.trim().split(/^@ /m).slice(1);
    return Object.fromEntries(blocks.map((block) => {
        const [art, ...lines] = block.trim().split('\n');
        const starting = (sign) => lines
            .filter((line) => line.startsWith(`${sign} `))
            .map((line) => line.slice(2));
        const weeks = [];
        for (const line of lines) {
            if (line.startsWith('# '))
                weeks.push({ head: line.slice(2), days: [] });
            else if (!/^[!?-] /.test(line))
                weeks.at(-1).days.push(line);
        }
        const plan = {
            weeks: weeks.map(({ head, days }) => {
                const [title, goal] = head.split(' :: ');
                return { title: texts(title), goal: texts(goal), days: rows(days) };
            }),
            projectTitle: texts(starting('!')[0]),
            project: rows(starting('-')),
            checkpoints: rows(starting('?')),
        };
        return [art, plan];
    }));
}
//# sourceMappingURL=parse-plans.js.map
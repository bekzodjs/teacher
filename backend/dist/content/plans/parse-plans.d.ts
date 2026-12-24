type Text = {
    uz: string;
    ru: string;
    en: string;
};
type Row = {
    text: Text;
};
export type Plan = {
    weeks: {
        title: Text;
        goal: Text;
        days: Row[];
    }[];
    projectTitle: Text;
    project: Row[];
    checkpoints: Row[];
};
export declare function parsePlans(source: string): Record<string, Plan>;
export {};

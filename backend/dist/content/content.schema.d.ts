export declare const LANGS: readonly ["uz", "ru", "en"];
type Base = {
    key: string;
    label: string;
    help?: string;
};
export type Field = (Base & {
    type: 'text' | 'translated';
    max: number;
    long?: boolean;
    required?: boolean;
}) | (Base & {
    type: 'number';
    min: number;
    max: number;
}) | (Base & {
    type: 'boolean';
}) | (Base & {
    type: 'choice';
    preview: 'icon' | 'art' | 'method';
    options: readonly string[];
}) | (Base & {
    type: 'image';
    required?: boolean;
}) | (Base & {
    type: 'link';
    required?: boolean;
    pdf?: boolean;
}) | (Base & {
    type: 'group';
    fields: Field[];
}) | (Base & {
    type: 'list';
    itemName: string;
    max: number;
    fields: Field[];
});
export type Section = {
    key: string;
    label: string;
    fields: Field[];
};
export declare const SECTIONS: Section[];
export {};

import { type Field } from './content.schema.js';
export type Errors = Record<string, string>;
type Values = Record<string, unknown>;
export declare function cleanFields(fields: Field[], input: unknown, errors: Errors, path?: string): Values;
export {};

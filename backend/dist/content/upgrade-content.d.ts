type Data = Record<string, unknown>;
export declare const hasOldSubjects: ({ items }: Data) => boolean;
export declare function addVue(data: Data): Data;
export declare function moveOutOfCertificates(all: Record<string, Data>): Record<string, Data>;
export declare function upgradeSection(key: string, data: Data): Data;
export declare function upgradeTexts(key: string, data: Data): Data;
export {};

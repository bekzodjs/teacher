export type LocalPostgres = {
    url: string;
    stop: () => Promise<void>;
};
export declare function startLocalPostgres(dataDir: string): Promise<LocalPostgres>;

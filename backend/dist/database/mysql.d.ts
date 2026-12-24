import { type DataSource, type DataSourceOptions } from 'typeorm';
export declare const isMysql: (url: string) => boolean;
export declare function mysqlOptions(url: string): DataSourceOptions;
export declare function useUtc(database: DataSource): Promise<DataSource>;

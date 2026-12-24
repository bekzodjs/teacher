import { getMetadataArgsStorage, } from 'typeorm';
export const isMysql = (url) => /^(mysql|mariadb):\/\//.test(url);
function useMysqlTypes() {
    for (const { options, mode } of getMetadataArgsStorage().columns) {
        if (options.type === 'timestamptz') {
            options.type = 'datetime';
            if (mode === 'regular')
                options.precision = 3;
        }
        else if (options.type === 'json') {
            options.type = 'longtext';
            options.transformer = {
                to: (value) => value === undefined ? value : JSON.stringify(value),
                from: (value) => typeof value === 'string' ? JSON.parse(value) : value,
            };
        }
    }
}
export function mysqlOptions(url) {
    useMysqlTypes();
    return {
        type: 'mysql',
        url: url.replace(/^mariadb:/, 'mysql:'),
        charset: 'utf8mb4',
        timezone: 'Z',
        connectTimeout: 5000,
        poolSize: 5,
    };
}
export async function useUtc(database) {
    if (database.options.type !== 'mysql')
        return database;
    const setUtc = "SET time_zone = '+00:00'";
    const { pool } = database.driver;
    pool.on('connection', (connection) => {
        connection.query(setUtc);
    });
    await database.query(setUtc);
    return database;
}
//# sourceMappingURL=mysql.js.map
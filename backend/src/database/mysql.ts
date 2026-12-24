import { type DataSourceOptions, getMetadataArgsStorage } from 'typeorm';

/** "mysql://foydalanuvchi:parol@localhost:3306/baza": MySQL va MariaDB. */
export const isMysql = (url: string) => /^(mysql|mariadb):\/\//.test(url);

/**
 * Entity'lardagi PostgreSQL turlarini MySQL tushunadiganiga almashtiradi.
 * Vaqt UTC da saqlanadi. JSON matn bo'lib turadi: MariaDB da alohida JSON turi yo'q,
 * TypeORM har yonishda ustunni o'zgargan deb o'ylab, ichidagisini o'chirib yuborardi.
 */
function useMysqlTypes() {
  for (const { options, mode } of getMetadataArgsStorage().columns) {
    if (options.type === 'timestamptz') {
      options.type = 'datetime';
      if (mode === 'regular') options.precision = 3;
    } else if (options.type === 'json') {
      options.type = 'longtext';
      options.transformer = {
        to: (value: unknown) =>
          value === undefined ? value : JSON.stringify(value),
        from: (value: unknown) =>
          typeof value === 'string' ? (JSON.parse(value) as unknown) : value,
      };
    }
  }
}

export function mysqlOptions(url: string): DataSourceOptions {
  useMysqlTypes();
  return {
    type: 'mysql',
    url: url.replace(/^mariadb:/, 'mysql:'),
    charset: 'utf8mb4',
    timezone: 'Z',
    connectTimeout: 5000,
    // Oddiy hostingda ulanishlar soni cheklangan.
    poolSize: 5,
  };
}

import {
  type DataSource,
  type DataSourceOptions,
  getMetadataArgsStorage,
} from 'typeorm';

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

type Pool = {
  on(event: 'connection', listener: (connection: Connection) => void): void;
};
type Connection = { query(sql: string): void };

/**
 * Hosting MySQL'i Toshkent vaqtida ishlaydi: bazaning o'zi qo'yadigan vaqtlar (xabar qachon
 * kelgani kabi) 5 soat oldinga ketmasligi uchun har ulanish UTC ga o'tkaziladi.
 */
export async function useUtc(database: DataSource) {
  if (database.options.type !== 'mysql') return database;
  const setUtc = "SET time_zone = '+00:00'";
  const { pool } = database.driver as unknown as { pool: Pool };
  pool.on('connection', (connection) => {
    connection.query(setUtc);
  });
  // Jadvallarni tekshirgan birinchi ulanish allaqachon ochilgan.
  await database.query(setUtc);
  return database;
}

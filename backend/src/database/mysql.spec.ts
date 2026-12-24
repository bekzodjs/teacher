import type { DataSource } from 'typeorm';
import { isMysql, useUtc } from './mysql.js';

it('manzilga qarab MySQL ni taniydi', () => {
  expect(isMysql('mysql://u@localhost/b')).toBe(true);
  expect(isMysql('mariadb://u@localhost/b')).toBe(true);
  expect(isMysql('postgres://u@localhost/b')).toBe(false);
});

describe('useUtc', () => {
  const setUtc = "SET time_zone = '+00:00'";

  it('ochilgan va keyin ochiladigan har ulanishni UTC ga o‘tkazadi', async () => {
    const pool = { on: vi.fn() };
    const query = vi.fn().mockResolvedValue(undefined);
    await useUtc({
      options: { type: 'mysql' },
      driver: { pool },
      query,
    } as unknown as DataSource);
    expect(query).toHaveBeenCalledWith(setUtc);
    const connection = { query: vi.fn() };
    const [event, listener] = pool.on.mock.calls[0] as [
      string,
      (item: object) => void,
    ];
    listener(connection);
    expect(event).toBe('connection');
    expect(connection.query).toHaveBeenCalledWith(setUtc);
  });

  it('PostgreSQL ga tegmaydi', async () => {
    const query = vi.fn();
    await useUtc({
      options: { type: 'postgres' },
      query,
    } as unknown as DataSource);
    expect(query).not.toHaveBeenCalled();
  });
});

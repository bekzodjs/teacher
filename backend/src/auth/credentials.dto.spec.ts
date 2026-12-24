import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import { LoginDto, SetUpDto } from './credentials.dto.js';

const wrongFields = (type: typeof LoginDto, body: object) =>
  validateSync(plainToInstance(type, body)).map(({ property }) => property);
const valid = { login: 'bekzod', password: 'uzun-parol' };

describe('login va parol', () => {
  it('login chetidagi bo‘shliq va bosh harf farq qilmaydi, parolniki farq qiladi', () => {
    const body = plainToInstance(LoginDto, {
      login: ' Bekzod ',
      password: ' Parol ',
    });
    expect(body).toEqual({ login: 'bekzod', password: ' Parol ' });
  });

  it.each([
    [{}, []],
    [{ login: '   ' }, ['login']],
    [{ login: 5 }, ['login']],
    [{ login: 'a'.repeat(51) }, ['login']],
    [{ password: undefined }, ['password']],
    [{ password: 'a'.repeat(201) }, ['password']],
  ])('%j', (changes, wrong) => {
    expect(wrongFields(LoginDto, { ...valid, ...changes })).toEqual(wrong);
    expect(wrongFields(SetUpDto, { ...valid, ...changes })).toEqual(wrong);
  });

  it('yangi parol kamida 8 belgi, kirishda esa uzunlik aytilmaydi', () => {
    const short = { ...valid, password: '1234567' };
    expect(wrongFields(SetUpDto, short)).toEqual(['password']);
    expect(wrongFields(LoginDto, short)).toEqual([]);
  });
});

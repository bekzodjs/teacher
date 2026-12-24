import 'reflect-metadata';
import { readdir } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { createInterface } from 'node:readline/promises';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module.js';
import { BackupService } from '../backup/backup.service.js';
import { backupDir } from '../paths.js';

// `npm run restore`: saytni tanlangan zaxira nusxadagi holatga qaytaradi.
const app = await NestFactory.createApplicationContext(AppModule, {
  logger: ['error'],
});
const folder = backupDir(app.get(ConfigService));
const file = process.argv[2]
  ? resolve(process.env.INIT_CWD ?? '.', process.argv[2])
  : await choose();
if (file) {
  // Fikridan qaytsa, hozirgi holat ham yo'qolmaydi.
  await app.get(BackupService).create();
  await app.get(BackupService).restore(file);
  console.log(`\nTayyor. Sayt shu nusxadagi holatga qaytdi: ${file}`);
}
await app.close();

async function choose() {
  const names = (await readdir(folder))
    .filter((name) => /^sayt-.+\.(json\.gz|db)$/.test(name))
    .sort()
    .reverse()
    .slice(0, 15);
  if (!names.length) {
    console.log(`Zaxira nusxa yo'q: ${folder}`);
    return;
  }
  console.log('Zaxira nusxalar (vaqti UTC bo‘yicha):\n');
  names.forEach((name, index) => console.log(`${index + 1}. ${name}`));
  const terminal = createInterface({
    input: process.stdin,
    output: process.stdout,
  });
  const answer = await terminal.question(
    '\nQaysi biri qaytarilsin? Raqamini yozing (bekor qilish: Enter): ',
  );
  terminal.close();
  const name = names[Number(answer) - 1];
  if (!name) console.log('Hech narsa o‘zgarmadi.');
  return name && join(folder, name);
}

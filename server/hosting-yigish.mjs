// Oddiy hosting (Plesk, Node.js) uchun tayyor to'plam yasaydi: `npm run build:hosting`.
// Natija `hosting` papkasida: yig'ilgan sayt va faqat haqiqatan ishlatiladigan paket fayllari.
// Serverda npm install kerak emas, aks holda uning keshi hosting diskini to'ldirib qo'yadi.
// Linuxda ishga tushiring: sharp ning Linux nusxasi kerak.
import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { nodeFileTrace } from '@vercel/nft';

const out = 'hosting';
rmSync(out, { recursive: true, force: true });

const { fileList } = await nodeFileTrace(
  [
    'backend/dist/main.js',
    'backend/dist/auth/set-admin.js',
    'backend/dist/database/restore-backup.js',
    'frontend/dist-ssr/entry-server.js',
  ],
  // Hostingda MySQL bor, sayt bilan keladigan PostgreSQL kerak emas.
  { ignore: ['**/@embedded-postgres/**', '**/*-linuxmusl-*/**'] },
);
for (const file of fileList) {
  mkdirSync(dirname(`${out}/${file}`), { recursive: true });
  cpSync(file, `${out}/${file}`, { verbatimSymlinks: true });
}
cpSync('backend/dist', `${out}/backend/dist`, { recursive: true });
cpSync('frontend/dist', `${out}/frontend/dist`, { recursive: true });

// Plesk'dagi "Корневая папка" shu bo'sh papka bo'ladi: aks holda Apache sahifalarni sayt o'rniga o'zi beradi.
mkdirSync(`${out}/public`);

const write = (name, text) => writeFileSync(`${out}/${name}`, text);
write(
  'package.json',
  `${JSON.stringify(
    {
      name: 'teacher-hosting',
      private: true,
      scripts: {
        start: 'node app.cjs',
        admin: 'node backend/dist/auth/set-admin.js',
        restore: 'node backend/dist/database/restore-backup.js',
      },
    },
    null,
    2,
  )}\n`,
);
// Passenger (Plesk) faylni require bilan ochadi, sayt esa ES modul: shu fayl ularni ulaydi.
write(
  'app.cjs',
  `process.env.NODE_ENV ??= 'production';
process.env.TRUST_PROXY ??= '1';
import('./backend/dist/main.js').catch((error) => {
  console.error(error);
  process.exit(1);
});
`,
);
write('public/.gitkeep', '');
write('.gitignore', '/backend/data\n/backend/.env\n/tmp\n');

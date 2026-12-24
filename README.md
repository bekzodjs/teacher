# Bekzod Toxtamuratov: o‘qituvchi sayti

- `frontend`: React, TypeScript va Vite
- `backend`: NestJS, TypeORM va SQLite

## Ishga tushirish

Eng oson yo‘li: Windowsda `Saytni ochish.bat` faylini ikki marta bosing. U paketlarni o‘rnatadi, saytni yig‘adi va http://localhost:3000 ni brauzerda ochadi. Qora oynani yopsangiz, sayt to‘xtaydi. Node.js o‘rnatilgan bo‘lishi kerak.

Kod yozish uchun:

Node.js 22.12 yoki undan yangi versiya kerak. Shu papkada terminal oching:

```
npm install
npm run dev
```

- Sayt: http://localhost:5173
- Boshqaruv paneli: http://localhost:5173/admin

`/admin` birinchi ochilganda login va parol qo‘yasiz (parol kamida 8 ta belgi), keyin har safar shular bilan kirasiz. Birinchi parolni faqat server turgan kompyuterning o‘zidan qo‘yish mumkin.

Parolni unutsangiz yoki almashtirmoqchi bo‘lsangiz, Windowsda `Parolni almashtirish.bat` faylini ikki marta bosing yoki terminalda `npm run admin` yozing. Eski parol kerak emas. Hamma ochiq oynalar paneldan chiqadi.

Baza alohida o‘rnatilmaydi. Birinchi ishga tushishda `backend/data/sayt.db` fayli o‘zi yaratiladi va saytning hozirgi ma’lumotlari unga yoziladi.

## Boshqaruv paneli

Saytdagi matnlar, rasmlar, sertifikatlar, ish joylari, o‘qish joylari, ballar, fanlar, havolalar, menyu va tugmalar `/admin` sahifasida o‘zgartiriladi.

- Ro‘yxatga yangi narsa qo‘shish, o‘chirish va tartibini almashtirish mumkin.
- Har bir matn o‘zbekcha, ruscha va inglizcha yoziladi. Ruscha yoki inglizchasi bo‘sh qolsa, sayt o‘zbekchasini ko‘rsatadi.
- O‘zgarish “Saqlash” bosilgandan keyin saytda chiqadi.
- Rasm JPG, PNG yoki WebP, hujjat PDF bo‘lsin, 10 MB gacha. Yuklangan fayllar `backend/data/uploads` papkasiga tushadi.
- Yangi bo‘lim kerak bo‘lsa, “Qo‘shimcha bo‘limlar”dan qo‘shing.
- Har bir fanning o‘z sahifasi bor: `/fan/react-js`, ruscha `/ru/fan/react-js`. Manzil fan nomidan yasaladi. “Batafsil matn” va mavzular bo‘sh bo‘lsa, sahifa ochilmaydi.

- Bo‘limdagi “Avvalgi holatlar” tugmasi saqlangan o‘zgarishni ortga qaytaradi. Har bo‘limning oxirgi 30 ta holati saqlanadi.

## SEO

`npm run build` va `npm start` bilan ishga tushirilganda server har sahifani tayyor HTML qilib beradi, shuning uchun Google va Yandex matnni to‘liq o‘qiydi. `npm run dev` da bu ishlamaydi, u faqat ishlab chiqish uchun.

- Til manzillari: `/` o‘zbekcha, `/ru` ruscha, `/en` inglizcha.
- Sarlavha, tavsif, ulashish rasmi, sayt manzili va tasdiqlash kodlari `/admin` dagi “Google va ulashish (SEO)” bo‘limida.
- `/sitemap.xml` va `/robots.txt` o‘zi yasaladi.

Sayt internetga joylangach:

1. SEO bo‘limida “Sayt manzili”ni yozing.
2. https://search.google.com/search-console da saytni qo‘shing, “HTML tag” kodini SEO bo‘limiga qo‘yib, tasdiqlang.
3. U yerdagi Sitemaps bo‘limiga `sitemap.xml` ni yuboring.
4. Yandex uchun ham shuni https://webmaster.yandex.com da takrorlang.

## Zaxira nusxa

Server ishga tushganda va keyin har soatda oxirgi nusxani tekshiradi, u 24 soatdan eski bo‘lsa, yangisini oladi. Nusxalar `backend/data/backups` papkasida: `sayt-….db` bu baza (nomidagi vaqt UTC bo‘yicha), `uploads` esa yuklangan fayllar. Oxirgi 30 ta baza nusxasi qoladi. “Zaxira nusxa” bo‘limida qo‘lda ham olsa bo‘ladi.

Disk buzilsa ham ma’lumot qolishi uchun `backend/.env` ga boshqa disk yoki Google Drive papkasini yozing, masalan `BACKUP_DIR=E:/sayt-zaxira`.

Nusxadan tiklash:

1. Serverni to‘xtating.
2. `backend/data/sayt.db` nomini `sayt-eski.db` qiling. Yonida `sayt.db-journal` bo‘lsa, uni ham boshqa nomga o‘zgartiring.
3. Kerakli `sayt-….db` nusxasini `backend/data` papkasiga ko‘chirib, nomini `sayt.db` qiling.
4. Nusxadagi `uploads` ichidagi fayllarni `backend/data/uploads` papkasiga ko‘chiring.
5. Serverni ishga tushiring.

## Serverga qo‘yish

```
npm install
npm run build
npm start
```

Shunda NestJS saytni ham, API’ni ham http://localhost:3000 manzilida beradi. `backend/.env` va `backend/data` papkasini gitga qo‘shmang, ular `.gitignore` ichida. `backend/data` papkasini zaxiralab turing: sayt ma’lumotlari, yuklangan fayllar va xabarlar o‘sha yerda.

## Nimani qayerdan o‘zgartirish

| Nima | Qayerda |
| --- | --- |
| Matn, rasm, havola, sertifikat va boshqa ma’lumotlar | `/admin` sahifasi |
| Admin paneldagi maydonlar ro‘yxati | `backend/src/content/content.schema.ts` |
| Bo‘sh bazaga yoziladigan boshlang‘ich ma’lumot | `backend/src/content/default-content.ts` |
| Ranglar va joylashuv | `frontend/src/styles.css` |
| Sahifa bo‘limlari | `frontend/src/components` |
| Sarlavha, tavsif va boshqa SEO teglari kodi | `frontend/src/seo.ts` |
| Baza jadvallari | `backend/src/content/content.entity.ts`, `backend/src/messages/message.entity.ts` |
| Baza fayli, Telegram bot | `backend/.env` |

## API

| So‘rov | Vazifasi | Kim uchun |
| --- | --- | --- |
| `POST /api/messages` | Xabar yuborish (daqiqasiga 5 tagacha) | Hamma |
| `GET /api/content` | Saytdagi hamma ma’lumot | Hamma |
| `GET /api/auth` | Login va parol qo‘yilganmi | Hamma |
| `POST /api/auth/setup` | Birinchi login va parol | Shu kompyuter |
| `POST /api/auth/login`, `POST /api/auth/logout` | Kirish, chiqish. Kirishda qaytgan token `Authorization: Bearer …` sarlavhasida yuboriladi | Hamma, Admin |
| `PUT /api/content/:bolim` | Bitta bo‘limni saqlash | Admin |
| `GET /api/content/schema` | Admin panel maydonlari | Admin |
| `GET /api/content/:bolim/versions` | Bo‘limning avvalgi holatlari | Admin |
| `POST /api/content/:bolim/versions/:id/restore` | Avvalgi holatni qaytarish | Admin |
| `GET /api/backups`, `POST /api/backups` | Zaxira nusxa holati, yangi nusxa olish | Admin |
| `POST /api/uploads` | Rasm yoki PDF yuklash | Admin |
| `GET /api/messages` | Xabarlar ro‘yxati | Admin |
| `PATCH /api/messages/:id` | O‘qilgan deb belgilash | Admin |
| `DELETE /api/messages/:id` | O‘chirish | Admin |

## Testlar

| Buyruq | Nimani tekshiradi |
| --- | --- |
| `npm test` | Hammasini |
| `npm run test:unit` | Faqat unit testlar, bir necha soniya oladi |
| `npm run test:e2e` | Saytni yig‘ib, serverni haqiqiy baza bilan sinaydi |
| `npm run test:cov` | Unit testlar kodning necha foizini qamraganini |

Faqat bittasi kerak bo‘lsa, oxiriga `-w backend` yoki `-w frontend` qo‘shing: `npm run test:watch -w frontend` fayl o‘zgarganda testlarni o‘zi qayta ishga tushiradi.

Unit testlar tekshirayotgan faylining yonida turadi: `backend/src/**/*.spec.ts` va `frontend/src/**/*.test.tsx`. Ular bazangizga tegmaydi va internetga chiqmaydi.

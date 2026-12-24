# Bekzod Toxtamuratov: o‘qituvchi sayti

- `frontend`: React, TypeScript va Vite
- `backend`: NestJS, TypeORM va PostgreSQL (serverda MySQL)

## Ishga tushirish

Eng oson yo‘li: Windowsda `Saytni ochish.bat` faylini ikki marta bosing. U paketlarni va bazani o‘rnatadi (birinchi marta internet kerak, bir necha daqiqa olishi mumkin), saytni yig‘adi va http://localhost:3000 ni brauzerda ochadi. Qora oynani yopsangiz, sayt to‘xtaydi. Node.js o‘rnatilgan bo‘lishi kerak.

Kod yozish uchun:

Node.js 22.13 yoki undan yangi versiya kerak. Shu papkani VS Code’da oching va terminalda yozing:

```
npm run dev
```

Bu bitta buyruq yetmayotgan paketlarni o‘rnatadi, backend va frontendni birga yoqadi va tayyor bo‘lgach saytni brauzerda ochadi:

- Sayt: http://localhost:5173
- Boshqaruv paneli: http://localhost:5173/admin

To‘xtatish uchun terminalda Ctrl+C bosing. Backend 3000-portda (band bo‘lsa, keyingisida) ishlaydi, uni alohida ochish shart emas: brauzerda ochsangiz, o‘zi 5173 ga o‘tkazadi.

`/admin` birinchi ochilganda login va parol qo‘yasiz (parol kamida 8 ta belgi), keyin har safar shular bilan kirasiz. Birinchi parolni faqat server turgan kompyuterning o‘zidan qo‘yish mumkin.

Parolni unutsangiz yoki almashtirmoqchi bo‘lsangiz, Windowsda `Parolni almashtirish.bat` faylini ikki marta bosing yoki terminalda `npm run admin` yozing. Eski parol kerak emas. Hamma ochiq oynalar paneldan chiqadi.

PostgreSQL alohida o‘rnatilmaydi: u saytning paketlari bilan birga keladi, `backend/data/postgres` papkasida o‘zi yaratiladi, sayt bilan birga yonadi va o‘chadi. Avvalgi `backend/data/sayt.db` (SQLite) fayli bo‘lsa, undagi hamma ma’lumot birinchi yonishda PostgreSQL’ga ko‘chiriladi, faylning o‘zi joyida qoladi. Boshqa PostgreSQL ishlatmoqchi bo‘lsangiz, manzilini `backend/.env` dagi `DATABASE_URL` ga yozing.

## Boshqaruv paneli

Saytdagi matnlar, rasmlar, sertifikatlar, ish joylari, o‘qish joylari, ballar, fanlar, havolalar, menyu va tugmalar `/admin` sahifasida o‘zgartiriladi.

- Ro‘yxatga yangi narsa qo‘shish, o‘chirish va tartibini almashtirish mumkin.
- Har bir matn o‘zbekcha, ruscha va inglizcha yoziladi. Ruscha yoki inglizchasi bo‘sh qolsa, sayt o‘zbekchasini ko‘rsatadi.
- O‘zgarish “Saqlash” bosilgandan keyin saytda chiqadi.
- Rasm JPG, PNG yoki WebP, hujjat PDF bo‘lsin, 10 MB gacha. Yuklangan fayllar `backend/data/uploads` papkasiga tushadi.
- Yangi bo‘lim kerak bo‘lsa, “Qo‘shimcha bo‘limlar”dan qo‘shing.
- Har bir fanning o‘z sahifasi bor: `/fan/react-js`, ruscha `/ru/fan/react-js`. Manzil fan nomidan yasaladi. “Batafsil matn” va mavzular bo‘sh bo‘lsa, sahifa ochilmaydi.
- Dars metodlarining ham sahifalari bor: `/metod/klaster`, ruscha `/ru/metod/klaster`.
- O‘quvchilar fikri: `/fikr` havolasini o‘quvchilaringizga yuboring. Yozilgani “Kelgan fikrlar”ga tushadi va “Saytga chiqarish” bosilgandan keyin saytda chiqadi. Birorta fikr bo‘lmasa, bo‘lim saytda ko‘rinmaydi.
- Katta rasm yuklasangiz ham bo‘ladi: server uning har ekranga mos kichik nusxasini o‘zi yasaydi (`backend/data/rasm-kesh`).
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

Server ishga tushganda va keyin har soatda oxirgi nusxani tekshiradi, u 24 soatdan eski bo‘lsa, yangisini oladi. Nusxalar `backend/data/backups` papkasida: `sayt-….json.gz` bu baza (nomidagi vaqt UTC bo‘yicha), `uploads` esa yuklangan fayllar. Oxirgi 30 ta baza nusxasi qoladi. “Zaxira nusxa” bo‘limida qo‘lda ham olsa bo‘ladi.

Disk buzilsa ham ma’lumot qolishi uchun `backend/.env` ga boshqa disk yoki Google Drive papkasini yozing, masalan `BACKUP_DIR=E:/sayt-zaxira`.

Nusxadan tiklash uchun Windowsda `Nusxadan tiklash.bat` faylini ikki marta bosing yoki terminalda `npm run restore` yozing, keyin ro‘yxatdan nusxani tanlang. Tiklashdan oldin hozirgi holatdan ham nusxa olinadi. Avvalgi `sayt-….db` nusxalari ham ro‘yxatda chiqadi.

## Serverni yangilash (teacher.bekzodjs.uz)

Sayt Eskiz’ning oddiy hostingida (Plesk), Node.js va MySQL bilan ishlaydi. `main` ga push qilingan kodni GitHub Actions o‘zi yig‘adi (`.github/workflows/deploy.yml`, `npm run build:hosting`) va tayyor to‘plamni `deploy` branch’iga qo‘yadi, Plesk uni o‘sha yerdan oladi. Baza, yuklangan rasmlar va `backend/.env` joyida qoladi, bazadagi matnlar yangi versiyaga o‘zi moslanadi.

## Boshqa serverga qo‘yish (VPS)

Ubuntu 22.04 yoki 24.04 o‘rnatilgan VPS kerak, 2 GB xotira yetadi.

1. Domenning A yozuvida VPS’ning IP manzilini ko‘rsating.
2. Loyihani serverga ko‘chiring. `node_modules`, `backend/data` va `backend/.env` kerak emas. Kompyuterdagi terminalda, loyiha papkasida:

   ```
   tar -czf ../sayt.tgz --exclude=node_modules --exclude=backend/data --exclude=.env --exclude=.git .
   scp ../sayt.tgz root@SERVER_IP:/root/
   ssh root@SERVER_IP
   ```

3. Serverda:

   ```
   mkdir -p /opt/sayt && tar -xzf /root/sayt.tgz -C /opt/sayt
   sudo bash /opt/sayt/server/ornatish.sh sayt-manzili.uz
   ```

   Skript Node.js, PostgreSQL va nginx’ni o‘rnatadi, bazani yaratadi, saytni yig‘ib yoqadi.
4. Oxirida skript chiqargan ikki buyruqni bajaring: birinchisi login va parol qo‘yadi, ikkinchisi HTTPS (qulf belgisi) ulaydi.

Kompyuteringizda `/admin` orqali kiritgan o‘zgarishlar ham serverga o‘tsin desangiz, `backend/data/backups` papkasini serverdagi `/opt/sayt/backend/data/backups` ga ko‘chiring va u yerda `cd /opt/sayt && sudo chown -R sayt: backend/data && sudo -u sayt node backend/dist/database/restore-backup.js` buyrug‘ini bajaring.

Saytni yangilash uchun 2 va 3-qadamni takrorlang. Baza, yuklangan rasmlar va `.env` o‘z joyida qoladi.

Sayt o‘chib qolmasligi uchun:

- Sayt yiqilsa, 2 soniyada o‘zi qayta yonadi. Server o‘chib yonsa ham o‘zi yonadi.
- Qayta yonayotgan paytda nginx mehmonga sahifaning oxirgi nusxasini ko‘rsatadi.
- Baza javob bermay qolsa ham sahifalar ochilaveradi: sayt oxirgi o‘qilgan ma’lumotni ko‘rsatadi.

Nima bo‘layotganini ko‘rish: `systemctl status sayt`, xatolar: `journalctl -u sayt -n 50`.

Boshqa serverda qo‘lda yoqish uchun `npm install`, `npm run build`, `npm start` yetadi: NestJS saytni ham, API’ni ham http://localhost:3000 manzilida beradi. `backend/.env` va `backend/data` gitga qo‘shilmaydi, ular `.gitignore` ichida.

## Nimani qayerdan o‘zgartirish

| Nima | Qayerda |
| --- | --- |
| Matn, rasm, havola, sertifikat va boshqa ma’lumotlar | `/admin` sahifasi |
| Admin paneldagi maydonlar ro‘yxati | `backend/src/content/content.schema.ts` |
| Bo‘sh bazaga yoziladigan boshlang‘ich ma’lumot | `backend/src/content/defaults` papkasi, kunma-kun rejalar `backend/src/content/plans` da |
| Kunduzgi va tungi ranglar | `frontend/src/styles/colors.css` |
| Har bo‘limning joylashuvi | `frontend/src/styles` papkasi, kichik ekranlar `responsive.css` da |
| Saytning o‘zidagi rasmlar | `frontend/public/images`: `portret`, `talim`, `sertifikatlar`, `logolar` papkalari (WebP) |
| Rasmlarning asl nusxalari | `asl-rasmlar` papkasi, saytga chiqmaydi |
| Sahifa bo‘limlari | `frontend/src/components` |
| Sarlavha, tavsif va boshqa SEO teglari kodi | `frontend/src/seo.ts` |
| Baza jadvallari | `backend/src/content/content.entity.ts`, `backend/src/messages/message.entity.ts` |
| Shriftlar | `frontend/public/fonts`, `frontend/src/styles/fonts.css` |
| Rasmlarning kichik nusxalari | `backend/src/images/small-images.ts`, `frontend/src/images.ts` |
| Server sozlamasi (nginx, systemd) | `server` papkasi |
| Baza manzili, zaxira papkasi, port | `backend/.env` |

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

Unit testlar tekshirayotgan faylining yonida turadi: `backend/src/**/*.spec.ts` va `frontend/src/**/*.test.tsx`. Ular bazangizga tegmaydi: har safar vaqtinchalik PostgreSQL yoqiladi va oxirida o‘chiriladi.

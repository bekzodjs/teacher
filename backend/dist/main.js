import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { configureApp } from './configure-app.js';
const app = await NestFactory.create(AppModule);
configureApp(app);
app.enableShutdownHooks();
await app.listen(process.env.PORT ?? 3000);
if (!process.env.SAYT_DEV_URL)
    console.log(`Sayt va API: http://localhost:${process.env.PORT ?? 3000}`);
//# sourceMappingURL=main.js.map
import 'reflect-metadata';
import { createInterface } from 'node:readline/promises';
import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module.js';
import { AuthService } from './auth.service.js';
import { cleanLogin, MIN_PASSWORD } from './credentials.dto.js';
const terminal = createInterface({
    input: process.stdin,
    output: process.stdout,
});
const lines = terminal[Symbol.asyncIterator]();
async function ask(question, accept, hint) {
    for (;;) {
        process.stdout.write(question);
        const { value, done } = await lines.next();
        if (done)
            process.exit(1);
        if (accept(value))
            return value;
        console.log(hint);
    }
}
const login = cleanLogin(await ask('Yangi login: ', (text) => text.trim().length > 0 && text.trim().length <= 50, 'Login 1 dan 50 tagacha belgi bo‘lsin.'));
const password = await ask('Yangi parol: ', (text) => text.length >= MIN_PASSWORD && text.length <= 200, `Parol kamida ${MIN_PASSWORD} ta belgi bo‘lsin.`);
terminal.close();
const app = await NestFactory.createApplicationContext(AppModule, {
    logger: ['error'],
});
await app.get(AuthService).replace(login, password);
await app.close();
console.log(`\nTayyor. /admin sahifasiga "${login}" va yangi parol bilan kiring.`);
//# sourceMappingURL=set-admin.js.map
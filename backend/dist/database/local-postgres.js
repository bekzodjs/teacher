import { spawn } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { existsSync } from 'node:fs';
import { appendFile, mkdir, readFile, rename, rm, writeFile, } from 'node:fs/promises';
import { createServer } from 'node:net';
import { join } from 'node:path';
import { Client } from 'pg';
const USER = 'postgres';
const PORT = 5433;
export async function startLocalPostgres(dataDir) {
    const { initdb, pg_ctl } = await findPrograms();
    const cluster = join(dataDir, 'postgres');
    const passwordFile = join(dataDir, 'postgres-parol.txt');
    await mkdir(dataDir, { recursive: true });
    if (!existsSync(cluster))
        await createCluster(initdb, cluster, passwordFile);
    const isRunning = await run(pg_ctl, ['status', '-D', cluster]).then(() => true, () => false);
    if (!isRunning) {
        const log = join(dataDir, 'postgres.log');
        const port = (await freePort(PORT)) ?? (await freePort(0));
        const options = ['-w', '-t', '120', '-l', log, '-o', `-p ${port}`];
        await run(pg_ctl, ['start', '-D', cluster, ...options]).catch((error) => {
            throw new Error(`${error.message} Sababi shu faylda: ${log}`);
        });
    }
    const password = (await readFile(passwordFile, 'utf8')).trim();
    const pidFile = await readFile(join(cluster, 'postmaster.pid'), 'utf8');
    const port = pidFile.split('\n')[3].trim();
    const url = `postgres://${USER}:${password}@127.0.0.1:${port}/postgres`;
    return {
        url,
        stop: async () => {
            if (!isRunning && !(await hasOtherUsers(url)))
                await run(pg_ctl, ['stop', '-D', cluster, '-m', 'fast', '-w']).catch(() => undefined);
        },
    };
}
async function hasOtherUsers(url) {
    const client = new Client({ connectionString: url });
    await client.connect();
    try {
        const { rowCount } = await client.query("SELECT 1 FROM pg_stat_activity WHERE backend_type = 'client backend' AND pid <> pg_backend_pid()");
        return Boolean(rowCount);
    }
    finally {
        await client.end();
    }
}
async function findPrograms() {
    if (process.getuid?.() === 0)
        throw new Error('PostgreSQL root ostida ishlamaydi. Serverda PostgreSQL ni alohida o‘rnatib, backend/.env ga DATABASE_URL yozing (README.md).');
    const system = process.platform === 'win32' ? 'windows' : process.platform;
    try {
        return (await import(`@embedded-postgres/${system}-${process.arch}`));
    }
    catch {
        throw new Error('PostgreSQL topilmadi. "npm install" ni qayta ishga tushiring yoki PostgreSQL ni alohida o‘rnatib, backend/.env ga DATABASE_URL yozing (README.md).');
    }
}
async function createCluster(initdb, cluster, passwordFile) {
    const unfinished = `${cluster}-chala`;
    await rm(unfinished, { recursive: true, force: true });
    await writeFile(passwordFile, randomBytes(24).toString('hex'), {
        mode: 0o600,
    });
    const options = ['--auth=scram-sha-256', '--encoding=UTF8', '--locale=C'];
    const owner = ['-U', USER, `--pwfile=${passwordFile}`];
    await run(initdb, ['-D', unfinished, ...owner, ...options]);
    await appendFile(join(unfinished, 'postgresql.conf'), "\nlisten_addresses = '127.0.0.1'\nunix_socket_directories = ''\n");
    await rename(unfinished, cluster);
}
function freePort(port) {
    return new Promise((resolve) => {
        const server = createServer();
        server.once('error', () => resolve(undefined));
        server.listen(port, '127.0.0.1', () => {
            const address = server.address();
            server.close(() => resolve(address.port));
        });
    });
}
const NO_VISUAL_CPP = 0xc0000135;
function run(program, args) {
    return new Promise((resolve, reject) => {
        const child = spawn(program, args, { stdio: 'ignore', windowsHide: true });
        child.once('error', reject);
        child.once('exit', (code) => {
            if (code === 0)
                return resolve();
            reject(new Error(code === NO_VISUAL_CPP
                ? 'Microsoft Visual C++ kerak. Shu yerdan o‘rnating: https://aka.ms/vs/17/release/vc_redist.x64.exe'
                : `PostgreSQL ishga tushmadi (${args[0]}, kod ${code}).`));
        });
    });
}
//# sourceMappingURL=local-postgres.js.map
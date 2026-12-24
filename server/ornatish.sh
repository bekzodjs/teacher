#!/usr/bin/env bash
# Saytni Ubuntu serverga (masalan, Eskiz VPS) o‘rnatadi. Yangilashda ham shu buyruq:
#   sudo bash server/ornatish.sh sayt-manzili.uz
# Qayta ishga tushirilsa, baza, yuklangan rasmlar va backend/.env ga tegmaydi.
set -euo pipefail

domain=${1:-}
folder=$(cd "$(dirname "$0")/.." && pwd)
env_file=$folder/backend/.env

[[ $domain =~ ^[A-Za-z0-9.-]+$ ]] || { echo "Domenni yozing: sudo bash server/ornatish.sh sayt-manzili.uz"; exit 1; }
[[ $EUID == 0 ]] || { echo "Buyruq boshiga sudo yozing."; exit 1; }
[[ $folder != /root* ]] || { echo "Papkani /opt/sayt ga ko‘chiring: /root ichini sayt o‘qiy olmaydi."; exit 1; }

export DEBIAN_FRONTEND=noninteractive
echo "1/6. Dasturlar"
apt-get update -q
apt-get install -yq curl ca-certificates openssl nginx postgresql
if ! /usr/bin/node -e 'const [a, b] = process.versions.node.split("."); process.exit(a > 22 || (a == 22 && b >= 13) ? 0 : 1)' 2>/dev/null; then
  curl -fsSL https://deb.nodesource.com/setup_24.x | bash -
  apt-get install -yq nodejs
fi

echo "2/6. Foydalanuvchi va sozlama"
id sayt &>/dev/null || useradd --system --create-home --home-dir /var/lib/sayt --shell /usr/sbin/nologin sayt
[[ -f $env_file ]] || cp "$folder/backend/.env.example" "$env_file"
chmod 600 "$env_file"

echo "3/6. PostgreSQL"
if ! grep -q '^DATABASE_URL=.' "$env_file"; then
  password=$(openssl rand -hex 24)
  # Parol buyruq qatorida ko‘rinmasin, shuning uchun stdin orqali beriladi.
  (cd / && runuser -u postgres -- psql -qv ON_ERROR_STOP=1) <<SQL
SELECT 'CREATE ROLE sayt LOGIN' WHERE NOT EXISTS (SELECT FROM pg_roles WHERE rolname = 'sayt') \gexec
ALTER ROLE sayt PASSWORD '$password';
SELECT 'CREATE DATABASE sayt OWNER sayt' WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'sayt') \gexec
SQL
  sed -i '/^DATABASE_URL=/d' "$env_file"
  echo "DATABASE_URL=postgres://sayt:$password@localhost:5432/sayt" >>"$env_file"
fi
sed -i '/^TRUST_PROXY=/d' "$env_file"
echo "TRUST_PROXY=1" >>"$env_file"

echo "4/6. Saytni yig‘ish"
cd "$folder"
npm install --no-audit --no-fund
npm run build
mkdir -p backend/data
chown -R sayt: backend/data "$env_file"

echo "5/6. O‘zi yonadigan xizmat"
sed "s|PAPKA|$folder|" server/sayt.service >/etc/systemd/system/sayt.service
systemctl daemon-reload
systemctl enable -q nginx postgresql sayt
systemctl restart sayt

echo "6/6. nginx"
site=/etc/nginx/sites-available/sayt
# certbot HTTPS qo‘shgan bo‘lsa, faylni qayta yozmaymiz.
if ! grep -qs 'managed by Certbot' "$site"; then
  sed "s|DOMEN|$domain|" server/nginx.conf >"$site"
  ln -sf "$site" /etc/nginx/sites-enabled/sayt
  # nginx’ning “Welcome” sahifasi o‘rniga IP manzilda ham shu sayt ochiladi.
  rm -f /etc/nginx/sites-enabled/default
fi
mkdir -p /var/cache/nginx
nginx -t
systemctl reload-or-restart nginx

for _ in {1..60}; do
  if curl -fs -o /dev/null http://127.0.0.1:3000/; then
    echo
    echo "Tayyor: http://$domain"
    echo "Login va parol qo‘yish: cd $folder && sudo -u sayt node backend/dist/auth/set-admin.js"
    echo "HTTPS: sudo apt install -y certbot python3-certbot-nginx && sudo certbot --nginx -d $domain"
    exit
  fi
  sleep 1
done
echo "Sayt yonmadi. Sababini ko‘ring: journalctl -u sayt -n 50"
exit 1

#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "$SCRIPT_DIR/../.." && pwd)"
ENV_FILE="$ROOT_DIR/.env"
BACKUPS_DIR="$ROOT_DIR/deploy/backups"

if [ ! -f "$ENV_FILE" ]; then
  echo "ERRO: Arquivo .env não encontrado em $ROOT_DIR. Execute deploy/scripts/setup-vps.sh primeiro." >&2
  exit 1
fi

set -a
# shellcheck disable=SC1090
source "$ENV_FILE"
set +a

POSTGRES_DB="${POSTGRES_DB:-fincontroldb}"
POSTGRES_USER="${POSTGRES_USER:-fincontrol}"

cd "$ROOT_DIR"

if ! docker compose ps --status running --services | grep -qx "db"; then
  echo "ERRO: Serviço 'db' não está em execução." >&2
  exit 1
fi

mkdir -p "$BACKUPS_DIR"
TIMESTAMP="$(date +%Y%m%d_%H%M%S)"
BACKUP_FILE="$BACKUPS_DIR/fincontrol_${TIMESTAMP}.sql.gz"

echo "==> Gerando backup do banco '$POSTGRES_DB'..."
docker compose exec -T db pg_dump \
  -U "$POSTGRES_USER" \
  -d "$POSTGRES_DB" \
  --clean \
  --if-exists \
  --no-owner \
  --no-privileges | gzip -c > "$BACKUP_FILE"

if [ ! -s "$BACKUP_FILE" ]; then
  echo "ERRO: Backup gerado está vazio: $BACKUP_FILE" >&2
  rm -f "$BACKUP_FILE"
  exit 1
fi

SIZE_BYTES="$(wc -c < "$BACKUP_FILE" | tr -d ' ')"
echo "Backup concluído: $BACKUP_FILE (${SIZE_BYTES} bytes)"

#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "$SCRIPT_DIR/../.." && pwd)"

ENV_EXAMPLE="$ROOT_DIR/.env.example"
ENV_FILE="$ROOT_DIR/.env"
SECRETS_DIR="$ROOT_DIR/deploy/secrets"
BACKUPS_DIR="$ROOT_DIR/deploy/backups"
PRIVATE_KEY="$SECRETS_DIR/privateKey.pem"
PUBLIC_KEY="$SECRETS_DIR/publicKey.pem"

echo "==> Validando dependências..."
command -v docker >/dev/null 2>&1 || { echo "ERRO: docker não encontrado no PATH." >&2; exit 1; }
docker compose version >/dev/null 2>&1 || { echo "ERRO: plugin 'docker compose' não disponível." >&2; exit 1; }
command -v openssl >/dev/null 2>&1 || { echo "ERRO: openssl não encontrado no PATH." >&2; exit 1; }

if [ ! -f "$ENV_EXAMPLE" ]; then
  echo "ERRO: Arquivo $ENV_EXAMPLE não encontrado." >&2
  exit 1
fi

mkdir -p "$SECRETS_DIR" "$BACKUPS_DIR"

if [ ! -f "$ENV_FILE" ]; then
  echo "==> Gerando $ENV_FILE a partir de .env.example..."
  STRONG_PASS="$(openssl rand -base64 48 | tr -dc 'A-Za-z0-9' | head -c 32)"
  awk -v pass="$STRONG_PASS" '{
    gsub(/troque-esta-senha-pelo-setup-vps/, pass);
    print
  }' "$ENV_EXAMPLE" > "$ENV_FILE"
  chmod 600 "$ENV_FILE"
  echo "    .env criado com senha aleatória forte para o PostgreSQL."
else
  echo "==> .env já existe; mantendo configuração atual (idempotente)."
fi

if [ ! -f "$PRIVATE_KEY" ] || [ ! -f "$PUBLIC_KEY" ]; then
  echo "==> Gerando par de chaves RSA 2048 (PKCS#8) para JWT da VPS local..."
  openssl genpkey -algorithm RSA -pkeyopt rsa_keygen_bits:2048 -out "$PRIVATE_KEY" 2>/dev/null
  openssl pkey -in "$PRIVATE_KEY" -pubout -out "$PUBLIC_KEY" 2>/dev/null

  # O container backend executa como usuário não-root (UID 1001).
  if [ "$(id -u)" -eq 0 ]; then
    chown 1001:1001 "$PRIVATE_KEY" "$PUBLIC_KEY"
    chmod 400 "$PRIVATE_KEY"
    chmod 444 "$PUBLIC_KEY"
  else
    chmod 444 "$PRIVATE_KEY" "$PUBLIC_KEY"
  fi
  echo "    Chaves geradas em deploy/secrets/."
else
  echo "==> Chaves JWT já existem em deploy/secrets/; mantendo chaves atuais."
fi

echo ""
echo "Setup concluído com sucesso!"
echo "Próximos passos:"
echo "  cd \"$ROOT_DIR\""
echo "  docker compose config"
echo "  docker compose up -d --build"

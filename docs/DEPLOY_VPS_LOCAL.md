# Guia Operacional — Simulação de VPS Local (Docker Compose)

Este guia descreve como provisionar, operar, atualizar e fazer backup da stack de produção local do **FinControl** usando Docker Compose.

---

## 1. Arquitetura da Stack

```text
Navegador / Cliente
        │
        ▼ (única porta publicada: ${HTTP_PORT:-80}:80)
  ┌──────────────────────────────────────────┐
  │                 nginx                    │
  │  /     -> SPA Angular (estáticos + gzip) │
  │  /api/ -> proxy reverso -> backend:8080  │
  └───────────────────┬──────────────────────┘
                      │ rede privada: fincontrol_net
                      ▼
  ┌──────────────────────────────────────────┐
  │                backend                   │
  │  Quarkus 3.38 (usuário não-root uid 1001)│
  │  Secrets: /run/secrets/jwt_*             │
  │  Volume : /app/uploads (fincontrol_uploads)
  └───────────────────┬──────────────────────┘
                      │
                      ▼
  ┌──────────────────────────────────────────┐
  │                   db                     │
  │  PostgreSQL 16 (porta 5432 apenas interna)
  │  Volume: fincontrol_pgdata               │
  └──────────────────────────────────────────┘
```

- **Isolamento de rede:** apenas o serviço `nginx` publica porta no host (`http://localhost`). `backend` e `db` comunicam-se exclusivamente pela rede interna `fincontrol_net`.
- **Modo dev preservado:** o `backend/docker-compose.yml` (porta `5432` para dev local) e os perfis `%dev` / `%test` continuam funcionando normalmente.

---

## 2. Pré-requisitos

- Docker Engine / Docker Desktop com plugin `docker compose` (v2+).
- `bash` e `openssl` (no Windows: WSL Ubuntu ou Git Bash).

---

## 3. Provisionamento e Subida Inicial

Na raiz do repositório:

```bash
# 1. Gerar .env (com senha aleatória forte) e chaves RSA PKCS#8 exclusivas para JWT
bash deploy/scripts/setup-vps.sh

# 2. Validar a configuração final do Compose
docker compose config

# 3. Construir as imagens e subir os serviços em segundo plano
docker compose up -d --build

# 4. Acompanhar o status até todos ficarem "healthy"
docker compose ps
```

Acesse a aplicação em: **http://localhost**

---

## 4. Credenciais do Administrador Inicial

Em um banco PostgreSQL novo, as migrations do Flyway (`V4` a `V21`) são aplicadas automaticamente na primeira inicialização do `backend`. A migration `V10__cria_admin.sql` (atualizada pela `V12`) cria o administrador inicial com perfil `SUPER_ADMIN`:

- **E-mail:** `admin@fincontrol.com`
- **Senha inicial:** `admin123`

> [!CAUTION]
> **Ação obrigatória no primeiro acesso:** após autenticar em `http://localhost/login`, acesse seu perfil (`/perfil`) e **altere a senha imediatamente** para uma senha forte. Nunca mantenha a senha padrão em ambiente exposto na internet.

---

## 5. Operação Diária (Subir, Parar, Logs e Atualização)

```bash
# Ver status e healthchecks
docker compose ps

# Ver logs em tempo real (todos ou de um serviço específico)
docker compose logs -f
docker compose logs -f backend

# Parar os containers mantendo os dados nos volumes
docker compose stop

# Remover containers e rede mantendo os volumes (banco e uploads preservados)
docker compose down

# Atualizar código e reconstruir sem perder dados persistidos
git pull
docker compose up -d --build
```

> [!WARNING]
> Nunca execute `docker compose down -v` em produção, pois a flag `-v` apaga os volumes `fincontrol_pgdata` e `fincontrol_uploads`.

---

## 6. Backup e Restore do Banco de Dados

### Gerar backup compactado (`.sql.gz`)

```bash
bash deploy/scripts/backup-db.sh
```

Os arquivos são salvos em `deploy/backups/fincontrol_AAAAMMDD_HHMMSS.sql.gz` (pasta ignorada pelo Git).

### Restaurar um backup

```bash
# 1. Garanta que apenas o banco está ativo (pare backend e nginx durante o restore)
docker compose stop backend nginx

# 2. Restaure o dump desejado (substitua o nome do arquivo)
set -a; source .env; set +a
gunzip -c deploy/backups/fincontrol_AAAAMMDD_HHMMSS.sql.gz | \
  docker compose exec -T db psql -U "$POSTGRES_USER" -d "$POSTGRES_DB"

# 3. Suba novamente backend e nginx
docker compose up -d backend nginx
```

---

## 7. Checklist para Levar para uma VPS Linux na Nuvem com HTTPS

1. **Provisionar servidor Linux** (Ubuntu 24.04 LTS / Debian 12) com Docker + Docker Compose plugin e `openssl`.
2. **Configurar Firewall (UFW):** liberar apenas `22/tcp` (SSH), `80/tcp` (HTTP) e `443/tcp` (HTTPS); bloquear acesso externo às portas `5432` e `8080`.
3. **Configurar DNS:** apontar o registro `A` (e `AAAA`, se aplicável) do domínio (ex.: `fincontrol.seudominio.com.br`) para o IP público da VPS.
4. **Clonar repositório e gerar segredos exclusivos na VPS:**
   - Executar `bash deploy/scripts/setup-vps.sh` diretamente na VPS (nunca copiar `.env` nem `deploy/secrets/` da máquina local).
   - Atualizar no `.env` da VPS:
     - `CORS_ORIGINS=https://fincontrol.seudominio.com.br`
     - `PROBLEM_BASE_URL=https://fincontrol.seudominio.com.br/api`
     - Se usar Nginx/Caddy no host para TLS, definir `HTTP_PORT=127.0.0.1:8081` (ou publicar `80`/`443` diretamente com Certbot).
5. **Habilitar HTTPS (TLS):**
   - **Opção A (recomendada pela simplicidade):** instalar **Caddy** ou **Nginx + Certbot** no host Linux fazendo terminação TLS na porta `443` e encaminhando para `127.0.0.1:8081` (Nginx do container), com renovação automática de certificado Let's Encrypt.
   - **Opção B:** montar os certificados `/etc/letsencrypt` no serviço `nginx` do Compose e adicionar `listen 443 ssl;` no `nginx.conf` com redirecionamento HTTP → HTTPS.
6. **Hardening e Rotina Operacional:**
   - Trocar a senha do `admin@fincontrol.com` no primeiro login.
   - Desabilitar SSH por senha (usar apenas chave SSH).
   - Agendar backup diário via `cron` executando `deploy/scripts/backup-db.sh` + política de retenção e cópia externa (offsite/S3).

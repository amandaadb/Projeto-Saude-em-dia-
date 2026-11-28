# Arquivos Ignorados - MedControl

> Lista dos arquivos e pastas que não devem ser versionados no Git, com o motivo de cada grupo.

## Como usar?

O repositório tem **três** arquivos `.gitignore`, cada um com um papel:

| Arquivo | Papel |
| :--- | :--- |
| `.gitignore` (raiz) | Regras gerais: segredos, Python, Node, editores e sistema operacional. O bloco abaixo é a cópia de referência |
| `backend/.gitignore` | Regras do back-end (`.env*`, chaves, `__pycache__`, ambientes virtuais) |
| `frontend/.gitignore` | Regras do front-end (Expo, `node_modules`, `/ios` e `/android` gerados, `.env*`, chaves) |

O Git já aplica o `.gitignore` da raiz. O bloco abaixo é uma **cópia de referência** para a equipe: se alterar o arquivo, atualize o bloco no mesmo Pull Request.

Ao alterar um dos três arquivos, confira se a lista de segredos continua igual nos três (`.env`, `.env.*`, `*.pem` e `*.key`). Certificados de assinatura do aplicativo (`*.jks`, `*.p8`, `*.p12` e `*.mobileprovision`) ficam na raiz e no front-end.

O modelo de variáveis do back-end é o `backend/.env.example`, que **é versionado** e nunca deve ter valores reais.

Antes do primeiro commit de qualquer arquivo novo de configuração, rode `git status` e confira se nenhum `.env` aparece na lista.

## O que é ignorado e por quê?

| Grupo | Motivo |
| :--- | :--- |
| Variáveis de ambiente (`.env`, `.env.*`) | Contêm chaves do Supabase, segredo do JWT, credenciais da Twilio e senhas. O modelo `.env.example` **é versionado**, sem valores reais |
| Certificados e chaves (`*.pem`, `*.key`, `*.jks`, `*.p8`, `*.p12`) | Dão acesso a contas e assinatura do aplicativo |
| Ambientes virtuais e dependências | São gerados localmente e ocupam muito espaço |
| Caches e arquivos compilados | São gerados automaticamente |
| Pastas nativas geradas (`/ios`, `/android`) | O Expo as recria; não são editadas à mão |
| Configurações de editor | São pessoais de cada integrante |
| Arquivos do sistema operacional | Não fazem parte do projeto |
| Logs e builds | São gerados durante execução e publicação |
| Arquivos compactados (`*.zip`) | Cópias de pastas que já estão no repositório e só aumentam o tamanho dele |

> **Nunca** envie o `.env` para o repositório. Se isso acontecer, troque imediatamente as chaves do Supabase, o segredo do JWT e as credenciais da Twilio: remover o arquivo depois não apaga o conteúdo do histórico do Git.

```gitignore
# ===== Segredos e variáveis de ambiente =====
.env
.env.*
!.env.example
*.pem
*.key
*.p8
*.p12
*.mobileprovision
secrets/

# ===== Python / FastAPI =====
__pycache__/
*.py[cod]
*.pyo
*.pyd
.venv/
venv/
env/
ENV/
*.egg-info/
.pytest_cache/
.mypy_cache/
.ruff_cache/
.coverage
htmlcov/
.python-version

# ===== Supabase =====
supabase/.temp/
supabase/.branches/
.supabase/

# ===== Node / Front-end =====
node_modules/
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*
.expo/
.expo-shared/
.next/
dist/
build/
web-build/
.cache/
.parcel-cache/
*.tsbuildinfo

# ===== Mobile (Android / iOS) =====
android/app/build/
android/.gradle/
android/local.properties
ios/Pods/
ios/build/
*.apk
*.aab
*.ipa
*.jks
*.keystore

# ===== Logs e temporários =====
*.log
logs/
tmp/
temp/
*.tmp

# ===== Arquivos compactados =====
*.zip

# ===== Editores e IDEs =====
.vscode/
.idea/
*.swp
*.swo

# ===== Sistema operacional =====
.DS_Store
Thumbs.db
desktop.ini
```

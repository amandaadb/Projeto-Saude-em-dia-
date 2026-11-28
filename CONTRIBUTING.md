# Contribuindo - MedControl

> Guia para quem quer colaborar com o projeto: como organizar o trabalho, escrever commits, enviar alterações e manter a documentação em dia.

## Antes de começar

O MedControl é um projeto acadêmico sob **licença proprietária**. Por isso:

- **Integrantes da equipe** podem contribuir livremente, seguindo este guia;
- **Pessoas de fora da equipe** precisam de autorização prévia e por escrito de todos os titulares antes de enviar qualquer alteração. Para solicitar, escreva para **amanda.db@uni9.edu.br**.

Ao participar, você concorda em seguir o [Código de Conduta](./CODE_OF_CONDUCT.md).

## Como contribuir?

1. Combine a tarefa com a equipe (grupo do WhatsApp) para evitar trabalho duplicado;
2. Atualize sua cópia local e parta da `develop`;
3. Crie uma branch própria para a tarefa;
4. Faça as alterações e teste localmente;
5. Envie a branch e abra um Pull Request **para a `develop`**;
6. Aguarde a revisão de pelo menos um integrante antes de mesclar.

A `main` recebe apenas versões estáveis, vindas da `develop`, por meio de um Pull Request de entrega. Antes de abri-lo, confira se a documentação e o `CHANGELOG.md` estão atualizados.

## Branches

Nunca trabalhe direto na `main` nem na `develop`. Use nomes curtos, em minúsculas e com hífens, começando pelo tipo da alteração:

| Prefixo | Quando usar | Exemplo |
| :--- | :--- | :--- |
| `feat/` | Nova funcionalidade | `feat/alerta-estoque-baixo` |
| `fix/` | Correção de bug | `fix/login-token-expirado` |
| `docs/` | Documentação | `docs/code-of-conduct` |
| `refactor/` | Melhoria de código sem mudar o comportamento | `refactor/rotas-medicamentos` |
| `test/` | Criação ou ajuste de testes | `test/cadastro-usuario` |
| `chore/` | Manutenção que não muda o código nem a documentação (limpeza de arquivos, dependências) | `chore/remove-zip-duplicado` |

## Mensagens de commit

Escreva em português, no imperativo e de forma objetiva, com o tipo no início e, se ajudar, o escopo entre parênteses:

```text
feat: adiciona listagem de medicamentos do usuário
fix(database): corrige desconto de estoque ao registrar dose
docs(readme): atualiza situação do projeto
chore: remove frontend.zip duplicado
```

Um commit deve representar uma mudança com um único propósito. Use a descrição estendida (segundo campo do commit) para explicar o **porquê** e listar o que mudou, quando a mudança tiver vários itens.

## Pull requests

Ao abrir um Pull Request, descreva:

- **O que** foi alterado e **por quê**;
- **Como testar** a alteração;
- Se há **mudanças no banco de dados** (o restante da equipe precisa saber);
- Prints das telas (antes e depois), quando a mudança for visual.

O repositório já traz um modelo de Pull Request (`.github/PULL_REQUEST_TEMPLATE.md`) com esses campos. Basta preenchê-lo ao abrir o PR.

Antes de pedir a revisão, confira se:

- [ ] O código roda localmente sem erros;
- [ ] `npm run lint` e `npx tsc --noEmit` passam (front-end);
- [ ] Nenhum arquivo sensível foi incluído (veja a seção abaixo);
- [ ] A documentação afetada foi atualizada;
- [ ] O `CHANGELOG.md` recebeu uma entrada com a alteração.

## Como rodar o projeto

- **Back-end:** [backend/README.md](./backend/README.md);
- **Front-end:** [frontend/README.md](./frontend/README.md).

## Segurança e segredos

- **Nunca** envie o `.env`, chaves do Supabase, segredo do JWT, credenciais da Twilio, senhas ou certificados para o repositório. Veja a lista completa em [IGNORE.md](./IGNORE.md);
- **Nunca** coloque chaves secretas no front-end: tudo que começa com `EXPO_PUBLIC_` fica visível no aplicativo;
- Se um segredo for enviado por engano, avise a equipe e **troque imediatamente** as chaves do Supabase, o segredo do JWT e as credenciais da Twilio;
- Para relatar vulnerabilidades, siga o [SECURITY.md](./SECURITY.md). **Não abra issue pública.**

## Privacidade

- Nunca use dados reais de pessoas em testes, prints, issues ou Pull Requests, nem nos dados de teste do app. Use dados fictícios;
- **Nunca teste o envio de SMS com o número de outra pessoa** sem o consentimento dela. Use o seu número ou o número de teste da Twilio;
- Mudanças que coletem novos dados devem atualizar [docs/privacidade.md](./docs/privacidade.md).

## Padrões do projeto

### Back-end (FastAPI)

- Proteja as rotas com a autenticação JWT: cada usuário só acessa os próprios dados;
- Valide os dados recebidos e retorne mensagens de erro claras;
- A fonte do modelo de dados é o `backend/tables.sql`. Toda alteração do banco (tabelas, colunas, funções e gatilhos) deve ser commitada nesse arquivo, e não ficar só no painel do Supabase nem em arquivos soltos fora do repositório. Ela deve ser comunicada à equipe, refletida em `backend/models.py` e `frontend/src/types/api.ts`, e atualizada em [docs/diagramas.md](./docs/diagramas.md);
- Novos endpoints entram na tabela de [backend/README.md](./backend/README.md).

### Front-end

- Siga a identidade visual definida em [UI-UX.md](./UI-UX.md) (cores, fontes e componentes), usando os tokens de `src/theme/`;
- Reutilize os componentes catalogados em [COMPONENTS.md](./COMPONENTS.md) antes de criar novos;
- Mantenha os tipos de `src/types/api.ts` iguais aos modelos do back-end;
- Siga as expectativas de [ACCESSIBILITY.md](./ACCESSIBILITY.md) em toda mudança visual: fonte legível, bom contraste, alvos de toque grandes, rótulos para leitor de tela e nada de informação só por cor ou emoji.

### Documentação

- Os documentos seguem o padrão visual dos já existentes: título, descrição em citação (`>`) e seções com `##`;
- Alterações em fluxos, telas ou dados devem atualizar `docs/diagramas.md`, `docs/proposta.md` e `docs/prototipo.md`;
- Documente o que o código **faz hoje**. Funcionalidades futuras devem aparecer claramente como planejadas;
- Mantenha o aviso de que o MedControl **não substitui orientação médica**.

## Registro de alterações

Toda alteração relevante deve ser registrada no [CHANGELOG.md](./CHANGELOG.md), no formato [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/), com a data no topo e as categorias `Adicionado`, `Alterado`, `Corrigido` ou `Removido`.

## Dúvidas

- **Equipe:** grupo do WhatsApp do projeto;
- **Demais pessoas:** **amanda.db@uni9.edu.br**. Veja também o [SUPPORT.md](./SUPPORT.md).

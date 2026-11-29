# Pull Request - MedControl

> Modelo para descrever alterações enviadas ao projeto, facilitando a revisão pela equipe.

> **Título do PR:** use o mesmo padrão dos commits, por exemplo `feat(frontend): adiciona tela de login`. Veja o [CONTRIBUTING.md](https://github.com/amandaadb/Projeto-Saude-em-dia-/blob/main/CONTRIBUTING.md).

## O que foi alterado e por quê

<!-- Explique de forma objetiva a mudança e o motivo dela. -->

## Issue relacionada (opcional)

<!-- Por exemplo: Relacionado a #12. Como este PR vai para a `develop`, a issue só fecha sozinha quando a `develop` chegar à `main`. -->

## Parte afetada

- [ ] Aplicativo (`frontend/`)
- [ ] API (`backend/`)
- [ ] Banco de dados (`backend/tables.sql`)
- [ ] Documentação ou modelos do GitHub

## Tipo de alteração

- [ ] `feat`: nova funcionalidade
- [ ] `fix`: correção de bug
- [ ] `docs`: documentação
- [ ] `refactor`: melhoria de código sem mudar o comportamento
- [ ] `test`: criação ou ajuste de testes
- [ ] `chore`: manutenção (limpeza de arquivos, dependências)

## Como testar

<!-- Passo a passo para quem for revisar. Em mudanças só de documentação, escreva "Revisar a leitura e os links". -->

1.
2.
3.

## Mudanças no banco de dados

- [ ] Não há mudanças no banco de dados
- [ ] Há mudanças (descreva abaixo)

<!-- Se houver: descreva as tabelas, colunas ou funções alteradas e confirme que atualizou `backend/tables.sql`, `backend/models.py`, `frontend/src/types/api.ts` e `docs/diagramas.md`. -->

## Dados pessoais e privacidade

- [ ] A alteração não coleta nem trata novos dados pessoais ou de saúde
- [ ] A alteração coleta ou trata novos dados (descreva abaixo e atualize `docs/privacidade.md`)

## Prints e testes de acessibilidade (se a mudança for visual)

<!-- Inclua prints de antes e depois. Conte se testou com fonte aumentada, tela pequena ou leitor de tela. -->

## Checklist

- [ ] O Pull Request aponta para a `develop` (exceto o PR de entrega, da `develop` para a `main`)
- [ ] O código roda localmente sem erros
- [ ] Front-end: `npm run lint` e `npx tsc --noEmit` passam
- [ ] Back-end: a API sobe sem erros e as rotas alteradas foram testadas em `/docs`
- [ ] Nenhum arquivo sensível foi incluído (`.env`, chaves do Supabase, segredo do JWT, credenciais da Twilio, senhas)
- [ ] Não há dados reais de pessoas, nem números de telefone reais, em prints, testes ou dados de teste
- [ ] A documentação afetada foi atualizada (`COMPONENTS.md`, `docs/diagramas.md`, `docs/privacidade.md` etc.)
- [ ] O `CHANGELOG.md` recebeu uma entrada com a alteração
- [ ] Em mudanças visuais, as expectativas do `ACCESSIBILITY.md` foram seguidas

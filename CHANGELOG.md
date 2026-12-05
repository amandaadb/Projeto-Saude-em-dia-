# Registro de Alterações - MedControl

> Registro das mudanças notáveis do projeto, seguindo o padrão [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/).

## [2026-12-04]

### Adicionado
- Adiciona o link do vídeo do projeto no YouTube ao `README.md`.

### Alterado
- `backend/README.md`: removida a frase que dizia que o front-end não estava integrado.

## [2026-12-03]

### Adicionado
- `docs/screenshots/`: seis capturas de tela do aplicativo.
- `README.md`: seção de capturas de tela, espaço para o vídeo de demonstração no YouTube e link da versão web.

### Alterado
- `README.md`: situação do projeto atualizada com a integração do app à API e com as telas de login e cadastro; tabela de funcionalidades revisada; roadmap com os itens já entregues.
- `frontend/README.md`: modos de funcionamento (com API e com dados de teste), estrutura, fluxo de dados e limitações conhecidas atualizados.
- `docs/proposta.md`, `docs/diagramas.md`, `docs/prototipo.md`, `docs/privacidade.md`, `ACCESSIBILITY.md` e `SUPPORT.md`: removidas as referências ao app sem integração e sem as telas de login e cadastro.
- Wiki: `Home` com a situação atual do projeto.

## [2026-11-30]

### Adicionado
- Integração do app com a API (`feat(frontend)`).

### Corrigido
- Compatibilidade com o Expo SDK 58.

## [2026-11-29]

### Adicionado
- Tela de login no front-end (#57).

## [2026-11-28]

### Alterado
- `README.md`: situação do projeto, tabela de funcionalidades, tecnologias, roadmap e versão do Expo (SDK 58); restaurada a referência às imagens do protótipo; tela de login registrada como não implementada.
- `backend/README.md`: removidas a seção de novidades e as referências a arquivos que não existem no repositório; seção do banco reescrita para o `tables.sql` completo; endpoints de estoque e histórico atualizados; reenvio automático de SMS removido da descrição, pois não existe nesta versão.
- `frontend/README.md`: pendências da integração atualizadas (exclusão de medicamento e desconto de estoque já tratados no back-end; lembretes por SMS; ausência de tela de login).
- `docs/proposta.md`, `docs/diagramas.md` e `docs/prototipo.md`: lembretes por SMS (Twilio) como implementados no back-end, WhatsApp, notificações e agendas como planejados, desconto automático de estoque, modelo de dados com as tabelas de lembretes e `stock_limit`.
- `docs/privacidade.md`: lembretes por SMS e Twilio, registro de envios, resolvidas as pendências marcadas, revisão de 28/11/2026.
- `ACCESSIBILITY.md`, `COMPONENTS.md`, `SECURITY.md`, `SUPPORT.md` e `UI-UX.md`: lembretes por SMS no lugar do WhatsApp e tipografia secundária definida.
- `.github/PULL_REQUEST_TEMPLATE.md`: adicionados título padrão, issue relacionada, parte afetada, tipo `chore`, seção de privacidade, passos do banco (`tables.sql`, `models.py`, `types/api.ts`) e checklist do back-end e das credenciais da Twilio.
- `.github/ISSUE_TEMPLATE/`: modelos de bug, acessibilidade e sugestão reorganizados, com parte afetada, ambiente (Expo Go e API), aviso sobre os dados de teste e sobre dados reais; links relativos trocados por links absolutos; corrigido o nome da seção do roadmap.
- `.github/ISSUE_TEMPLATE/config.yml`: adicionado o link para o `SUPPORT.md`.
- Wiki: `Home` com a situação do projeto e o PDF do projeto de extensão; barra lateral com o link do repositório e do roadmap; rodapé com o link de privacidade.

## [2026-11-27]

### Adicionado
- Lembretes de dose e de estoque baixo por SMS (Twilio) no back-end, com consentimento próprio, rotas `/api/reminders` e agendador.

## [2026-11-12]

### Adicionado
- Documentação completa do projeto.

## [2026-11-05]

### Adicionado
- Script de validação de entrada no front-end, que aceita somente números e bloqueia letras, caracteres especiais e símbolos.
- Limite máximo de dígitos permitidos no campo.

## [2026-10-30]

### Alterado
- `docs/privacidade.md`: incluídos os lembretes por WhatsApp (número de telefone, consentimento próprio, texto genérico da mensagem), o compartilhamento com o provedor de WhatsApp e com o Google, e a integração com agendas, todos marcados como planejados.
- `docs/proposta.md`: canais de lembrete (WhatsApp, notificações do celular e agendas) e novos requisitos planejados, com a situação atualizada.
- `docs/diagramas.md`: arquitetura com WhatsApp e Google, e novo diagrama de sequência do lembrete (planejado).
- `README.md`, `backend/README.md` e `frontend/README.md`: situação, roadmap, variáveis de ambiente previstas e pendências dos lembretes.
- `ACCESSIBILITY.md` e `COMPONENTS.md`: limitação dos lembretes reescrita e aviso sobre o consentimento em Ajustes.
- `SECURITY.md` e `SUPPORT.md`: casos de lembretes e de tokens dos provedores.

## [2026-10-25]

### Adicionado
- Criado `backend/README.md`, com como rodar, variáveis de ambiente, endpoints e banco de dados.
- Seção "Divergências conhecidas" em `COMPONENTS.md` e seção "Testes realizados" em `ACCESSIBILITY.md`.
- Criado `.github/ISSUE_TEMPLATE/config.yml`.

### Alterado
- `UI-UX.md`: adicionadas a paleta oficial, as cores por função, a tipografia, o espaçamento, os estados visuais, a tabela de contraste e as pendências de design.
- `COMPONENTS.md`: catálogo refeito com os componentes reais do app (`AppButton`, `AppInput`, `MedicationCard`, `StatusBadge`, `StockStepper`, `SwitchRow`, `FilterChips`, `Section` e `Screen`).
- `ACCESSIBILITY.md`: limitações atualizadas conforme o código (lembretes inexistentes, larguras fixas, alvos pequenos, contraste, emojis) e checklist ampliado.
- `docs/diagramas.md`: refeito a partir de `tables.sql` e dos fluxos reais (status da dose calculado no app, registro por "Tomei" ou "Não tomei", sem desconto automático de estoque).
- `docs/proposta.md`: adicionadas a situação das funcionalidades e as regras de negócio; lembretes movidos para o planejado.
- `docs/privacidade.md`: incluídos telefone, data de nascimento e dados de saúde; esclarecidos o hash de senha (feito pela API) e a exclusão lógica da conta.
- `docs/prototipo.md`: adicionada a correspondência entre as telas do protótipo e as do app implementado.
- `README.md` e `frontend/README.md`: adicionadas a situação do projeto, a estrutura, variáveis de ambiente e pendências de integração.
- `CONTRIBUTING.md`: Pull Requests passam a sair da `develop`; adicionados lint, tipos e as regras de privacidade e de segredos no front-end.
- `SECURITY.md`, `SUPPORT.md` e `IGNORE.md`: ampliados.
- Wiki: Home e barra lateral com os links do front-end e do back-end.

## [2026-10-21]

### Alterado

- Padronização visual dos documentos: títulos de seção, tabelas, listas, avisos médicos e remoção de emojis;
- `README.md`, `frontend/README.md` e `CHANGELOG.md`: descrição em citação (`>`);
- `COMPONENTS.md`: adicionada a seção Componentes.

## [2026-10-20]

### Adicionado
- Criado `docs/privacidade.md`.

### Alterado
- `README.md`, wiki e barra lateral da wiki: adicionado o link para `docs/privacidade.md`.

## [2026-10-19]

### Adicionado
- Criado `docs/prototipo.md` com as telas do protótipo e o fluxo de navegação.

### Alterado
- `README.md`: galeria de telas reduzida a uma prévia, com link para `docs/prototipo.md`.
- `UI-UX.md`, wiki e barra lateral: adicionado o link para o protótipo.

## [2026-10-18]

### Alterado
- Wiki: barra lateral ampliada com todos os documentos, agrupados por assunto.
- Topics do repositório ajustados.

## [2026-10-17]

### Alterado
- `README.md`: telas do aplicativo reorganizadas em tabela, com as versões horizontais em seção recolhível.

## [2026-10-16]

### Adicionado
- Ativados o Private vulnerability reporting e os recursos do Advanced Security (Dependabot alerts, Secret scanning e Push protection).
- Adicionada a imagem de pré-visualização social (Social preview) do repositório, no tamanho 1280×640 px.

### Alterado
- `SECURITY.md`: relato privado de vulnerabilidades pelo GitHub incluído como canal recomendado, mantendo o e-mail como alternativa.
- Detalhes do repositório (About) atualizados, com nova descrição e inclusão dos topics.
- Configurações do repositório ajustadas em Settings, nas seções General, Pull Requests e Branches.

## [2026-10-15]

### Adicionado
- Criados `CODE_OF_CONDUCT.md`, `CONTRIBUTING.md` e `ACCESSIBILITY.md`.
- Criados os templates de Pull Request (`.github/PULL_REQUEST_TEMPLATE.md`) e de issue (`.github/ISSUE_TEMPLATE/bug_report.md`, `feature_request.md` e `accessibility_issue.md`).
- Criada a página inicial (`Home`) da wiki, com links para a documentação do repositório.

### Alterado
- `README.md`: adicionados os links para `CODE_OF_CONDUCT.md`, `CONTRIBUTING.md`, `ACCESSIBILITY.md` e para a wiki.
- `CONTRIBUTING.md`: adicionada a referência ao `ACCESSIBILITY.md` na seção de Front-end e ao modelo de Pull Request na seção de Pull Requests.

## [2026-10-14]

### Adicionado
- Criado `docs/diagramas.md` com fluxogramas e diagramas UML.

## [2026-10-13]

### Alterado
- `README.md`: adicionada a seção de Melhorias Futuras (Roadmap).

## [2026-10-06]

### Adicionado
- Criada a branch de desenvolvimento `develop`.

## [2026-10-05]

### Adicionado
- Criado `docs/proposta.md`.

## [2026-09-30]

### Alterado
- `.gitignore`, `LICENSE`, `IGNORE.md` e `LICENSED.md`: padronização visual.

## [2026-09-29]

### Adicionado
- Criados `.gitignore`, `LICENSE`, `IGNORE.md` e `LICENSED.md`.

### Alterado
- `README.md`: adicionados os links para `IGNORE.md` e `LICENSED.md`.

## [2026-09-22]

### Alterado
- `README.md`: adicionadas mais informações gerais do projeto.

## [2026-09-18]

### Alterado
- `README.md`: adicionada a parte que faltava dos protótipos das telas do aplicativo.

## [2026-09-16]

### Adicionado
- Inserido o protótipo de logo do MedControl em `UI-UX.md`.

### Alterado
- `README.md`: adicionada parte dos protótipos das telas do aplicativo.

## [2026-09-14]

### Alterado
- `README.md` e `CHANGELOG.md`: padronização visual.

## [2026-09-13]

### Adicionado
- Criado `SECURITY.md`.

### Alterado
- `UI-UX.md`, `SUPPORT.md` e `COMPONENTS.md`: padronização visual.

## [2026-09-12]

### Alterado
- `README.md`: adicionadas mais informações gerais do projeto, incluindo as funções dos membros da equipe e o copyright.

## [2026-09-11]

### Adicionado
- Criados `UI-UX.md`, `COMPONENTS.md` e `SUPPORT.md`.

### Alterado
- `README.md`: adicionadas mais informações gerais do projeto, incluindo os membros da equipe e seus RAs.

## [2026-09-10]

### Alterado
- `README.md`: adicionadas informações gerais e detalhadas sobre o projeto, abrangendo as telas do sistema, as funcionalidades principais, as diretrizes de acessibilidade e o fluxo de navegação do usuário.

## [2026-09-09]

### Alterado
- `README.md`: adicionadas informações gerais do projeto.

## [2026-09-07]

### Adicionado
- Adicionada a rota de medicamentos (cadastro, atualização, exclusão e listagem).

### Alterado
- Estrutura do banco de dados atualizada.

### Corrigido
- Cadastro de usuários (atualização e exclusão).
- Ajuste para a conta permanecer logada.

## [2026-09-04]

### Adicionado
- Estrutura inicial do backend com FastAPI, autenticação JWT e integração com Supabase.

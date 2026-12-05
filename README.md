# Leia-me - MedControl

> O **MedControl** é um aplicativo que ajuda os usuários a organizar medicamentos, horários e tratamentos, reduzindo o risco de esquecimentos ou de uso fora do horário recomendado.

<img width="1254" height="1254" alt="Logo do MedControl" src="https://github.com/user-attachments/assets/2dbb2cc5-7597-4df6-a664-2821c9ec5589" />

## Vídeo de demonstração

<!-- Quando o vídeo estiver pronto, troque "em breve" por: [Assistir no YouTube](COLE_AQUI_O_LINK) -->
▶️ **Vídeo no YouTube:** https://www.youtube.com/watch?v=twu4OXCCBE4

## Acesse o aplicativo

🌐 **Versão web:** [projetosaudeemdia.expo.app](https://projetosaudeemdia.expo.app)

Documentação relacionada: [Proposta](./docs/proposta.md) · [Diagramas](./docs/diagramas.md) · [Protótipo](./docs/prototipo.md) · [UI/UX](./UI-UX.md) · [Componentes](./COMPONENTS.md) · [Acessibilidade](./ACCESSIBILITY.md) · [Front-end](./frontend/README.md) · [Back-end](./backend/README.md) · [Changelog](./CHANGELOG.md) · [Suporte](./SUPPORT.md) · [Segurança](./SECURITY.md) · [Privacidade](./docs/privacidade.md) · [Código de Conduta](./CODE_OF_CONDUCT.md) · [Contribuindo](./CONTRIBUTING.md) · [Licença](./LICENSE) · [Licenciados](./LICENSED.md) · [Ignorados](./IGNORE.md) · [Wiki](https://github.com/amandaadb/Projeto-Saude-em-dia-/wiki)

> **Sobre o nome:** o produto se chama **MedControl**. O nome do repositório e o título da API ("Saúde em Dia") vêm de uma fase anterior do projeto.

---

## Problema

Pessoas em tratamento contínuo, principalmente idosos e pacientes com várias medicações, esquecem horários, tomam doses em duplicidade ou deixam o estoque acabar. Cuidadores têm dificuldade de acompanhar essa rotina.

A validação do problema foi feita pela equipe na fase de requisitos do projeto de extensão. Mais detalhes na [Proposta](./docs/proposta.md).

## Solução

Aplicativo que organiza medicamentos e horários, mostra a cada dia o que precisa ser tomado e registra o histórico de doses, reduzindo esquecimentos e uso fora do horário. O app também controla o estoque e avisa quando um medicamento está acabando.

Os lembretes por SMS já existem no back-end. Os lembretes por WhatsApp, as notificações do celular e a integração com agendas estão no [roadmap](#melhorias-futuras-roadmap).

## Impacto social

O MedControl busca dar mais autonomia e segurança a quem depende de medicação todos os dias:

- **Adesão ao tratamento:** a rotina de doses fica visível e registrada, o que ajuda a evitar esquecimentos;
- **Segurança:** o registro de doses ajuda a evitar duplicidade e uso fora do horário;
- **Apoio a familiares e cuidadores:** o acompanhamento do histórico facilita a conversa sobre o tratamento (o modo cuidador está no roadmap);
- **Acessibilidade e privacidade:** a equipe documenta os compromissos e as limitações em [ACCESSIBILITY.md](./ACCESSIBILITY.md) e em [docs/privacidade.md](./docs/privacidade.md), em linha com a LGPD.

Trata-se de um potencial de impacto: nesta entrega acadêmica ainda não houve medição com usuários reais.

## Situação do projeto

**Status:** primeira entrega concluída, com back-end completo, aplicativo com todas as telas do MVP e integração entre os dois. A evolução está no [roadmap](#melhorias-futuras-roadmap).

O projeto é acadêmico. A **primeira entrega** reúne um **back-end completo** (API em FastAPI), um **aplicativo com todas as telas do MVP** e a **integração entre os dois**: o app já permite criar conta, entrar e gerenciar medicamentos, horários, doses, histórico, estoque e perfil, tudo salvo pela API.

O app tem dois modos de funcionamento:

- **Com API:** quando a variável `EXPO_PUBLIC_API_URL` está definida, o app usa a API de verdade e exige login;
- **Com dados de teste:** sem essa variável, o app usa dados fictícios (`frontend/src/mocks/`), sem login. Serve para demonstrações sem servidor. Nesse modo, as alterações se perdem ao fechar o app.

| Funcionalidade | Back-end | Front-end | Integrado |
| :--- | :--- | :--- | :--- |
| Cadastro e login | Sim | Sim (telas de login e cadastro) | Sim |
| Perfil e dados de saúde | Sim | Sim (Ajustes) | Sim |
| Medicamentos (cadastrar, editar, excluir) | Sim | Sim | Sim |
| Horários dos medicamentos (rotinas) | Sim | Sim | Sim |
| Registro de dose (tomei / não tomei) e histórico | Sim | Sim | Sim |
| Estoque | Sim (limite por medicamento e desconto automático ao registrar dose tomada) | Sim (ajuste com + e −; selo de estoque baixo com o limite de cada medicamento, padrão 5) | Sim |
| Lembrete de dose dentro do app | Não se aplica | Simulação na tela Hoje, com "Tomei", "Lembrar depois" e "Não tomei" (não é notificação do celular) | Parcial (o registro de "Tomei" e "Não tomei" é salvo na API; o adiamento não) |
| Recuperação de senha | Não | Não (o link "Esqueci minha senha" ainda não tem ação) | Não |
| Exclusão de conta | Sim (exclusão lógica) | Parcial (hoje só encerra a sessão) | Não |
| Lembretes por SMS (dose e estoque baixo) | Sim (Twilio, com consentimento próprio) | Não (o interruptor em Ajustes não tem efeito) | Não |
| Lembretes por WhatsApp | Não | Não | Não |
| Notificações do celular | Não | Não | Não |
| Integração com Google Agenda e calendário do celular | Não | Não | Não |

Observações importantes:

- Ao registrar uma dose como **tomada**, o back-end desconta o estoque automaticamente, e o app mostra o valor atualizado pela API. No modo de dados de teste, o estoque só muda pelos botões + e −;
- Os lembretes por **SMS** existem apenas no back-end (Twilio). Dependem de configuração do servidor e de uma conta Twilio, e a ativação é feita pela API (`PUT /api/reminders`), porque o aplicativo ainda não tem tela para isso. Veja [backend/README.md](./backend/README.md);
- As preferências de notificação em Ajustes ficam só no aparelho e **ainda não têm efeito**;
- A sessão não é guardada no aparelho: ao fechar ou recarregar o app, é preciso entrar de novo;
- Lembretes por WhatsApp, notificações do celular e integração com agendas estão no roadmap e **não existem** na versão atual;
- Consultas e receitas, Recompensas e Modo Cuidador estão fora do MVP.

## Tecnologias

| Camada | Tecnologias |
| :--- | :--- |
| Front-end | React Native, Expo (SDK 58), Expo Router, TypeScript |
| Back-end | Python, FastAPI, autenticação JWT, bcrypt |
| Banco de dados | Supabase (PostgreSQL) |
| Lembretes | SMS via Twilio (implementado no back-end); notificações do celular, WhatsApp e Google Agenda (planejados) |

## Estrutura do repositório

```text
.
├── backend/      API em FastAPI e script do banco (tables.sql)
├── frontend/     Aplicativo React Native + Expo
├── docs/         Proposta, diagramas, protótipo, privacidade, capturas de tela e documentação do projeto de extensão (PDF)
├── .github/      Modelos de issue e de Pull Request
└── *.md          Documentos do projeto (acessibilidade, UI/UX etc.)
```

## Como rodar

O jeito mais rápido de conhecer o app é a [versão web](https://projetosaudeemdia.expo.app). Para rodar no seu computador, siga os passos abaixo.

### Pré-requisitos

- [Node.js LTS](https://nodejs.org), para o front-end;
- Python 3, para o back-end;
- Aplicativo **Expo Go** no celular (opcional; também dá para abrir no navegador);
- Uma conta no Supabase, para o banco de dados (só no modo com API).

### 1. Back-end (API)

```bash
cd backend
python -m venv .venv
source .venv/bin/activate        # no Windows: .venv\Scripts\activate
pip install -r requirements.txt
# Crie o arquivo .env (modelo e variáveis em backend/README.md)
python main.py                   # ou: uvicorn main:app --reload
```

Antes de subir a API, crie o banco: no editor SQL do Supabase, execute o arquivo `backend/tables.sql` inteiro, uma única vez. Com a API no ar, a documentação interativa (Swagger) fica em `http://localhost:8000/docs`.

### 2. Front-end (aplicativo)

```bash
cd frontend
npm install
npx expo start                   # mostra um QR code; leia com o Expo Go
```

- **Com a API:** crie o arquivo `frontend/.env.local` com `EXPO_PUBLIC_API_URL=http://SEU_IP:8000`. No celular físico, use o IP do computador que roda o back-end (os dois na mesma rede Wi-Fi), e não `localhost`;
- **Sem a API:** não defina a variável. O app abre com dados de teste e sem login, e não precisa do back-end.

Detalhes: [frontend/README.md](./frontend/README.md) e [backend/README.md](./backend/README.md).

## Como usar

1. **Crie sua conta e entre** (no modo com API). No modo de dados de teste, o app abre direto;
2. Na aba **Medicamentos**, toque em "Adicionar medicamento" e preencha os dados e os horários;
3. Na aba **Hoje**, veja as doses do dia. No horário, o app mostra o lembrete com os botões "Tomei", "Lembrar depois" e "Não tomei";
4. Ajuste o **estoque** com os botões + e − na lista de medicamentos. O app avisa quando o estoque está baixo;
5. Consulte as doses registradas na aba **Histórico**, com filtro por tomadas e não tomadas;
6. Em **Ajustes**, edite o perfil, os dados de saúde e a conta, ou saia do app.

## Equipe

| RA | Integrante | GitHub |
| :--- | :--- | :--- |
| `3024104773` | Amanda Dias Barreto | [@amandaadb](https://github.com/amandaadb) |
| `3024100161` | Daniela Rosa | [@Mrsdanielar](https://github.com/Mrsdanielar) |
| `3024103168` | Gabriel Cruz Sanchez | [@gabrielcruzsz](https://github.com/gabrielcruzsz) |
| `3024105062` | Guilherme Alves Galeano | [@Guigalean006](https://github.com/Guigalean006) |
| `3024103605` | Luana Marcelino Andrade | [@Luana-Andrad](https://github.com/Luana-Andrad) |
| `3024107159` | Lucas Gomes Barboza | [@oLucasGBo](https://github.com/oLucasGBo) |
| `3024106574` | Renan Abreu Cerqueira de Lima | [@RenanAbreuC](https://github.com/RenanAbreuC) |

## Responsabilidades

### Gestão e análise — *Amanda*

- Organização do cronograma e das entregas;
- Acompanhamento das tarefas da equipe;
- Levantamento de requisitos;
- Definição de objetivos, público-alvo e regras de negócio;
- Recebimento dos relatos de usuários (suporte, acessibilidade e privacidade).

### UX/UI, protótipo e GitHub — *Gabriel*

- Criação da identidade visual (cores, fontes e componentes);
- Prototipação das telas e do fluxo de navegação;
- Acessibilidade de design (contraste, tamanhos e estados visuais);
- Organização do repositório e da documentação no GitHub.

### Front-end e telas — *Daniela e Luana*

- Desenvolvimento e estilização das telas;
- Implementação da responsividade e da acessibilidade visual;
- Configuração das rotas de navegação;
- Integração com os endpoints da API fornecida pelo back-end.

### Back-end e banco de dados — *Lucas e Renan*

- Modelagem do banco de dados;
- Criação de tabelas e entidades;
- Implementação do CRUD;
- Autenticação e regras de acesso;
- Disponibilização dos endpoints da API para o front-end.

### Testes e documentação — *Guilherme*

- Criação e execução de casos de teste;
- Registro e acompanhamento de bugs;
- Elaboração da documentação técnica;
- Criação dos diagramas UML.

## Para quem este aplicativo é voltado?

O MedControl é voltado para o público geral, com foco na gestão da saúde e no acompanhamento de tratamentos contínuos. Público-alvo principal:

- **Pacientes em tratamento:** pessoas que usam medicamentos todos os dias ou têm condições de saúde que exigem acompanhamento contínuo;
- **Familiares e cuidadores:** pessoas responsáveis por organizar e acompanhar a rotina de medicação de entes queridos ou de pacientes sob seus cuidados (o vínculo entre contas ainda é uma funcionalidade planejada).

## Telas do aplicativo

O aplicativo tem login, cadastro, quatro abas e um formulário:

| Tela | O que faz |
| :--- | :--- |
| Login e cadastro | Entrada na conta e criação de uma nova conta (no modo com API) |
| Hoje | Próximas doses do dia, com status, lembrete na tela e registro de "Tomei" ou "Não tomei" |
| Medicamentos | Lista, ajuste de estoque e acesso ao formulário |
| Formulário de medicamento | Cadastro, edição e exclusão, com horários |
| Histórico | Doses registradas, agrupadas por dia, com filtro |
| Ajustes | Perfil, dados de saúde, conta, preferências de notificação, sair e excluir conta |

### Capturas de tela

As capturas abaixo vêm do aplicativo implementado, nos modos claro e escuro.

<table>
  <tr>
    <td align="center" valign="top">
      <img src="./docs/screenshots/01-hoje-lembrete-de-dose.jpg" alt="Tela Hoje com o lembrete 'Hora do remédio' e os botões Tomei, Lembrar depois e Não tomei" width="240" /><br />
      <sub><b>Hoje:</b> lembrete de dose</sub>
    </td>
    <td align="center" valign="top">
      <img src="./docs/screenshots/02-medicamentos.jpg" alt="Tela Medicamentos com a lista de remédios e o controle de estoque" width="240" /><br />
      <sub><b>Medicamentos:</b> lista e estoque</sub>
    </td>
    <td align="center" valign="top">
      <img src="./docs/screenshots/03-historico.jpg" alt="Tela Histórico com doses tomadas e não tomadas, agrupadas por dia" width="240" /><br />
      <sub><b>Histórico:</b> doses por dia, com filtro</sub>
    </td>
  </tr>
  <tr>
    <td align="center" valign="top">
      <img src="./docs/screenshots/04-ajustes-perfil.jpg" alt="Tela Ajustes com o perfil e os dados de saúde" width="240" /><br />
      <sub><b>Ajustes:</b> perfil e dados de saúde</sub>
    </td>
    <td align="center" valign="top">
      <img src="./docs/screenshots/05-ajustes-conta-notificacoes.jpg" alt="Tela Ajustes com os dados da conta e as preferências de notificação" width="240" /><br />
      <sub><b>Ajustes:</b> conta e notificações</sub>
    </td>
    <td align="center" valign="top">
      <img src="./docs/screenshots/06-ajustes-sair-excluir-conta.jpg" alt="Tela Ajustes no modo escuro com os botões Sair e Excluir conta" width="240" /><br />
      <sub><b>Ajustes:</b> sair e excluir conta (modo escuro)</sub>
    </td>
  </tr>
</table>

O **protótipo visual**, que pode diferir do app implementado, está em [docs/prototipo.md](./docs/prototipo.md).

## Melhorias futuras (roadmap)

O **MedControl** foi desenvolvido para facilitar a organização de medicamentos e o acompanhamento de tratamentos contínuos. Nas próximas versões, planejamos ampliar suas funcionalidades, acessibilidade, segurança e praticidade, com foco em **suporte familiar**, **automação** e **facilidade de uso**.

**Já entregue**

- [x] **Integração do app com a API**, com dados de teste como modo alternativo de demonstração.
- [x] **Telas de login e cadastro** no aplicativo.
- [x] **Desconto automático de estoque** ao registrar dose tomada (feito pela API).

**Próximos passos**

- [ ] **Aceite da política de privacidade** na tela de cadastro.
- [ ] **Recuperação de senha:** hoje o link "Esqueci minha senha" ainda não tem ação.
- [ ] **Exclusão de conta pelo app**, ligada à API (hoje o botão só encerra a sessão).
- [ ] **Manter a sessão** ao fechar e reabrir o app.
- [ ] **Tela de lembretes por SMS no aplicativo:** informar o número, dar o consentimento e desativar (o back-end já está pronto).
- [ ] **Lembretes de dose por WhatsApp:** mensagem no horário da dose, com consentimento próprio e opção de desativar.
- [ ] **Notificações do celular:** avisos gerados pelo aparelho, com opção de vibração e de adiar.
- [ ] **Integração com Google Agenda e calendário do celular:** criar os horários dos medicamentos na agenda, mediante autorização.
- [ ] **Alertas inteligentes:** aviso de doses atrasadas pelos canais acima.
- [ ] **Limite de estoque baixo configurável pela tela** (hoje o app usa o limite do medicamento, padrão 5, mas não permite editá-lo).
- [ ] **Modo Cuidador:** vínculo entre contas, sempre mediante autorização do usuário.
- [ ] **Gestão de consultas e receitas:** registro, com lembretes de retorno e renovação.
- [ ] **Cadastro facilitado de medicamentos:** código de barras, QR Code ou OCR.
- [ ] **Relatórios e estatísticas:** gráficos de adesão e exportação do histórico em PDF.
- [ ] **Acessibilidade aprimorada:** ajuste de fonte, alto contraste, leitor de tela e navegação simplificada (veja [ACCESSIBILITY.md](./ACCESSIBILITY.md)).
- [ ] **Segurança e privacidade:** autenticação em dois fatores e controles de compartilhamento, em conformidade com a LGPD.
- [ ] **Modo offline-first:** funcionamento sem internet, com sincronização automática.
- [ ] **Testes automatizados:** testes unitários e de interface.

> As melhorias serão avaliadas conforme a viabilidade técnica, as necessidades dos usuários e a evolução do projeto. As funcionalidades marcadas como pendentes são possibilidades futuras e **não estão implementadas** na versão atual.

## Referências

Documentação oficial das tecnologias e normas relacionadas ao projeto:

1. [Expo](https://docs.expo.dev): ambiente e execução do aplicativo;
2. [FastAPI](https://fastapi.tiangolo.com): API do back-end;
3. [Supabase](https://supabase.com/docs): banco de dados PostgreSQL;
4. [Twilio: SMS de teste](https://www.twilio.com/docs/usage/trials/try-out-sms): lembretes por SMS;
5. [Lei Geral de Proteção de Dados (Lei nº 13.709/2018)](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm): tratamento de dados pessoais e de saúde.

---

> O MedControl é uma ferramenta de organização e **não substitui orientação médica**. Consulte sempre um profissional de saúde sobre seu tratamento.

---

© 2026 MedControl. Todos os direitos reservados.

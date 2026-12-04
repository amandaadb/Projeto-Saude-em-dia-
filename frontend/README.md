# Front-end - MedControl

> Aplicativo móvel do MedControl, desenvolvido em **React Native + Expo (SDK 58)** com **Expo Router**. O app está integrado à API do `backend/` e também funciona com **dados de teste** (`src/mocks/`), para demonstrações sem servidor.

Documentação relacionada: [Leia-me principal](../README.md) · [Back-end](../backend/README.md) · [UI/UX](../UI-UX.md) · [Componentes](../COMPONENTS.md) · [Acessibilidade](../ACCESSIBILITY.md) · [Protótipo](../docs/prototipo.md) · [Changelog](../CHANGELOG.md) · [Contribuindo](../CONTRIBUTING.md)

---

## Tecnologias

| Tecnologia | Uso |
| :--- | :--- |
| **React Native** | Desenvolvimento do aplicativo móvel |
| **Expo (SDK 58)** | Ambiente de desenvolvimento e execução |
| **Expo Router** | Navegação baseada em arquivos (rotas) |
| **TypeScript** | Tipagem dos dados, espelhando `backend/models.py` |
| **Inter e Nunito Sans** | Fontes (via `@expo-google-fonts`) |

## Como rodar?

### Pré-requisitos

- [Node.js LTS](https://nodejs.org) instalado no computador;
- Aplicativo **Expo Go** instalado no celular (ou um navegador, para a versão web);
- Para usar a API: o back-end ligado (veja [backend/README.md](../backend/README.md)).

### Passo a passo

```bash
cd frontend
npm install        # baixa as dependências (cria a pasta node_modules)
npx expo start     # exibe um QR code no terminal
```

Abra o **Expo Go** no celular e leia o QR code.

> **Atenção:** o computador e o celular precisam estar conectados à **mesma rede Wi-Fi**.

### Scripts disponíveis

| Comando | O que faz |
| :--- | :--- |
| `npm start` | Inicia o servidor de desenvolvimento |
| `npm run android` | Abre no Android |
| `npm run ios` | Abre no iOS |
| `npm run web` | Abre no navegador |
| `npm run lint` | Verifica o código com o lint do Expo |
| `npx tsc --noEmit` | Verifica os tipos do TypeScript |

## Modos de funcionamento

| Modo | Quando | O que acontece |
| :--- | :--- | :--- |
| **Com API** | `EXPO_PUBLIC_API_URL` definida | Login obrigatório. Os dados são lidos e gravados na API |
| **Dados de teste** | `EXPO_PUBLIC_API_URL` ausente | Sem login. Os dados vêm de `src/mocks/` e ficam só na memória: **ao fechar o app, as alterações se perdem** |

## Variáveis de ambiente

| Variável | Para que serve | Padrão |
| :--- | :--- | :--- |
| `EXPO_PUBLIC_API_URL` | Endereço da API. Se ficar vazia, o app usa os dados de teste | vazio (modo de dados de teste) |

No celular físico, `localhost` é o próprio celular. Use o IP do computador que roda o back-end, por exemplo `http://192.168.0.10:8000`. Crie um arquivo `.env.local` (ignorado pelo Git) com essa variável. Nunca coloque chaves secretas (como a service key do Supabase) no front-end: tudo que começa com `EXPO_PUBLIC_` fica visível no aplicativo.

## Estrutura do projeto

```text
src/
├── app/          rotas (Expo Router): 4 abas + formulário de medicamento
├── screens/      telas (Login, Cadastro, Hoje, Medicamentos, Formulário, Histórico, Ajustes)
├── components/   componentes reutilizáveis (veja COMPONENTS.md)
├── store/        estado compartilhado entre as telas (MedStore)
├── services/     cliente da API (services/api.ts)
├── theme/        paleta e tipografia oficiais (UI-UX.md)
├── types/        tipos espelhando backend/models.py
├── utils/        cálculo de status das doses, formatação e mensagens
└── mocks/        dados de teste
```

## Como os dados fluem

1. As telas leem e alteram os dados pelo `MedStore` (`useMedStore()`), a única fonte de estado do app;
2. No **modo com API**, cada função do `MedStore` chama `services/api.ts`, que envia a requisição com o token JWT. Depois de gravar, o `MedStore` recarrega os dados da API (por exemplo, o estoque após registrar uma dose);
3. No **modo de dados de teste**, o `MedStore` guarda tudo na memória, a partir de `mocks/data`;
4. As telas não sabem qual modo está ativo: chamam as mesmas funções.

## Estados visuais

| Estado | Origem |
| :--- | :--- |
| **Tomado** | `history.fl_taken = true` |
| **Não tomado** | `history.fl_taken = false` |
| **Pendente** | Rotina de hoje **sem** registro em `history` (calculado no front-end, em `utils/doses.ts`) |
| **Estoque baixo** | `stock` menor ou igual ao `stock_limit` do medicamento (padrão: 5), com o alerta ligado (`notification_enabled`) |

## Telas

| Tela | Arquivo | Observação |
| :--- | :--- | :--- |
| Login | `screens/LoginScreen.tsx` | Entrada na conta (modo com API) |
| Cadastro | `screens/RegisterScreen.tsx` | Nome, e-mail, telefone, data de nascimento e senha |
| Hoje | `screens/TodayScreen.tsx` | Resumo, próxima dose, lembrete na tela e registro de dose |
| Medicamentos | `screens/MedicinesScreen.tsx` | Lista e ajuste de estoque |
| Formulário | `screens/MedicineFormScreen.tsx` | Cadastro, edição, exclusão e horários |
| Histórico | `screens/HistoryScreen.tsx` | Agrupado por dia, com filtro |
| Ajustes | `screens/SettingsScreen.tsx` | Perfil, conta, notificações, sair e excluir conta |

## Limitações conhecidas

- A **sessão não é guardada**: o token fica só na memória, então ao fechar ou recarregar o app é preciso entrar de novo;
- O link **"Esqueci minha senha"** aparece na tela de login, mas ainda não tem ação, e o back-end não tem rota de recuperação de senha;
- A **exclusão de conta** em Ajustes hoje apenas encerra a sessão. O cliente da API já tem a função `deleteAccount` (exclusão lógica no back-end), mas a tela ainda não a chama;
- O **lembrete de dose** da tela Hoje é uma simulação dentro do app: aparece uma vez por sessão, pouco depois de abrir a tela, e "Lembrar depois" avisa de novo em 10 segundos. O adiamento não é salvo na API, que só guarda "tomou" ou "não tomou";
- As **preferências de notificação** em Ajustes ficam só no aparelho e **não têm efeito**: o app não envia notificações. O back-end já tem lembretes por **SMS** (`GET`, `PUT` e `DELETE` em `/api/reminders`), mas o app ainda não tem tela para pedir o número e o consentimento, e `services/api.ts` ainda não tem essas chamadas;
- O **limite de estoque baixo** de cada medicamento vem da API (padrão 5), mas ainda não pode ser editado pela tela;
- O back-end aceita registrar a **mesma dose duas vezes**; o app impede isso (só dose pendente pode ser registrada);
- O filtro por `days_of_week` ainda não existe (`TODO` em `utils/doses.ts`), porque o formato dos valores não foi definido;
- As notificações do celular e a integração com Google Agenda e com o calendário do aparelho são etapas futuras e ainda não têm biblioteca instalada nem permissões configuradas.

## Acessibilidade

Antes de abrir um Pull Request com mudança visual, siga o checklist de [ACCESSIBILITY.md](../ACCESSIBILITY.md). As divergências já conhecidas entre o app e as regras do projeto estão em [COMPONENTS.md](../COMPONENTS.md#divergências-conhecidas).

---

> O MedControl é uma ferramenta de organização e **não substitui orientação médica**.

---

© 2026 MedControl. Todos os direitos reservados.

# Diagramas - MedControl

> Fluxogramas e diagramas que descrevem o funcionamento, a arquitetura e os dados do aplicativo, conforme o código atual.

A fonte do modelo de dados é o `backend/tables.sql`. Se o banco mudar, atualize este documento no mesmo Pull Request.

## Arquitetura

Situação atual: o app está integrado à API (com dados de teste como modo alternativo de demonstração). O back-end também envia lembretes por SMS pela Twilio.

```mermaid
flowchart LR
    T["Telas<br/>(Login, Cadastro, Hoje, Medicamentos, Histórico, Ajustes)"] --> S["MedStore<br/>(estado do app)"]
    S -->|"modo com API"| C["Cliente da API<br/>(services/api.ts)"]
    S -.->|"modo de demonstração"| M["Dados de teste<br/>(mocks)"]
    C -->|"HTTP + JWT"| B["API FastAPI"]
    B --> D[("Supabase<br/>PostgreSQL")]
    B -->|"lembretes por SMS"| W["Twilio"]
    W --> U(["SMS do usuário"])
    B -.->|"planejado: WhatsApp"| WA["Provedor de WhatsApp"]
    B -.->|"planejado: agenda"| G["Google Agenda"]
    S -.->|"planejado"| N["Notificações e calendário do celular"]
```

A linha tracejada para os dados de teste é o modo de demonstração, usado quando `EXPO_PUBLIC_API_URL` não está definida. As demais linhas tracejadas ainda **não estão ligadas**. Os lembretes por SMS partem do servidor e já funcionam no back-end; o WhatsApp e a agenda são planejados, e as notificações e o calendário do celular serão tratados no próprio aparelho.

## Casos de uso

```mermaid
flowchart LR
    U(["Usuário"])

    subgraph MedControl
        UC1(["Criar conta e fazer login"])
        UC2(["Gerenciar medicamentos e horários"])
        UC3(["Ver as doses do dia"])
        UC4(["Registrar dose"])
        UC5(["Consultar histórico"])
        UC6(["Ajustar estoque"])
        UC7(["Editar perfil e dados de saúde"])
        UC8(["Excluir conta"])
    end

    U --> UC1
    U --> UC2
    U --> UC3
    U --> UC4
    U --> UC5
    U --> UC6
    U --> UC7
    U --> UC8
```

No aplicativo, "Excluir conta" hoje apenas encerra a sessão. A exclusão lógica já existe no back-end, mas a tela ainda não a chama.

## Fluxograma: cadastro e login

Fluxo usado pelas telas de login e cadastro do aplicativo (no modo com API). A recuperação de senha ainda não existe.

```mermaid
flowchart TD
    A([Início]) --> B{Possui conta?}
    B -- Não --> C[Informar dados do cadastro]
    C --> D{E-mail já cadastrado?}
    D -- Sim --> E[Exibir erro]
    E --> C
    D -- Não --> F[Criar conta e gerar token JWT]
    B -- Sim --> G[Informar e-mail e senha]
    G --> H{Credenciais corretas?}
    H -- Não --> I[Exibir erro]
    I --> G
    H -- Sim --> F
    F --> J([Tela inicial])
```

## Fluxograma: status da dose

O status de cada dose de hoje é calculado no app. O banco só guarda o que **aconteceu** (histórico).

```mermaid
flowchart TD
    A[Rotina ativa de um medicamento ativo] --> B{Existe registro<br/>dessa rotina hoje?}
    B -- Não --> C[Pendente]
    B -- Sim --> D{Foi tomada?}
    D -- Sim --> E[Tomada]
    D -- Não --> F[Não tomada]
```

## Fluxograma: registro de dose

```mermaid
flowchart TD
    A([Aba Hoje]) --> B{Status da dose}
    B -- "Tomada ou não tomada" --> C[Nada acontece]
    B -- Pendente --> D[Lembrete aparece ou usuário toca na dose]
    D --> E{Escolha no lembrete}
    E -- Fechar --> A
    E -- "Lembrar depois" --> K["Avisa de novo em 10 segundos<br/>(não é salvo no banco)"]
    K --> D
    E -- "Tomei" --> F[Registrar como tomada]
    E -- "Não tomei" --> G[Registrar como não tomada]
    F --> H[Aparece no Histórico]
    G --> H
```

Com a API, registrar uma dose como **tomada** desconta o estoque automaticamente, pelo back-end, e o app recarrega o valor atualizado. No modo de dados de teste, o estoque só muda pelos botões de + e - em Medicamentos. O lembrete é uma simulação dentro do app, e não uma notificação do celular. Os lembretes por SMS existem apenas no back-end; WhatsApp, notificações do celular e agendas ainda não existem.

## Fluxograma: gestão de medicamentos

```mermaid
flowchart TD
    A([Aba Medicamentos]) --> B{Ação desejada}
    B -- Adicionar --> C[Preencher formulário e horários]
    C --> D[Cadastrar medicamento e uma rotina por horário]
    B -- "Tocar no card" --> E[Editar dados e horários]
    E --> F[Salvar alterações]
    E --> G{Excluir?}
    G -- Sim --> H[Confirmar]
    H --> I[Desativar medicamento e suas rotinas]
    B -- "+ ou -" --> J[Ajustar estoque]
    D --> A
    F --> A
    I --> A
    J --> A
```

## Diagrama de sequência: login

```mermaid
sequenceDiagram
    actor U as Usuário
    participant App as Aplicativo
    participant API as API FastAPI
    participant DB as Supabase

    U->>App: Informa e-mail e senha
    App->>API: POST /api/auth/login
    API->>DB: Busca usuário ativo pelo e-mail
    DB-->>API: Dados do usuário
    alt Credenciais válidas
        API-->>App: Token JWT (7 dias)
        App-->>U: Acesso liberado
    else Credenciais inválidas
        API-->>App: Erro 401
        App-->>U: Exibe mensagem de erro
    end
```

## Diagrama de sequência: registro de dose

Sequência do registro de dose com o app integrado à API.

```mermaid
sequenceDiagram
    actor U as Usuário
    participant App as Aplicativo
    participant API as API FastAPI
    participant DB as Supabase

    U->>App: Toca na dose pendente e escolhe Tomei ou Não tomei
    App->>API: POST /api/history (routine_id, fl_taken)
    API->>DB: Confere se a rotina é do usuário
    alt Rotina encontrada
        API->>DB: Grava no histórico e, se tomada, desconta o estoque
        API-->>App: Registro criado
        App-->>U: Dose passa a Tomada ou Não tomada
    else Rotina não encontrada
        API-->>App: Erro 404
        App-->>U: Exibe mensagem de erro
    end
```

## Diagrama de sequência: lembrete por SMS

Implementado no back-end (`reminders.py`). O agendador roda a cada minuto quando `REMINDERS_ENABLED=True`.

```mermaid
sequenceDiagram
    participant AG as Agendador (servidor)
    participant API as API FastAPI
    participant DB as Supabase
    participant TW as Twilio
    actor U as Usuário

    AG->>API: Verifica rotinas que vencem agora
    API->>DB: Busca rotinas ativas de usuários com lembrete ativado
    DB-->>API: Rotinas e números de telefone
    loop Para cada dose no horário (até 15 minutos de atraso)
        API->>DB: Reserva a ocorrência (evita envio duplicado)
        API->>DB: Confere de novo o consentimento
        API->>TW: Envia mensagem genérica ao número
        TW-->>API: Aceita (identificador) ou erro
        API->>DB: Registra a situação da tentativa
        TW-->>U: "MedControl: voce tem um lembrete..."
    end
    U->>API: Registra "Tomei" ou "Não tomei" no app
    API->>DB: Grava no histórico
```

O lembrete **não registra** a dose: quem registra é a pessoa, no app. A mensagem não cita o nome do medicamento (veja [privacidade.md](./privacidade.md)). O mesmo fluxo vale para o aviso de estoque baixo, que é reservado uma vez por ciclo. "Aceita" significa que a Twilio recebeu o pedido, e não que o SMS foi entregue.

## Modelo entidade-relacionamento

Conforme `tables.sql`. As tabelas `users`, `medicines` e `routines` usam exclusão lógica (`fl_active`); `history` não tem esse campo. As tabelas de lembretes (`reminder_preferences`, `reminder_attempts` e `reminder_stock_cycles`) ficam no mesmo script.

```mermaid
erDiagram
    USERS ||--o{ MEDICINES : possui
    USERS ||--o{ ROUTINES : possui
    USERS ||--o{ HISTORY : possui
    MEDICINES ||--o{ ROUTINES : "tem horários"
    ROUTINES ||--o{ HISTORY : "gera registros"
    USERS ||--o| REMINDER_PREFERENCES : "tem"
    USERS ||--o{ REMINDER_ATTEMPTS : "recebe"
    MEDICINES ||--o| REMINDER_STOCK_CYCLES : "controla"

    USERS {
        uuid id PK
        text name
        text email UK
        text phone
        text password_hash
        date dt_birth
        text blood_type
        text emergency_contact_name
        text emergency_contact_phone
        text allergies
        text chronic_conditions
        boolean fl_active
        timestamptz dt_created
        timestamptz dt_updated
    }

    MEDICINES {
        uuid id PK
        uuid user_id FK
        text name
        text dosage
        int quantity
        text usage_type
        text usage_instructions
        int stock
        text description
        int stock_limit
        boolean notification_enabled
        boolean fl_active
        timestamptz dt_created
        timestamptz dt_updated
    }

    ROUTINES {
        uuid id PK
        uuid user_id FK
        uuid medicine_id FK
        time time
        text days_of_week
        boolean fl_active
        timestamptz dt_created
        timestamptz dt_updated
    }

    HISTORY {
        uuid id PK
        uuid routine_id FK
        uuid user_id FK
        timestamptz dt_hour
        boolean fl_taken
        timestamptz dt_created
    }

    REMINDER_PREFERENCES {
        uuid user_id PK
        boolean enabled
        text channel
        text phone
        timestamptz consent_at
    }

    REMINDER_ATTEMPTS {
        uuid id PK
        uuid user_id FK
        text event_key UK
        text kind
        text status
        text provider_id
        timestamptz dt_created
        timestamptz dt_updated
    }

    REMINDER_STOCK_CYCLES {
        uuid medicine_id PK
        uuid cycle_id
    }
```

Restrições do banco: `quantity > 0`, `stock >= 0`, `stock_limit >= 0`, `users.email` único e telefone dos lembretes em formato internacional (E.164).

> Os diagramas representam o escopo do MVP e os lembretes por SMS. O modo cuidador, as consultas e receitas, as recompensas, os lembretes por WhatsApp e as notificações do celular, e a integração com agendas serão adicionados quando forem desenvolvidos.

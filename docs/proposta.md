# Proposta - MedControl

> Resumo do problema que o MedControl resolve, da solução proposta, do escopo do MVP e da situação de cada funcionalidade.

## Problema

Pessoas em tratamento contínuo, principalmente idosos e pacientes com várias medicações, esquecem horários, tomam doses em duplicidade ou deixam o estoque acabar. Cuidadores têm dificuldade de acompanhar essa rotina.

**Validação:** o problema foi levantado pela equipe na fase de requisitos do projeto de extensão, a partir do público-alvo descrito no [README.md](../README.md). Nesta entrega acadêmica não houve pesquisa formal com usuários; a validação com pessoas usuárias fica como etapa futura.

## Solução

Aplicativo que organiza medicamentos e horários, mostra a cada dia o que precisa ser tomado e registra o histórico de doses, reduzindo esquecimentos e uso fora do horário.

Os lembretes seguem quatro canais:

1. **SMS (implementado no back-end):** enviado pelo servidor por meio da Twilio, sem exigir que a pessoa instale nada novo. Exige consentimento próprio, e a ativação ainda é feita pela API, porque o aplicativo ainda não tem tela para isso;
2. **WhatsApp (planejado):** canal que a maioria do público já usa;
3. **Notificações padrão do celular (planejado):** geradas pelo próprio aparelho;
4. **Agendas (planejado):** integração com o Google Agenda e com o calendário do celular.

Somente o SMS existe na versão atual, e apenas no back-end.

## Escopo do MVP

| # | Funcionalidade |
| :--- | :--- |
| 1 | Cadastro e login |
| 2 | Gestão de medicamentos e horários |
| 3 | Doses do dia e registro de dose (tomei ou não tomei) |
| 4 | Histórico de doses |
| 5 | Controle de estoque com selo de estoque baixo |
| 6 | Perfil com dados de saúde e contato de emergência |

> **Fora do MVP:** consultas e receitas, recompensas, modo cuidador, lembretes por WhatsApp e notificações do celular, e integração com agendas. Os lembretes por SMS foram implementados no back-end como entrega adicional.

## Situação das funcionalidades

Em 04/12/2026. O app está integrado à API e também funciona com dados de teste, para demonstração.

| Funcionalidade | Back-end | Front-end | Integrado |
| :--- | :--- | :--- | :--- |
| Cadastro e login | Pronto | Pronto (telas de login e cadastro) | Sim |
| Medicamentos e horários | Pronto | Pronto | Sim |
| Doses do dia e registro | Pronto | Pronto (com lembrete simulado dentro do app) | Sim |
| Histórico | Pronto | Pronto | Sim |
| Estoque | Pronto (limite por medicamento e desconto automático ao registrar dose tomada) | Ajuste manual e selo de estoque baixo (limite do medicamento, padrão 5, ainda não editável na tela) | Sim |
| Perfil e dados de saúde | Pronto | Pronto | Sim |
| Lembretes por SMS (dose e estoque baixo) | Pronto (Twilio) | Não | Não |
| Preferências de lembrete e consentimento | Pronto (`/api/reminders`) | Interruptor em Ajustes, sem efeito | Não |
| Lembretes por WhatsApp | Não | Não | Não |
| Notificações do celular | Não | Não | Não |
| Integração com Google Agenda e calendário do celular | Não | Não | Não |
| Desconto automático de estoque | Pronto | Pronto (o app mostra o valor atualizado pela API) | Sim |

## Requisitos

### Funcionais

- Criar conta, fazer login e permanecer logado;
- Cadastrar, editar e excluir medicamentos, com dose, quantidade, estoque e horários;
- Ver as doses do dia, com status **pendente**, **tomada** ou **não tomada**;
- Registrar uma dose como **tomada** ou **não tomada**;
- Consultar o histórico de doses, com filtro;
- Ajustar o estoque e ver um selo quando ele estiver baixo;
- Editar o perfil, os dados de saúde e o contato de emergência;
- Excluir a conta.

Regras de negócio:

- A dose é **pendente** quando não há registro dela no dia; o back-end não guarda esse estado, o app o calcula;
- Uma dose já registrada não pode ser registrada de novo no app;
- Não pode haver dois medicamentos com o mesmo nome e a mesma dosagem;
- O estoque nunca fica negativo.

### Implementados no back-end

**Lembretes por SMS:**

- Receber um SMS no horário de cada dose e quando o estoque de um medicamento estiver baixo;
- Ativar e desativar os lembretes a qualquer momento, com **consentimento próprio**, separado do cadastro;
- Informar o número que receberá as mensagens, em formato internacional;
- Mensagem com texto genérico, sem nome de medicamento nem dado de saúde;
- Descontar o estoque ao registrar uma dose tomada.

### Planejados (fora da versão atual)

**Lembretes no aplicativo e por WhatsApp:**

- Tela no aplicativo para ativar o SMS, informar o número e dar o consentimento;
- Receber a mensagem também por WhatsApp, com consentimento próprio;
- Parar de receber as mensagens respondendo à própria mensagem.

**Notificações do celular:**

- Receber o aviso no horário de cada dose, gerado pelo próprio aparelho;
- Adiar uma dose.

**Agendas:**

- Criar os horários dos medicamentos no Google Agenda e no calendário do celular, mediante autorização da pessoa;
- Remover ou atualizar os eventos quando o horário ou o medicamento mudar.

**Outros:**

- Descontar o estoque também no aplicativo, depois da integração com a API;
- Telas de login e cadastro.

### Não funcionais

- Interface acessível, pensando em idosos (veja [ACCESSIBILITY.md](../ACCESSIBILITY.md));
- Acesso restrito aos dados do próprio usuário;
- Tratamento cuidadoso dos dados de saúde (veja [privacidade.md](./privacidade.md)), em especial no conteúdo das mensagens de SMS;
- Dependência de serviços de terceiros para os lembretes (Twilio e, no futuro, WhatsApp e Google), com custos e regras próprios;
- Aviso de que o app **não substitui orientação médica**.

> O MedControl é uma ferramenta de organização e **não substitui orientação médica**.

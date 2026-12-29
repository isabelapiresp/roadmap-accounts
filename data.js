// Dados do roadmap de Accounts. Para atualizar, edite este arquivo e publique.
// Mantenha coerência com o deck da weekly: mesmas iniciativas, épicos, entregas e datas de Q1.
//
// team:   "US" = User Security | "AM" = Account Management
// stage:  "discovery" (discovery e desenho, tom claro) | "delivery" (tom forte)
// status: opcional, mesma legenda da weekly: "sucesso" | "despriorizado" | "atencao" | "wip" | "avaliacao"
// datas:  AAAA-MM-DD, precisão aproximada de semana
window.ROADMAP = {
  updated: "2026-12-29",
  start: "2027-01-01",
  end: "2027-06-30",
  initiatives: [
    {
      key: "IGOLX-1327",
      name: "Nova plataforma de login do Grupo OLX",
      kr: "Segurança & Confiança • Rejeição da marca OLX Goods",
      epics: [
        {
          key: "ACC-13035", name: "Novo mecanismo de autenticação e gestão de sessão (Ory)", team: "US", dep: "Arquitetura",
          items: [
            { name: "Estruturas de autenticação, acesso e revogação de token", start: "2027-01-05", end: "2027-01-18", stage: "delivery" },
            { name: "Mecanismo de 2FA", start: "2027-01-18", end: "2027-02-02", stage: "delivery" },
            { name: "Decisão: permissões e perfil dentro do token", start: "2027-01-14", end: "2027-02-08", stage: "discovery", status: "atencao",
              note: "Definir se o perfil e as permissões do usuário vão dentro do token de login. Decisão de arquitetura, afeta Ory e contas PRO." },
            { name: "Regras de fraude", start: "2027-02-02", end: "2027-02-14", stage: "delivery" },
            { name: "Consulta às regras de bloqueio", start: "2027-02-14", end: "2027-03-02", stage: "delivery" },
            { name: "Validação user-to-model", start: "2027-03-02", end: "2027-03-16", stage: "delivery" },
            { name: "Observabilidade, status e auditoria", start: "2027-03-16", end: "2027-03-30", stage: "delivery" }
          ]
        },
        {
          key: "ACC-13039", name: "Nova estrutura de login do ZAP", team: "US", dep: "RE (ZAP)",
          items: [
            { name: "Nova estrutura de login do ZAP, com rollout gradual", start: "2027-01-09", end: "2027-03-03", stage: "delivery" }
          ]
        },
        {
          key: "ACC-13042", name: "Atualização das jornadas de login", team: "US",
          items: [
            { name: "Login por identificador e senha", start: "2027-04-01", end: "2027-04-16", stage: "delivery" },
            { name: "Login social", start: "2027-04-16", end: "2027-05-01", stage: "delivery" },
            { name: "Login por identificador e pincode", start: "2027-05-01", end: "2027-05-15", stage: "delivery" },
            { name: "2FA na nova jornada", start: "2027-05-15", end: "2027-05-30", stage: "delivery" },
            { name: "Rollout ZAP", start: "2027-05-01", end: "2027-06-14", stage: "delivery" },
            { name: "Rollout OLX", start: "2027-05-30", end: "2027-06-30", stage: "delivery" }
          ]
        }
      ]
    },
    {
      key: "IGOLX-1328",
      name: "Autonomia na gestão de contas PRO",
      kr: "Excelência na jornada dos clientes profissionais • Custo de servir",
      epics: [
        {
          key: "ACC-13046", name: "Discovery das regras de edição de dados da conta e do usuário", team: "AM", dep: "Jurídico, Comercial",
          items: [
            { name: "Regras de edição de nickname, telefone e e-mail", start: "2027-01-02", end: "2027-01-30", stage: "discovery" }
          ]
        },
        {
          key: "ACC-13043", name: "Novas estruturas de conta e usuário", team: "AM",
          items: [
            { name: "Entidades: usuário, conta, perfil e tipo", start: "2027-01-05", end: "2027-01-17", stage: "delivery" },
            { name: "Relacionamentos conta x usuário x perfil", start: "2027-01-17", end: "2027-02-01", stage: "delivery" },
            { name: "Higienização de usuário sem conta", start: "2027-02-01", end: "2027-02-14", stage: "delivery" },
            { name: "Bloqueio de acesso em caso de ATO", start: "2027-02-14", end: "2027-03-02", stage: "delivery" },
            { name: "Revisão dos mecanismos de aplicação", start: "2027-03-07", end: "2027-04-01", stage: "delivery" }
          ]
        },
        {
          key: "ACC-13044", name: "Nova jornada de cadastro e gestão de contas PRO", team: "AM", dep: "Comercial, Seller, Jurídico",
          items: [
            { name: "Desenho e estrutura: múltiplos usuários, matriz e filial", start: "2027-01-18", end: "2027-03-03", stage: "discovery" },
            { name: "Front: cadastro de conta", start: "2027-04-01", end: "2027-04-27", stage: "delivery" },
            { name: "Front: múltiplos usuários com perfil e permissão", start: "2027-04-27", end: "2027-05-25", stage: "delivery" },
            { name: "Front: matriz e filial", start: "2027-05-26", end: "2027-06-23", stage: "delivery" },
            { name: "Rollout OLX", start: "2027-06-23", end: "2027-06-30", stage: "delivery" }
          ]
        }
      ]
    },
    {
      key: "IGOLX-1326",
      name: "Recuperação de acesso e proteção contra ATO",
      kr: "Segurança & Confiança • Rejeição da marca OLX Goods",
      epics: [
        {
          key: "ACC-13047", name: "Discovery do impacto de ATO no modelo conta x usuário", team: "AM", dep: "Moderation, Safety Engine",
          items: [
            { name: "Regras de bloqueio e tratativa de ATO por usuário e por conta", start: "2027-01-02", end: "2027-01-30", stage: "discovery" }
          ]
        },
        {
          key: "ACC-13040", name: "Autosserviço de recuperação de conta", team: "US", dep: "Segurança, Safety Engine, Moderation",
          items: [
            { name: "Autosserviço de recuperação para vítimas de ATO", start: "2027-02-03", end: "2027-03-05", stage: "delivery" }
          ]
        },
        {
          key: "ACC-13041", name: "Revisão da jornada \"esqueci minha senha\"", team: "US",
          items: [
            { name: "Nova jornada \"esqueci minha senha\"", start: "2027-02-16", end: "2027-03-12", stage: "delivery" }
          ]
        }
      ]
    }
  ],
  // Mesmo conteúdo do slide "Fora de Q1 e pontos de atenção" da weekly
  q2: [
    "Jornadas de login (ACC-13042): a partir de abril.",
    "Contas PRO: front a partir de abril.",
    "Rollout do novo login no ZAP e na OLX.",
    "Handover de ZAP e Viva Real: plano em definição."
  ],
  attention: [
    "Ory: definir se o perfil e as permissões do usuário vão dentro do token de login (decisão de arquitetura, afeta Ory e contas PRO).",
    "Dep.: Jurídico, Comercial, Seller, Moderation e SE.",
    "Edição de dados: redesenho depende do discovery.",
    "Recuperação: validação de segurança no desenho.",
    "Dois times no mesmo board, filtrados por label."
  ]
};

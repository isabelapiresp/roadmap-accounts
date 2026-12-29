// Dados oficiais do roadmap de Accounts (versão publicada).
// Único ponto de coerência com o deck da weekly: as iniciativas e quais épicos e entregas ficam em cada uma.
// Visual, datas, alocação e capacity evoluem aqui como planejamento do time.
// team: "US" = User Security | "AM" = Account Management
// stages: dias úteis de cada etapa, na ordem pm (Discovery PM/PD), tec (Discovery Técnico), dev (Delivery)
// alloc: pessoas por papel na tarefa, ex. {"PD":1,"BE":2}. Vazio = ainda não estimado
// teams.base: tamanho do time por papel. null = não informado (alerta de capacity desligado)
// absences: {"name":"...","team":"US","role":"BE","fromSprint":3,"toSprint":4}
window.ROADMAP = {
  "version": 1,
  "updated": "2026-12-29",
  "title": "Roadmap Accounts • H1 2027",
  "calendar": {
    "sprint1Start": "2027-01-04",
    "end": "2027-06-30",
    "sprintDays": 10,
    "holidays": [
      "2027-01-01",
      "2027-02-08",
      "2027-02-09",
      "2027-03-26",
      "2027-04-21",
      "2027-05-27"
    ]
  },
  "roles": [
    "PD",
    "BE",
    "FE"
  ],
  "teams": {
    "US": {
      "name": "User Security",
      "base": {
        "PD": null,
        "BE": null,
        "FE": null
      }
    },
    "AM": {
      "name": "Account Management",
      "base": {
        "PD": null,
        "BE": null,
        "FE": null
      }
    }
  },
  "absences": [],
  "initiatives": [
    {
      "key": "IGOLX-1327",
      "name": "Nova plataforma de login do Grupo OLX",
      "kr": "Segurança & Confiança • Rejeição da marca OLX Goods",
      "epics": [
        {
          "key": "ACC-13035",
          "name": "Novo mecanismo de autenticação e gestão de sessão (Ory)",
          "team": "US",
          "deps": [
            "Arquitetura"
          ],
          "tasks": [
            {
              "name": "Estruturas de autenticação, acesso e revogação de token",
              "desc": "",
              "start": "2027-01-05",
              "stages": {
                "pm": 0,
                "tec": 0,
                "dev": 10
              },
              "alloc": {}
            },
            {
              "name": "Mecanismo de 2FA",
              "desc": "",
              "start": "2027-01-18",
              "stages": {
                "pm": 0,
                "tec": 0,
                "dev": 12
              },
              "alloc": {}
            },
            {
              "name": "Decisão: permissões e perfil dentro do token",
              "desc": "Definir se o perfil e as permissões do usuário vão dentro do token de login. Decisão de arquitetura, afeta Ory e contas PRO.",
              "start": "2027-01-14",
              "stages": {
                "pm": 17,
                "tec": 0,
                "dev": 0
              },
              "alloc": {}
            },
            {
              "name": "Regras de fraude",
              "desc": "",
              "start": "2027-02-02",
              "stages": {
                "pm": 0,
                "tec": 0,
                "dev": 7
              },
              "alloc": {}
            },
            {
              "name": "Consulta às regras de bloqueio",
              "desc": "",
              "start": "2027-02-14",
              "stages": {
                "pm": 0,
                "tec": 0,
                "dev": 12
              },
              "alloc": {}
            },
            {
              "name": "Validação user-to-model",
              "desc": "",
              "start": "2027-03-02",
              "stages": {
                "pm": 0,
                "tec": 0,
                "dev": 11
              },
              "alloc": {}
            },
            {
              "name": "Observabilidade, status e auditoria",
              "desc": "",
              "start": "2027-03-16",
              "stages": {
                "pm": 0,
                "tec": 0,
                "dev": 10
              },
              "alloc": {}
            }
          ]
        },
        {
          "key": "ACC-13039",
          "name": "Nova estrutura de login do ZAP",
          "team": "US",
          "deps": [
            "RE (ZAP)"
          ],
          "tasks": [
            {
              "name": "Nova estrutura de login do ZAP, com rollout gradual",
              "desc": "",
              "start": "2027-01-09",
              "stages": {
                "pm": 0,
                "tec": 0,
                "dev": 36
              },
              "alloc": {}
            }
          ]
        },
        {
          "key": "ACC-13042",
          "name": "Atualização das jornadas de login",
          "team": "US",
          "deps": [],
          "tasks": [
            {
              "name": "Login por identificador e senha",
              "desc": "",
              "start": "2027-04-01",
              "stages": {
                "pm": 0,
                "tec": 0,
                "dev": 12
              },
              "alloc": {}
            },
            {
              "name": "Login social",
              "desc": "",
              "start": "2027-04-16",
              "stages": {
                "pm": 0,
                "tec": 0,
                "dev": 10
              },
              "alloc": {}
            },
            {
              "name": "Login por identificador e pincode",
              "desc": "",
              "start": "2027-05-01",
              "stages": {
                "pm": 0,
                "tec": 0,
                "dev": 10
              },
              "alloc": {}
            },
            {
              "name": "2FA na nova jornada",
              "desc": "",
              "start": "2027-05-15",
              "stages": {
                "pm": 0,
                "tec": 0,
                "dev": 9
              },
              "alloc": {}
            },
            {
              "name": "Rollout ZAP",
              "desc": "",
              "start": "2027-05-01",
              "stages": {
                "pm": 0,
                "tec": 0,
                "dev": 30
              },
              "alloc": {}
            },
            {
              "name": "Rollout OLX",
              "desc": "",
              "start": "2027-05-30",
              "stages": {
                "pm": 0,
                "tec": 0,
                "dev": 23
              },
              "alloc": {}
            }
          ]
        }
      ]
    },
    {
      "key": "IGOLX-1328",
      "name": "Autonomia na gestão de contas PRO",
      "kr": "Excelência na jornada dos clientes profissionais • Custo de servir",
      "epics": [
        {
          "key": "ACC-13046",
          "name": "Discovery das regras de edição de dados da conta e do usuário",
          "team": "AM",
          "deps": [
            "Jurídico",
            "Comercial"
          ],
          "tasks": [
            {
              "name": "Regras de edição de nickname, telefone e e-mail",
              "desc": "",
              "start": "2027-01-02",
              "stages": {
                "pm": 20,
                "tec": 0,
                "dev": 0
              },
              "alloc": {}
            }
          ]
        },
        {
          "key": "ACC-13043",
          "name": "Novas estruturas de conta e usuário",
          "team": "AM",
          "deps": [],
          "tasks": [
            {
              "name": "Entidades: usuário, conta, perfil e tipo",
              "desc": "",
              "start": "2027-01-05",
              "stages": {
                "pm": 0,
                "tec": 0,
                "dev": 9
              },
              "alloc": {}
            },
            {
              "name": "Relacionamentos conta x usuário x perfil",
              "desc": "",
              "start": "2027-01-17",
              "stages": {
                "pm": 0,
                "tec": 0,
                "dev": 11
              },
              "alloc": {}
            },
            {
              "name": "Higienização de usuário sem conta",
              "desc": "",
              "start": "2027-02-01",
              "stages": {
                "pm": 0,
                "tec": 0,
                "dev": 8
              },
              "alloc": {}
            },
            {
              "name": "Bloqueio de acesso em caso de ATO",
              "desc": "",
              "start": "2027-02-14",
              "stages": {
                "pm": 0,
                "tec": 0,
                "dev": 12
              },
              "alloc": {}
            },
            {
              "name": "Revisão dos mecanismos de aplicação",
              "desc": "",
              "start": "2027-03-07",
              "stages": {
                "pm": 0,
                "tec": 0,
                "dev": 18
              },
              "alloc": {}
            }
          ]
        },
        {
          "key": "ACC-13044",
          "name": "Nova jornada de cadastro e gestão de contas PRO",
          "team": "AM",
          "deps": [
            "Comercial",
            "Seller",
            "Jurídico"
          ],
          "tasks": [
            {
              "name": "Desenho e estrutura: múltiplos usuários, matriz e filial",
              "desc": "",
              "start": "2027-01-18",
              "stages": {
                "pm": 31,
                "tec": 0,
                "dev": 0
              },
              "alloc": {}
            },
            {
              "name": "Front: cadastro de conta",
              "desc": "",
              "start": "2027-04-01",
              "stages": {
                "pm": 0,
                "tec": 0,
                "dev": 18
              },
              "alloc": {}
            },
            {
              "name": "Front: múltiplos usuários com perfil e permissão",
              "desc": "",
              "start": "2027-04-27",
              "stages": {
                "pm": 0,
                "tec": 0,
                "dev": 21
              },
              "alloc": {}
            },
            {
              "name": "Front: matriz e filial",
              "desc": "",
              "start": "2027-05-26",
              "stages": {
                "pm": 0,
                "tec": 0,
                "dev": 20
              },
              "alloc": {}
            },
            {
              "name": "Rollout OLX",
              "desc": "",
              "start": "2027-06-23",
              "stages": {
                "pm": 0,
                "tec": 0,
                "dev": 6
              },
              "alloc": {}
            }
          ]
        }
      ]
    },
    {
      "key": "IGOLX-1326",
      "name": "Recuperação de acesso e proteção contra ATO",
      "kr": "Segurança & Confiança • Rejeição da marca OLX Goods",
      "epics": [
        {
          "key": "ACC-13047",
          "name": "Discovery do impacto de ATO no modelo conta x usuário",
          "team": "AM",
          "deps": [
            "Moderation",
            "Safety Engine"
          ],
          "tasks": [
            {
              "name": "Regras de bloqueio e tratativa de ATO por usuário e por conta",
              "desc": "",
              "start": "2027-01-02",
              "stages": {
                "pm": 20,
                "tec": 0,
                "dev": 0
              },
              "alloc": {}
            }
          ]
        },
        {
          "key": "ACC-13040",
          "name": "Autosserviço de recuperação de conta",
          "team": "US",
          "deps": [
            "Segurança",
            "Safety Engine",
            "Moderation"
          ],
          "tasks": [
            {
              "name": "Autosserviço de recuperação para vítimas de ATO",
              "desc": "",
              "start": "2027-02-03",
              "stages": {
                "pm": 0,
                "tec": 0,
                "dev": 21
              },
              "alloc": {}
            }
          ]
        },
        {
          "key": "ACC-13041",
          "name": "Revisão da jornada \"esqueci minha senha\"",
          "team": "US",
          "deps": [],
          "tasks": [
            {
              "name": "Nova jornada \"esqueci minha senha\"",
              "desc": "",
              "start": "2027-02-16",
              "stages": {
                "pm": 0,
                "tec": 0,
                "dev": 19
              },
              "alloc": {}
            }
          ]
        }
      ]
    }
  ]
};

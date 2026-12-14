# Arquitetura inicial

Diagrama proposto para o sistema de flashcards com frontend React, backend Node.js com Express e deploy em VPS Hostinger usando Docker Compose.

**Premissas:** o servidor é uma VPS com Docker; PostgreSQL é a opção inicial para persistência. A Hostinger disponibiliza um template Docker para VPS ([documentação](https://www.hostinger.com/support/8306612-how-to-use-the-docker-vps-template-at-hostinger/)).

```mermaid
flowchart LR
    U["Navegador do usuário"]
    DNS["Domínio e DNS"]

    U -. "resolve o domínio" .-> DNS

    subgraph VPS["Hostinger VPS · Ubuntu · Docker Compose"]
        PROXY["Caddy<br/>HTTPS e proxy reverso"]
        WEB["Frontend<br/>React compilado e servido por Nginx"]
        API["Backend<br/>Node.js + Express<br/>API REST /api"]
        DB[("PostgreSQL")]
        VOL[("Volume persistente<br/>dados do banco")]
        JOB["Rotina de backup<br/>pg_dump agendado"]

        PROXY -->|"/"| WEB
        PROXY -->|"/api/*"| API
        API -->|"rede Docker privada"| DB
        DB --- VOL
        JOB --> DB
    end

    DNS -. "aponta para o IP da VPS" .-> PROXY
    U -->|"HTTPS: páginas"| PROXY
    U -->|"HTTPS: chamadas /api"| PROXY
    JOB -->|"cópia de segurança"| BACKUP["Armazenamento externo de backups"]
```

O proxy recebe o tráfego HTTPS e encaminha as páginas ao React e as chamadas `/api` ao Express. O PostgreSQL fica acessível apenas pela rede interna do Docker, e seus dados são mantidos em volume persistente. Os backups são enviados para um armazenamento fora da VPS.
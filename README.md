# Flashcard Manager

Aplicação web de flashcards para organizar conteúdos em baralhos e revisar cartões de estudo. O objetivo é oferecer uma experiência simples para criar, editar e estudar cartões em qualquer dispositivo.

> **Status:** em desenvolvimento. O frontend está baseado em React e Vite. A API, o banco de dados e a configuração Docker ainda estão sendo montados.

## Funcionalidades previstas

- Criar e organizar baralhos de estudo.
- Criar e editar flashcards.
- Revisar cartões e acompanhar o progresso dos estudos.

## Tecnologias

| Parte | Tecnologia | Uso |
| --- | --- | --- |
| Frontend | JavaScript, React e Vite | Interface web e desenvolvimento do frontend. |
| Backend | Node.js e Express | API REST para as funcionalidades da aplicação. |
| Banco de dados | PostgreSQL | Persistência de usuários, baralhos, cartões e progresso. |
| Containers | Docker e Docker Compose | Ambiente local e implantação dos serviços. |
| Proxy e HTTPS | Caddy | Entrada HTTPS e encaminhamento das requisições. |
| Arquivos estáticos | Nginx | Serviço do build de produção do React. |
| Hospedagem | VPS Hostinger | Ambiente de produção previsto. |

## Arquitetura

No navegador, o usuário acessa o frontend pelo domínio. O proxy recebe as conexões HTTPS e encaminha as páginas para o frontend React e as requisições `/api` para o backend Express. A API acessa o PostgreSQL pela rede privada do Docker. Os dados do banco ficam em um volume persistente, com cópias de segurança planejadas para armazenamento externo.

```mermaid
flowchart LR
    USER["Navegador"]
    DNS["Domínio e DNS"]

    USER -. "resolve o domínio" .-> DNS

    subgraph VPS["VPS Hostinger · Docker Compose"]
        PROXY["Caddy<br/>HTTPS e proxy reverso"]
        WEB["React<br/>build servido por Nginx"]
        API["Node.js + Express<br/>API REST /api"]
        DB[("PostgreSQL")]
        VOLUME[("Volume persistente")]
        BACKUP["Rotina de backup"]

        PROXY -->|"/"| WEB
        PROXY -->|"/api/*"| API
        API -->|"rede Docker privada"| DB
        DB --- VOLUME
        DB --> BACKUP
    end

    DNS -. "aponta para o IP da VPS" .-> PROXY
    USER -->|"HTTPS"| PROXY
    BACKUP --> STORAGE["Armazenamento externo"]
```

Veja o [diagrama detalhado da arquitetura](docs/arquitetura-inicial.md).

O caminho de uma requisição e resposta pelas camadas da API está no [diagrama do fluxo da API](docs/fluxo-requisicao-api.md).

## Estrutura do repositório

```text
apps/
├── api/                    # Backend Node.js e Express
└── web/                    # Frontend React e Vite

docs/
└── arquitetura-inicial.md  # Diagrama e descrição da arquitetura

docker-compose.yaml         # Serviços comuns
docker-compose.dev.yaml     # Configuração planejada para desenvolvimento
docker-compose.prod.yaml    # Configuração planejada para produção
```

## Desenvolvimento local

Para iniciar o frontend atualmente disponível:

```bash
cd apps/web
npm install
npm run dev
```

A API e os arquivos Docker Compose ainda estão em configuração; os respectivos comandos serão documentados quando estiverem prontos para uso.

## Implantação planejada

A produção será executada em uma VPS Hostinger usando Docker Compose. O domínio apontará para o IP da VPS; somente o proxy deverá receber conexões públicas. O banco permanecerá na rede interna do Docker, com dados em volume persistente e backups enviados para fora do servidor.

As variáveis de ambiente e credenciais de produção devem ser configuradas no servidor e nunca adicionadas ao Git. Use `.env.example` como referência para documentar as variáveis necessárias conforme os serviços forem implementados.

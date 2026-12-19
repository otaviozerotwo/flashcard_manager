# Fluxo de uma requisição na API

Este diagrama mostra o caminho de uma requisição HTTP pelas camadas da API e o retorno da resposta. O exemplo cobre as rotas de decks e flashcards; o handler escolhido depende do método e do caminho, como `GET /api/v1/decks` ou `POST /api/v1/flashcards`.

```mermaid
sequenceDiagram
    actor Cliente
    participant Server as server.js (HTTP server)
    participant App as app.js (Express)
    participant API as routes/index.js
    participant Route as Rota do módulo
    participant Controller
    participant Service
    participant Repository
    participant Pool as Pool PostgreSQL
    participant DB as PostgreSQL
    participant ErrorHandler as Error handler

    Cliente->>Server: Requisição HTTP
    Server->>App: Entrega req e res
    App->>App: Interpreta JSON e aplica middlewares
    App->>API: Encaminha /api/v1
    API->>Route: Seleciona decks ou flashcards
    Route->>Controller: Invoca o handler da rota

    alt Exceção durante o processamento
        Controller-->>App: Express recebe a rejeição do handler async
        App->>ErrorHandler: Encaminha a exceção
        ErrorHandler-->>App: Define status e corpo do erro
        App->>Server: Express prepara a resposta HTTP
        Server-->>Cliente: Resposta HTTP de erro
    else Handler executa sem exceção
        Controller->>Service: Solicita a operação
        Service->>Service: Valida os dados

        alt Dados inválidos
            Service-->>Controller: Resultado com erros de validação
            Controller->>App: Define resposta 400 em res
            App->>Server: Express prepara a resposta HTTP
            Server-->>Cliente: HTTP 400 com detalhes
        else Dados válidos
            Service->>Repository: Solicita a operação de persistência
            Repository->>Pool: Envia SQL parametrizado
            Pool->>DB: Executa a consulta
            DB-->>Pool: Retorna linhas ou resultado
            Pool-->>Repository: Resultado da consulta
            Repository-->>Service: Dados encontrados ou null
            Service-->>Controller: Dados ou indicação de não encontrado

            alt Registro não encontrado
                Controller->>App: Define resposta 404 em res
                App->>Server: Express prepara a resposta HTTP
                Server-->>Cliente: HTTP 404
            else Operação concluída
                Controller->>App: Define resposta 200, 201 ou 204 em res
                App->>Server: Express prepara a resposta HTTP
                Server-->>Cliente: Resposta HTTP com status e dados
            end
        end
    end
```

## Montagem das camadas

Ao iniciar, `app.js` cria e conecta as instâncias nesta ordem: repository com o pool, service com o repository, controller com o service e rotas com o controller. O servidor HTTP em `server.js` passa a aplicação Express para `listen`.

O service valida os dados antes de chamar o repository. Por isso, entradas inválidas podem gerar uma resposta `400` sem consulta ao banco. Erros lançados durante o processamento são encaminhados ao middleware central de erros.

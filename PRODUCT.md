# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Estudantes individuais que estudam por conta própria e querem revisar qualquer tema com baralhos de flashcards.

## Product Purpose

O Flashcard Manager permite criar, editar e organizar baralhos e flashcards para estudar e revisar conteúdos em diferentes dispositivos. O resultado funcional esperado é que cada estudante consiga manter seus próprios materiais organizados e voltar a eles para revisão. Não há uma métrica de sucesso definida.

## Positioning

Ainda não há um diferencial de produto definido. A descrição funcional atual é criar, organizar e revisar baralhos de flashcards para estudo individual. Acompanhar o progresso aparece na documentação como funcionalidade prevista, não como capacidade implementada.

## Operating Context

O uso previsto é pelo navegador, em estudo autodirigido sobre qualquer assunto. O modelo desejado tem várias contas individuais, cada uma com seus próprios baralhos e cartões. A hospedagem em uma VPS Hostinger está planejada, mas ainda não há implantação de produção confirmada.

## Capabilities and Constraints

- A API existente tem operações CRUD para baralhos e flashcards. Um baralho tem nome e descrição; um flashcard tem frente, verso e pertence a um baralho.
- As migrações atuais criam tabelas para baralhos e flashcards. Autenticação, contas e isolamento dos dados por usuário ainda não aparecem na API nem no esquema do banco; são necessários para cumprir o modelo de contas desejado.
- Revisão de cartões e acompanhamento do progresso estão descritos como previstos. A API e o banco atuais ainda não registram sessões ou progresso de revisão.
- O frontend React/Vite continua no scaffold inicial; a interface do produto ainda não foi implementada.
- A API usa Node.js e Express, com PostgreSQL para persistência. A implantação com Docker Compose, Caddy e Nginx está planejada no README, não confirmada como operacional.

## Brand Commitments

- Nome do produto: Flashcard Manager.

## Evidence on Hand

- `README.md` registra o propósito, as tecnologias e as funcionalidades previstas.
- `apps/api/openapi.yaml`, os módulos da API e as migrações documentam o CRUD atual de baralhos e flashcards.
- O frontend contém somente o scaffold do Vite/React. Não há pesquisa de usuários, métricas de adoção, depoimentos ou validação de diferencial no repositório. Exemplos na documentação da API são ilustrativos.

## Product Principles

- Apoiar o estudo autodirigido sobre qualquer tema.
- Tornar simples criar, organizar e revisar os próprios materiais.
- Manter os baralhos e cartões separados por conta individual.
- Descrever como disponíveis apenas as capacidades realmente implementadas; progresso de estudo permanece planejado até haver suporte no produto.

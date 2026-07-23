# JusInforma

O JusInforma é um portal jurídico demonstrativo que combina apresentação
institucional, conteúdo informativo e uma área administrativa para gerenciamento
de artigos.

> Projeto de portfólio e demonstração. Todos os nomes, registros, endereços,
> métricas, contatos, textos e demais dados apresentados na interface são
> fictícios e não representam pessoas, clientes ou organizações reais.

## Visão geral

A experiência pública foi construída como uma página institucional responsiva,
com linguagem visual editorial e navegação direta entre áreas de atuação,
equipe, artigos e contato. O projeto também inclui um painel administrativo
separado para manutenção do conteúdo jurídico de demonstração.

## Funcionalidades

- Página institucional responsiva com navegação por seções.
- Apresentação de áreas de atuação e equipe fictícia.
- Listagem de artigos com filtros por categoria.
- Formulário demonstrativo de contato.
- Integração visual com WhatsApp por variável de ambiente.
- Painel administrativo protegido por senha.
- Criação, edição, publicação e exclusão de artigos.
- Dados de artigos armazenados localmente em JSON.
- Página 404, metadados, sitemap e regras de indexação.
- Animações de entrada baseadas na visibilidade das seções.

## Stack

- Next.js 14 com App Router
- React 18
- TypeScript 5
- CSS Modules e CSS Custom Properties
- ESLint
- JSON local como fonte de dados demonstrativa

O projeto possui dependências do Supabase instaladas para uma possível evolução
da camada de dados, mas a versão atual utiliza somente o arquivo local
`data/articles.json`.

## Estrutura principal

```text
app/
  (site)/              interface pública
  admin/               painel de artigos
  api/contact/         endpoint demonstrativo de contato
components/
  admin/               componentes do painel
  home/                seções da página pública
  layout/              navegação, rodapé e WhatsApp
data/
  articles.json        conteúdo jurídico fictício
lib/
  articles.ts          acesso e operações sobre os artigos
styles/
  globals.css          tokens e estilos globais
middleware.ts          proteção das rotas administrativas
```

## Como executar

Instale as dependências:

```bash
npm ci
```

Crie um arquivo `.env.local` na raiz do projeto:

```dotenv
NEXT_PUBLIC_WHATSAPP_NUMBER=<numero-de-demonstracao>
NEXT_PUBLIC_SITE_URL=http://localhost:3000
ADMIN_PASSWORD=<senha-local>
ADMIN_SESSION_SECRET=<segredo-local>
```

As variáveis devem ser configuradas apenas no ambiente local ou na plataforma
de hospedagem. Arquivos `.env` e suas variações não são versionados.

Inicie o ambiente de desenvolvimento:

```bash
npm run dev
```

Depois, acesse:

- Site público: `http://localhost:3000`
- Área administrativa: `http://localhost:3000/admin/login`

## Limitações da versão demonstrativa

- O endpoint de contato valida a requisição e simula sucesso, mas não envia
  e-mail nem persiste mensagens.
- O painel grava diretamente em um arquivo JSON local. Essa abordagem é
  destinada à demonstração e não deve ser usada como persistência em produção.
- As áreas reservadas para fotografias e imagens de artigos utilizam
  placeholders.
- Os cards de artigos não possuem uma página pública de leitura completa.

## Aviso

O conteúdo jurídico integra apenas a demonstração visual e funcional do projeto.
Ele não constitui orientação, consultoria ou parecer jurídico.

# Portal DivJus · protótipo v1 (JusInforma)

Este repositório guarda a **primeira versão** do Portal DivJus, um site
institucional com blog jurídico e área administrativa para um escritório de
advocacia fictício. A v1 foi a fase de **idealização e validação visual**:
aqui foram definidos a identidade, a estrutura das seções e o fluxo do painel
de artigos.

**Site em produção:** https://divjus-advocacia-not-cias-jur-dicas.ai.studio

A versão em produção foi reconstruída e publicada pelo Google AI Studio, com
React, Vite e Firebase. O código dela é mantido em um repositório separado.

> Projeto de portfólio. Nomes, registros da OAB, endereços, telefones e textos
> são fictícios. As fotos da versão em produção são ilustrativas e geradas por
> IA. Nenhum conteúdo constitui orientação ou parecer jurídico.

## Do protótipo à produção

### O que motivou a nova versão

A v1 cumpria bem o papel de vitrine, mas tinha limites que impediam o uso
real do painel de artigos:

| Limite da v1 | Consequência | Como a produção resolve |
|---|---|---|
| Artigos gravados em `data/articles.json` pelo próprio servidor | Em hospedagem serverless o arquivo não persiste entre execuções; o que a advogada publica se perde | Artigos no Cloud Firestore |
| Acesso ao painel por senha única em variável de ambiente | Não identifica quem publica e não permite mais de uma advogada | Firebase Authentication com e-mail e senha, e lista de administradoras no banco |
| Formulário de contato apenas simulava o envio | Nenhuma mensagem chegava ao escritório | Mensagens gravadas no Firestore, visíveis só para administradoras |
| Fotos e capas como placeholders | Página sem pessoas e sem prova visual | Retratos e foto da equipe otimizados em WebP |
| Sem página de leitura dos artigos | O visitante via só o resumo | Leitor de artigo completo, com filtro por área |

### Mudanças técnicas

| Área | v1 (este repositório) | Produção | Por que mudou |
|---|---|---|---|
| Base | Next.js 14 (App Router), CSS Modules | React 19, Vite, TypeScript, Tailwind CSS 4 | O site é estático no navegador e conversa direto com o Firebase; não precisa mais de servidor próprio |
| Dados | JSON local lido com `fs` | Cloud Firestore | Persistência real e leitura pública só do que está publicado |
| Login | Cookie com senha de ambiente | Firebase Auth e coleção `admins` | Cada advogada tem sua conta; só quem está na lista entra no painel |
| Anexos e capas | Não havia | Link `https` informado no painel | O projeto usa o plano gratuito do Firebase, que não inclui Cloud Storage; o link externo evita custo e upload de arquivos |
| Hospedagem | Local (`npm run dev`) | Google AI Studio | Publicação direta a partir do ambiente onde o app é editado |

### Segurança aplicada na produção

- Regras do Firestore com **bloqueio por padrão**: o público lê apenas artigos
  publicados e áreas de atuação; contatos e o painel exigem uma administradora.
- Validação de cada artigo nas regras: lista fechada de campos permitidos,
  limites de tamanho e capa aceita só com `https` e texto alternativo.
- Cadastro público desativado e nenhuma credencial escrita no código.
- Chave da API do Firebase restrita aos domínios do próprio site.

### Mudanças visuais e de conteúdo

O que veio da v1 e continua: a paleta em **dourado, tinta e creme**, a dupla
tipográfica **Playfair Display e Inter**, os botões retos e a organização em
hero, sobre, áreas, equipe, artigos e contato.

| Mudança | Motivo |
|---|---|
| Nome Advogas&Cia passou a DivJus | Identidade própria para a vitrine do portfólio |
| Números como "15+ anos", "800+ casos" e "96% de satisfação" foram retirados | Eram dados inventados; o site só mostra informações verdadeiras dentro da ficção |
| Textos reescritos em linguagem simples ("sem juridiquês") | O público é quem está diante de uma decisão, não outro advogado |
| Áreas de atuação apresentadas como "Art. 1º, 2º e 3º", com serviços em incisos | Traz para o layout a estrutura de leitura de uma lei, um traço próprio do tema |
| Etiquetas em caixa-alta, travessões e blocos de cards repetidos foram reduzidos | Diminuir a aparência de modelo pronto |
| Contraste WCAG AA, foco visível pelo teclado e cards acessíveis | Qualquer pessoa consegue navegar e ler, inclusive sem mouse |
| Modo escuro e respeito à preferência por menos movimento | Conforto de leitura e acessibilidade |
| Imagens com proporção fixa e carregamento sob demanda | A página não "pula" enquanto as fotos carregam |

## Este repositório (v1)

### Stack

- Next.js 14 com App Router
- React 18 e TypeScript 5
- CSS Modules e variáveis CSS
- JSON local como fonte de dados de demonstração

As dependências do Supabase estão instaladas, mas não são usadas; eram uma
opção de evolução que acabou substituída pelo Firebase na produção.

### Estrutura

```text
app/
  (site)/              interface pública
  admin/               painel de artigos
  api/contact/         endpoint de contato (simulado)
components/
  admin/               componentes do painel
  home/                seções da página pública
  layout/              navegação, rodapé e WhatsApp
data/
  articles.json        artigos fictícios
lib/
  articles.ts          leitura e gravação dos artigos
styles/
  globals.css          tokens e estilos globais
middleware.ts          proteção das rotas do painel
```

### Como executar

```bash
npm ci
```

Crie um arquivo `.env.local` na raiz:

```dotenv
NEXT_PUBLIC_WHATSAPP_NUMBER=<numero-de-demonstracao>
NEXT_PUBLIC_SITE_URL=http://localhost:3000
ADMIN_PASSWORD=<senha-local>
ADMIN_SESSION_SECRET=<segredo-local>
```

Arquivos `.env` não são versionados. Depois:

```bash
npm run dev
```

- Site: `http://localhost:3000`
- Painel: `http://localhost:3000/admin/login`

### Limitações conhecidas da v1

Mantidas aqui como registro; todas foram tratadas na versão em produção.

- O contato valida o formulário e simula sucesso, sem enviar nem guardar a
  mensagem.
- O painel grava em um arquivo JSON local, o que não serve para produção.
- Fotos e imagens dos artigos são placeholders.
- Os artigos não têm página de leitura completa.

## Aviso

Todo o conteúdo jurídico existe apenas para demonstrar o funcionamento do
projeto e não substitui a consulta a um profissional.

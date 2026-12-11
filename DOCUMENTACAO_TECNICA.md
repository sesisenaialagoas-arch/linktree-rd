# Documentação Técnica — RD Links Studio (v1.0 → Blueprint v2.0)

> **Organização:** SESI / SENAI Alagoas  
> **Produção (Vercel):** `https://linktree-rd.vercel.app`  
> **Repositórios GitHub:** `sesisenaialagoas-arch/linktree-rd` (deploy automático Vercel + GitHub Pages) e `Sesi-Senai-Alagoas/linktree-rd` (espelho organizacional)  
> **Última atualização:** Dezembro/2026

---

## 1. Visão Geral da Ferramenta (v1.0 — Estado Atual)

O **RD Links Studio** é uma plataforma web para criação, gestão visual, publicação automática e monitoramento de múltiplas páginas de links (estilo *link-in-bio*) projetadas especificamente para operar dentro de **Componentes HTML de Landing Pages do RD Station Marketing**.

### 1.1 Principais Funcionalidades Atuais
- **Gestão Multi-Páginas (Tela Inicial):** Galeria com busca, data de criação e última edição, contagem de botões e cliques, criação, duplicação, edição e exclusão de páginas.
- **Editor Visual em 6 Abas com Preview Ao Vivo (Mobile 390px / Coluna Larga):**
  1. **Marca & Topo:** Logo circular/retangular, banner de capa, banner + logo sobreposta, tamanho ajustável, link na marca, título e bio.
  2. **Redes Sociais:** Barra horizontal de ícones monocromáticos (17 marcas oficiais) acima dos botões, com seletor de cor única, tamanho ajustável e atalhos rápidos.
  3. **Links & GTM:** Botões ilimitados com 15 logos oficiais coloridas + ícones de marketing/educação + upload direto para Cloudinary CDN, subtítulo, destaque luminoso, ID HTML, evento GTM (`dataLayer`) e acionador de botão/popup nativo do RD Station.
  4. **Visual & Cores:** Design System inspirado na Apple HIG, temas prontos (Light/Dark), transparência/opacidade editável (efeito *glassmorphism*), raio de borda, largura máxima e tamanho dos ícones.
  5. **Código RD:**
     - **Embed Automático (Recomendado):** 2 linhas de HTML (`<div data-rd-links="slug"></div>` + `<script src=".../embed.js" async></script>`) — qualquer edição salva no painel atualiza a LP do RD automaticamente em até 60 segundos.
     - **HTML Único (Estático):** Bloco autocontido para colar em um único componente HTML.
     - **HTML Modular:** Blocos separados (Base CSS/JS, Topo + Redes Sociais e cada botão individual) para intercalar com elementos nativos do RD Station.
  6. **Analytics da Página:** KPIs, insights automáticos, tendência de 10 dias, ranking de botões (incluindo alertas de botões com 0 cliques) e feed dos últimos cliques.
- **Dashboard Geral Externo:** Visão consolidada de todas as páginas com filtros por página, período (7/30/90 dias ou tudo), dispositivo e UTM, gráfico de tendência de 14 dias, divisão Mobile vs. Desktop, tabela detalhada responsiva e exportação CSV para Excel.
- **Tema Claro / Escuro Nativo:** Respeita `prefers-color-scheme` e permite alternância manual persistida no navegador.

---

## 2. Arquitetura Atual (v1.0 — Zero-DB)

A v1.0 foi desenhada propositalmente com **custo zero de infraestrutura** e **sem banco de dados dedicado**, utilizando Google Sheets (Apps Script) como camada de persistência, Cloudinary para mídia e Vercel Edge CDN para entrega de alta performance nas LPs do RD Station.

```mermaid
flowchart LR
    subgraph Admin["Painel RD Links Studio (Vercel / Static SPA)"]
        UI["index.html + styles.css + app.js"]
        AUTH["Tela de Bloqueio (Senha Base)"]
    end

    subgraph Media["CDN de Imagens"]
        CLD["Cloudinary (Unsigned Preset)"]
    end

    subgraph Serverless["Vercel Serverless + Edge CDN"]
        API["GET /api/tree?id=slug (Cache 60s)"]
        EMB["GET /embed.js (Cache 5m)"]
    end

    subgraph Persistence["Backend Atual (Google Sheets)"]
        GAS["Google Apps Script (/exec)"]
        TAB1["Aba: Trees (JSON)"]
        TAB2["Aba: Cliques (Eventos)"]
    end

    subgraph RD["Landing Page no RD Station"]
        LP["Componente HTML (2 linhas)"]
        GTM["Google Tag Manager (dataLayer)"]
    end

    UI -- "Upload imagem" --> CLD
    AUTH -- "Valida senha" --> GAS
    UI -- "Salvar / Listar / Excluir (POST/GET)" --> GAS
    GAS --> TAB1
    GAS --> TAB2

    LP -- "Carrega script" --> EMB
    EMB -- "Busca JSON (~50ms CDN)" --> API
    API -- "Leitura server-side (Env Var)" --> GAS
    LP -- "Clique (sendBeacon)" --> GAS
    LP -- "Evento de clique" --> GTM
```

### 2.1 Inventário de Arquivos do Projeto

| Arquivo | Função |
|---|---|
| `index.html` | Estrutura semântica da aplicação (Login, Cabeçalho Global, Galeria Inicial, Dashboard Geral, Editor de 6 Abas, Preview Ao Vivo e Console `dataLayer`). |
| `styles.css` | Design System (tokens de cor Light/Dark via `light-dark()`, tipografia Apple HIG, layout responsivo, tabela com container queries, controles acessíveis). |
| `app.js` | Toda a lógica do painel: estado em memória, sincronização com `localStorage` e Google Sheets, upload Cloudinary, geradores de HTML/CSS/JS, simulador de cliques e dashboards. |
| `embed.js` | Script leve incorporado nas LPs do RD Station. Localiza `[data-rd-links]`, busca o JSON em `/api/tree`, injeta CSS com escopo isolado (`data-rd-lt-scope`), renderiza topo/redes/botões e rastreia cliques. |
| `api/tree.js` | Vercel Serverless Function (`GET /api/tree?id=...`). Lê a árvore na Planilha Google usando `APP_MASTER_PASSWORD` (variável de ambiente segura), aplica fallback em `/trees/<id>.json` e devolve com cache CDN (`s-maxage=60, stale-while-revalidate=300`). |
| `google-apps-script.js` | Código do Web App implantado na Planilha Google (`@OnlyCurrentDoc`). Expõe `doGet` (leitura protegida por senha) e `doPost` (`click` público; `save_tree` e `delete_tree` protegidos por senha). |
| `vercel.json` | Configurações de URLs limpas, cabeçalhos CORS e políticas de cache para `/embed.js` e `/trees/*`. |
| `trees/` | Pasta opcional de backup/fallback estático em JSON (`trees/index.json` e `<slug>.json`). |
| `logo-sesi-senai.png` | Logomarca institucional branca usada na tela de login e no cabeçalho. |

### 2.2 Contrato de Dados Atual (JSON da Página de Links)

```json
{
  "treeId": "senai-alagoas",
  "treeName": "SENAI ALAGOAS",
  "source": "sheets",
  "createdAt": "2026-12-07T13:20:00.000Z",
  "updatedAt": "2026-12-11T12:10:00.000Z",
  "brand": {
    "layout": "logo-circle",
    "logoSize": 96,
    "logoUrl": "https://res.cloudinary.com/ectonvjw/image/upload/f_auto,q_auto/...",
    "bannerUrl": "",
    "alt": "SENAI Alagoas",
    "link": "https://al.senai.br",
    "title": "@senaialagoas",
    "bio": "Acesse nossos canais oficiais e cursos."
  },
  "socialBar": {
    "enabled": true,
    "color": "#000000",
    "size": 26,
    "items": [
      { "id": "rd-social-instagram-1", "network": "instagram", "url": "https://instagram.com/senaialagoas" },
      { "id": "rd-social-youtube-2", "network": "youtube", "url": "https://youtube.com/@senaialagoas" }
    ]
  },
  "design": {
    "transparentBg": false,
    "bgColor": "#0f172a",
    "bgOpacity": 5,
    "textColor": "#f8fafc",
    "btnBg": "#1e293b",
    "btnText": "#ffffff",
    "btnBorder": "#3b82f6",
    "btnRadius": "14px",
    "maxWidth": "480px",
    "iconSize": "38px"
  },
  "links": [
    {
      "id": "rd-btn-whatsapp",
      "title": "Falar no WhatsApp",
      "subtitle": "Atendimento comercial rápido",
      "url": "https://wa.me/5582999999999",
      "target": "_blank",
      "iconType": "whatsapp",
      "customImageUrl": "",
      "highlight": true,
      "gtmEvent": "click_links_whatsapp",
      "gtmCategory": "Links RD",
      "gtmLabel": "WhatsApp Comercial",
      "rdNativeSelector": ""
    }
  ]
}
```

### 2.3 Variáveis de Ambiente & Integrações Externas (v1.0)
- **Vercel Environment Variables:**
  - `APP_MASTER_PASSWORD`: Senha base usada por `api/tree.js` para consultar a Planilha Google sem expor a senha no navegador das LPs.
  - `SHEETS_WEBHOOK_URL` *(opcional)*: Sobrescreve a URL padrão do Web App do Google Apps Script.
- **Cloudinary:**
  - `cloud_name`: `ectonvjw`
  - `upload_preset` (Unsigned): `linktree-sesisenai`
  - Otimização automática aplicada na URL: `/upload/f_auto,q_auto/`.

### 2.4 Limitações Conhecidas da v1.0 (Gatilhos para a v2.0)
1. **Autenticação compartilhada:** Todos os membros da equipe usam a mesma `APP_MASTER_PASSWORD`. Não há contas individuais, recuperação de senha nem revogação por pessoa.
2. **Sem controle de permissões (RBAC):** Qualquer pessoa autenticada pode apagar páginas de outras unidades/campanhas ou alterar configurações globais.
3. **Sem trilha de auditoria:** Sabe-se *quando* uma página foi editada, mas não *quem* fez a alteração.
4. **Limites de escala do Google Sheets:**
   - Leitura limitada aos últimos 5.000 cliques no `doGet` para não estourar o timeout do Apps Script.
   - Concorrência simultânea de escrita (`appendRow`) pode gerar lentidão em campanhas com alto volume de tráfego pago.
   - Sem filtros/agregações no servidor (o navegador baixa todos os cliques para filtrar em memória).
5. **Upload Cloudinary Unsigned:** Qualquer pessoa que inspecione o JS público poderia enviar arquivos usando o preset unsigned (idealmente na v2.0 o upload passa a ser assinado via endpoint autenticado na Vercel).

---

## 3. Comparativo de Bancos de Dados Gratuitos para a v2.0

Abaixo está a análise técnica entre **Supabase**, **Turso** e **MongoDB Atlas** considerando o cenário real do projeto (hospedagem na Vercel, necessidade de perfis de usuários com segurança robusta, analytics de cliques e custo **R\$ 0/mês**):

| Critério | **Supabase (PostgreSQL)** ⭐ | **Turso (LibSQL / SQLite)** | **MongoDB Atlas (M0)** |
|---|---|---|---|
| **Plano Gratuito** | 500 MB DB, 5 GB egress, **50.000 usuários Auth/mês**, 1 GB Storage | 5 GB storage, 500M leituras/mês, 10M escritas/mês | 512 MB storage, cluster compartilhado M0 |
| **Autenticação + Perfis de Usuários** | **Nativa e gratuita** (e-mail/senha, Magic Link, Google SSO, reset de senha, JWT, MFA) | Não possui (exige integrar Clerk, Auth0 ou Better Auth à parte) | Não possui (App Services foi descontinuado; exige auth externa) |
| **Segurança por Linha (RBAC)** | **Row Level Security (RLS)** nativo no PostgreSQL | Manual no código da API | Manual no código da API |
| **Consultas de Analytics / Dashboard** | **Excelente** (SQL completo, `GROUP BY`, `DATE_TRUNC`, Views, RPCs) | Muito bom (SQLite) | Bom (Aggregation Pipeline, mas mais verboso para relatórios relacionais) |
| **Flexibilidade para JSON dos Links** | **Excelente** (colunas `JSONB` nativas + tabelas relacionais) | Bom (JSON em texto) | Nativo (Documentos BSON) |
| **Integração com Vercel** | **Oficial** (Marketplace da Vercel, sincroniza Env Vars automaticamente) | Oficial via SDK `@libsql/client` | Oficial via Marketplace |
| **Ponto de Atenção no Free Tier** | Projeto pausa após 7 dias sem nenhuma requisição (facilmente evitável com tráfego real das LPs ou cron diário na Vercel) | Requer montar e manter toda a camada de Auth + Sessão separadamente | Limite de 500 conexões simultâneas em serverless + exige Auth separada |

### Veredito Técnico: **Supabase é a melhor opção gratuita para a v2.0**

Para este projeto, o grande salto da v2.0 não é apenas "trocar a Planilha por um banco" — é introduzir **login individual, perfis de usuário (RBAC), isolamento por unidade (SESI/SENAI), auditoria e analytics escalável**.

Com o **Supabase**:
1. Você resolve **Banco de Dados (PostgreSQL) + Autenticação (Auth/JWT) + Permissões (RLS) + Storage (opcional)** em **uma única conta gratuita**.
2. A tabela `link_pages` combina o melhor dos dois mundos: colunas relacionais fortes (`id`, `slug`, `workspace_id`, `created_by`, `status`) com colunas `JSONB` para configurações visuais (`brand`, `social_bar`, `design`, `links`), preservando compatibilidade direta com o `embed.js`.
3. A tabela `click_events` suporta **centenas de milhares de cliques** com agregações instantâneas no banco (via SQL/RPC), eliminando o limite de 5.000 linhas do Google Sheets.

> **Dica de Produção (Evitando pausa do Free Tier):** Como as LPs do RD Station consultam `/api/tree` continuamente, o banco tende a permanecer ativo naturalmente. Como garantia extra, configure um **Vercel Cron Job** diário (`0 8 * * *`) chamando `/api/health` que executa `SELECT 1` no Supabase.

---

## 4. Arquitetura Alvo — RD Links Studio v2.0 (Supabase + Vercel + RBAC)

```mermaid
flowchart TB
    subgraph Client["Frontend (Painel Administrativo)"]
        APP["SPA / Next.js ou Vanilla + @supabase/supabase-js"]
        LOGIN["Login Individual (E-mail/Senha ou Google SSO)"]
    end

    subgraph VercelAPI["Vercel Serverless Functions (/api/*)"]
        PUB_TREE["GET /api/tree?id=slug (Público + Edge Cache 60s)"]
        PUB_TRACK["POST /api/track (Público + Rate Limit + Validação)"]
        PRIV_SIGN["POST /api/cloudinary-sign (Autenticado: Editor+)"]
        PRIV_USERS["GET/POST/PATCH /api/admin/users (Autenticado: Admin)"]
        CRON["GET /api/health (Cron diário anti-pausa)"]
    end

    subgraph Supabase["Supabase (PostgreSQL + Auth + RLS)"]
        SAUTH["Supabase Auth (JWT + Sessões + Reset de Senha)"]
        RLS["Row Level Security (Políticas por Role & Workspace)"]
        DB_WS["workspaces"]
        DB_PROF["profiles (role, workspace_id)"]
        DB_PAGES["link_pages (JSONB + status)"]
        DB_CLICKS["click_events (Particionado / Indexado)"]
        DB_AUDIT["audit_logs"]
    end

    subgraph RD["RD Station Marketing (Inalterado!)"]
        EMBED["<div data-rd-links='slug'> + embed.js"]
    end

    LOGIN --> SAUTH
    APP -- "JWT Bearer" --> RLS
    APP -- "Upload assinado" --> PRIV_SIGN
    APP -- "Gestão de equipe" --> PRIV_USERS
    RLS --> DB_WS
    RLS --> DB_PROF
    RLS --> DB_PAGES
    RLS --> DB_CLICKS
    RLS --> DB_AUDIT

    EMBED -- "Leitura pública" --> PUB_TREE
    EMBED -- "Registro de clique" --> PUB_TRACK
    PUB_TREE -- "Service Role (Somente leitura publicada)" --> DB_PAGES
    PUB_TRACK -- "Service Role (Insert validado)" --> DB_CLICKS
    CRON --> DB_PAGES
```

---

## 5. Modelagem do Banco de Dados (SQL Pronto para Supabase)

O script abaixo pode ser executado diretamente no **SQL Editor** do Supabase para criar toda a estrutura da v2.0, incluindo índices de performance e triggers de auditoria.

```sql
-- ============================================================================
-- RD LINKS STUDIO v2.0 — SCHEMA POSTGRESQL (SUPABASE)
-- ============================================================================

-- 1. Enum de Perfis de Usuário (RBAC)
CREATE TYPE public.user_role AS ENUM (
  'super_admin', -- Acesso total a todas as unidades e configurações globais
  'admin',       -- Gerencia usuários, páginas e analytics da sua unidade (workspace)
  'editor',      -- Cria, edita e publica páginas de links da sua unidade
  'viewer'       -- Apenas visualiza páginas e acessa os dashboards/relatórios
);

-- 2. Workspaces / Unidades (Ex.: SENAI Alagoas, SESI Alagoas, FIEA, IEL)
CREATE TABLE public.workspaces (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 3. Perfis de Usuários (vinculado 1:1 ao auth.users do Supabase)
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  role public.user_role NOT NULL DEFAULT 'viewer',
  workspace_id UUID REFERENCES public.workspaces(id) ON DELETE SET NULL,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 4. Páginas de Links (substitui a aba "Trees" da Planilha Google)
CREATE TABLE public.link_pages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID NOT NULL REFERENCES public.workspaces(id) ON DELETE RESTRICT,
  slug TEXT UNIQUE NOT NULL CHECK (slug ~ '^[a-z0-9][a-z0-9_-]{1,63}$'),
  name TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published', 'archived')),
  brand JSONB NOT NULL DEFAULT '{}'::jsonb,
  social_bar JSONB NOT NULL DEFAULT '{"enabled":true,"color":"#ffffff","size":26,"items":[]}'::jsonb,
  design JSONB NOT NULL DEFAULT '{}'::jsonb,
  links JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  updated_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_link_pages_workspace ON public.link_pages(workspace_id);
CREATE INDEX idx_link_pages_slug_status ON public.link_pages(slug, status);

-- 5. Eventos de Cliques (substitui a aba "Cliques" da Planilha Google)
CREATE TABLE public.click_events (
  id BIGSERIAL PRIMARY KEY,
  page_id UUID REFERENCES public.link_pages(id) ON DELETE CASCADE,
  tree_slug TEXT NOT NULL,
  button_id TEXT NOT NULL,
  button_label TEXT NOT NULL,
  gtm_event TEXT,
  gtm_category TEXT,
  button_url TEXT,
  page_url TEXT,
  utm_source TEXT NOT NULL DEFAULT '(direto)',
  utm_medium TEXT DEFAULT '',
  utm_campaign TEXT DEFAULT '',
  device TEXT NOT NULL DEFAULT 'Desktop' CHECK (device IN ('Mobile', 'Desktop', 'Preview')),
  ip_hash TEXT, -- Hash SHA-256 truncado (LGPD: nunca armazenar IP em texto puro!)
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_clicks_page_date ON public.click_events(page_id, created_at DESC);
CREATE INDEX idx_clicks_slug_date ON public.click_events(tree_slug, created_at DESC);
CREATE INDEX idx_clicks_utm ON public.click_events(utm_source);

-- 6. Trilha de Auditoria (Quem fez o quê e quando)
CREATE TABLE public.audit_logs (
  id BIGSERIAL PRIMARY KEY,
  actor_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  workspace_id UUID REFERENCES public.workspaces(id) ON DELETE SET NULL,
  action TEXT NOT NULL,       -- Ex.: 'page.created', 'page.updated', 'page.deleted', 'user.role_changed'
  target_type TEXT NOT NULL,  -- Ex.: 'link_page', 'profile'
  target_id TEXT NOT NULL,
  metadata JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_audit_workspace_date ON public.audit_logs(workspace_id, created_at DESC);
```

---

## 6. Perfis de Usuários (RBAC) e Políticas de Segurança (RLS)

### 6.1 Matriz de Permissões por Perfil

| Ação / Recurso | `viewer` (Leitor) | `editor` (Marketing) | `admin` (Gestor Unidade) | `super_admin` (TI / Geral) |
|---|:---:|:---:|:---:|:---:|
| Ver páginas de links da sua unidade | ✅ | ✅ | ✅ | ✅ (Todas) |
| Acessar Dashboard Geral e da Página + Exportar CSV | ✅ | ✅ | ✅ | ✅ (Todas) |
| Copiar código Embed RD | ✅ | ✅ | ✅ | ✅ |
| Criar, editar e duplicar páginas de links | ❌ | ✅ | ✅ | ✅ |
| Fazer upload de imagens (Cloudinary assinado) | ❌ | ✅ | ✅ | ✅ |
| Excluir / arquivar páginas de links | ❌ | ❌ *(ou só próprias)* | ✅ | ✅ |
| Convidar, desativar e alterar perfis de usuários | ❌ | ❌ | ✅ *(sua unidade)* | ✅ (Todas) |
| Ver Trilha de Auditoria (`audit_logs`) | ❌ | ❌ | ✅ *(sua unidade)* | ✅ (Todas) |
| Criar/gerenciar Workspaces (SESI, SENAI, IEL...) | ❌ | ❌ | ❌ | ✅ |

### 6.2 Políticas de Row Level Security (RLS) no Supabase

O grande diferencial do PostgreSQL/Supabase é que **mesmo que alguém manipule requisições no navegador**, o próprio banco rejeita qualquer operação fora do perfil do usuário autenticado:

```sql
-- Funções auxiliares para checar perfil e workspace do usuário logado
CREATE OR REPLACE FUNCTION public.current_user_role()
RETURNS public.user_role LANGUAGE sql STABLE SECURITY DEFINER AS $$
  SELECT role FROM public.profiles WHERE id = auth.uid() AND is_active = true;
$$;

CREATE OR REPLACE FUNCTION public.current_user_workspace()
RETURNS UUID LANGUAGE sql STABLE SECURITY DEFINER AS $$
  SELECT workspace_id FROM public.profiles WHERE id = auth.uid() AND is_active = true;
$$;

-- Ativar RLS em todas as tabelas sensíveis
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.link_pages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.click_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

-- LINK_PAGES: Leitura para usuários ativos do mesmo workspace (ou super_admin)
CREATE POLICY "pages_select_workspace" ON public.link_pages
  FOR SELECT TO authenticated
  USING (
    public.current_user_role() = 'super_admin'
    OR workspace_id = public.current_user_workspace()
  );

-- LINK_PAGES: Criação e edição apenas para editor, admin ou super_admin
CREATE POLICY "pages_write_editors" ON public.link_pages
  FOR INSERT TO authenticated
  WITH CHECK (
    public.current_user_role() IN ('editor', 'admin', 'super_admin')
    AND (public.current_user_role() = 'super_admin' OR workspace_id = public.current_user_workspace())
  );

CREATE POLICY "pages_update_editors" ON public.link_pages
  FOR UPDATE TO authenticated
  USING (
    public.current_user_role() IN ('editor', 'admin', 'super_admin')
    AND (public.current_user_role() = 'super_admin' OR workspace_id = public.current_user_workspace())
  );

-- LINK_PAGES: Exclusão apenas para admin ou super_admin
CREATE POLICY "pages_delete_admins" ON public.link_pages
  FOR DELETE TO authenticated
  USING (
    public.current_user_role() IN ('admin', 'super_admin')
    AND (public.current_user_role() = 'super_admin' OR workspace_id = public.current_user_workspace())
  );

-- CLICK_EVENTS: Leitura apenas para usuários autenticados da unidade dona da página
CREATE POLICY "clicks_select_workspace" ON public.click_events
  FOR SELECT TO authenticated
  USING (
    public.current_user_role() = 'super_admin'
    OR EXISTS (
      SELECT 1 FROM public.link_pages lp
      WHERE lp.id = click_events.page_id
        AND lp.workspace_id = public.current_user_workspace()
    )
  );
```

### 6.3 Boas Práticas Adicionais de Segurança na v2.0
1. **Separação estrita de chaves na Vercel:**
   - `SUPABASE_ANON_KEY`: pública, segura para o navegador porque respeita 100% das regras de RLS.
   - `SUPABASE_SERVICE_ROLE_KEY`: **exclusiva das Serverless Functions** (`api/tree.js`, `api/track.js`, `api/admin/users.js`), nunca enviada ao front-end.
2. **Proteção do endpoint público de cliques (`POST /api/track`):**
   - Validar que `tree_slug` existe em `link_pages` com `status = 'published'` antes de inserir.
   - Limitar tamanho do payload (máx. 2 KB) e sanitizar strings.
   - Aplicar **Rate Limiting** básico (ex.: Upstash Redis ou cabeçalho `x-forwarded-for` + hash) para evitar flood/bot inflando métricas.
   - Conformidade **LGPD:** não salvar IP em texto puro; se precisar detectar cliques duplicados, usar apenas `SHA-256(ip + salt_diario)`.
3. **Upload assinado no Cloudinary (`POST /api/cloudinary-sign`):**
   - Trocar o preset *unsigned* por *signed upload*. O painel envia o JWT do usuário logado para `/api/cloudinary-sign`; a Vercel valida se o perfil é `editor`+, gera a assinatura com `CLOUDINARY_API_SECRET` e autoriza o upload.
4. **Sanitização de URLs:**
   - Validar que URLs de botões e redes sociais aceitem apenas `https://`, `http://`, `mailto:`, `tel:` ou âncoras `#...` (bloqueando `javascript:` contra XSS).

---

## 7. Contratos de API na Vercel (v2.0)

| Endpoint | Método | Autenticação | Função |
|---|---|---|---|
| `/api/tree?id=<slug>` | `GET` | Pública | Retorna o JSON da página `published` + `webhookUrl: "https://linktree-rd.vercel.app/api/track"`. Mantém **100% de compatibilidade** com o `embed.js` já instalado nas LPs do RD Station. |
| `/api/track` | `POST` | Pública (validada) | Recebe o `navigator.sendBeacon` dos cliques das LPs do RD e grava em `click_events`. |
| `/api/analytics` | `GET` | JWT (`viewer`+) | Executa consultas agregadas no Postgres (totais, tendência diária, top botões, UTMs, Mobile/Desktop) filtradas por workspace/página/período. |
| `/api/cloudinary-sign` | `POST` | JWT (`editor`+) | Gera assinatura temporária para upload seguro de imagens no Cloudinary. |
| `/api/admin/users` | `GET` / `POST` / `PATCH` | JWT (`admin`+) | Lista equipe, envia convite por e-mail via Supabase Auth Admin API, altera `role` ou desativa acesso. |
| `/api/health` | `GET` | Cron Secret | Executa consulta leve (`SELECT 1`) para manter o banco ativo e monitorar disponibilidade. |

---

## 8. Plano de Migração Zero-Downtime (v1.0 → v2.0)

Como o `embed.js` já busca os dados através da API intermediária `/api/tree?id=<slug>`, **nenhuma Landing Page publicada no RD Station precisará ter o código HTML alterado** durante a migração!

### Fase 1 — Provisionamento (Dia 1)
1. Criar projeto gratuito no [Supabase](https://supabase.com) (região `South America (São Paulo)` para menor latência em Alagoas/Brasil).
2. Executar o SQL da **Seção 5** e as políticas RLS da **Seção 6.2**.
3. Criar os workspaces iniciais (`senai-alagoas`, `sesi-alagoas`) e o primeiro usuário `super_admin`.
4. Conectar o Supabase ao projeto na **Vercel** (ou adicionar `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` em *Settings → Environment Variables*).

### Fase 2 — Migração dos Dados Históricos (Dia 2)
1. Exportar as abas `Trees` e `Cliques` da Planilha Google em JSON/CSV.
2. Rodar um script Node.js único (`scripts/migrate-from-sheets.js`) para:
   - Inserir cada árvore da aba `Trees` na tabela `link_pages`.
   - Importar em lote (`batch insert` de 500 linhas) o histórico da aba `Cliques` em `click_events`.
3. Validar contagens no Dashboard comparando v1.0 vs. v2.0.

### Fase 3 — Virada do Backend & Painel (Dia 3–4)
1. Atualizar `api/tree.js` para ler de `link_pages` no Supabase (mantendo o mesmo formato JSON de resposta e apontando `webhookUrl` para `/api/track`).
2. Criar `api/track.js` para receber os cliques das LPs.
3. Substituir a tela de "Senha Base" no `index.html`/`app.js` pelo login do Supabase Auth (e-mail + senha, botão "Esqueci minha senha" e gestão de sessão automática).
4. Adicionar tela **"👥 Equipe & Perfis"** visível apenas para `admin` e `super_admin`, ocultando botões de edição/exclusão para usuários `viewer`.

### Fase 4 — Hardening & Go-Live (Dia 5)
1. Ativar upload assinado no Cloudinary (`/api/cloudinary-sign`) e desativar o preset unsigned antigo.
2. Configurar Vercel Cron diário em `/api/health`.
3. Testar todos os 4 perfis (`viewer`, `editor`, `admin`, `super_admin`) em ambiente de Preview da Vercel antes de promover para produção.
4. Manter a Planilha Google antiga como backup somente-leitura por 30 dias após a virada.

---

## 9. Checklist Rápido de Variáveis de Ambiente (v2.0 na Vercel)

```env
# Supabase
SUPABASE_URL=https://seu-projeto.supabase.co
SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Cloudinary (Upload Assinado)
CLOUDINARY_CLOUD_NAME=ectonvjw
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...

# Saúde / Cron
CRON_SECRET=uma-chave-aleatoria-segura
```

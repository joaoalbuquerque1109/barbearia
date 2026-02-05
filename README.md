# Barbearia Individual (Next.js + Supabase)

Aplicação SaaS para gestão de uma barbearia individual, baseada em Next.js 14+ (App Router), Supabase e pronta para deploy no Vercel.

## Requisitos
- Node.js 20+
- Projeto Supabase com as tabelas do `database/schema.sql`

## Rodando localmente
1. Instale dependências:
   ```bash
   npm install
   ```
2. Crie `.env.local` com as variáveis abaixo.
3. Execute:
   ```bash
   npm run dev
   ```

## Variáveis de ambiente
```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

DEV_ADMIN_ENABLED=true
DEV_ADMIN_EMAIL=
DEV_ADMIN_SECRET=

TWILIO_ACCOUNT_SID=
TWILIO_AUTH_TOKEN=
TWILIO_WHATSAPP_FROM=whatsapp:+14155238886
```

> Se as variáveis do Twilio não forem preenchidas, o envio de WhatsApp é ignorado com log de aviso, sem quebrar a aplicação.

## Deploy na Vercel
1. Importe o repositório no Vercel.
2. Configure as mesmas variáveis de ambiente em **Project Settings > Environment Variables**.
3. Deploy padrão (`next build`) com Node runtime.

## RBAC
- `SHOP_ADMIN`: acesso completo da barbearia.
- `BARBEIRO`: sem menus de Serviços/Barbeiros; pode acessar Pendentes e Relatório; confirma/recusa agendamentos.
- `CLIENTE`: solicita agendamento e recebe notificações.
- `DEV_SUPERADMIN`: fora do banco, controlado por ENV (`DEV_ADMIN_*`).

## Fluxo de agendamento
1. Cliente cria agendamento (`PENDING_CONFIRMATION`).
2. Barbeiro recebe notificação in-app e tentativa de WhatsApp.
3. Barbeiro confirma (`CONFIRMED`) ou recusa (`REJECTED`).
4. Cliente recebe notificação in-app e tentativa de WhatsApp.

## Endpoints principais
- `POST /api/agendamentos`
- `PATCH /api/agendamentos/:id/status`
- `POST /api/servicos`
- `PATCH|DELETE /api/servicos/:id`
- `POST /api/barbeiros`
- `DELETE /api/barbeiros/:id`
- `PATCH /api/notifications/:id/read`

## Observações importantes
- Não há seed/mock no projeto.
- UI deve renderizar apenas dados reais do banco.
- Não há uso de GPS/geolocalização.

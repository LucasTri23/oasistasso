# Oásis Beauty — Roadmap da plataforma (SaaS)

Este repositório é a **fase 1**: o site institucional estático (GitHub Pages). Ele já foi montado pensando na **fase 2**: um painel onde o James e a equipe gerenciam agendamentos, clientes e serviços.

Base da fase 2: [teusdrz/hairbooking-saas](https://github.com/teusdrz/hairbooking-saas) (Next.js + React + TypeScript + Tailwind + Framer Motion). Esse repositório hoje é só front-end (landing + fluxo de agendamento em 4 etapas), então o back-end precisa ser adicionado. Sugestão: **Supabase** (Postgres, Auth, Realtime, Storage) + deploy na **Vercel**.

---

## O que já está preparado no site

| No site hoje | Vira no SaaS |
|---|---|
| `js/data.js` → `services`, `professionals`, `hours` | Tabelas `services`, `professionals`, `business_hours` lidas pela API |
| Widget "Reserve o seu momento" com 4 etapas (serviço → profissional → data/hora → dados) | Mesmo fluxo do hairbooking-saas, gravando em `appointments` |
| Horários "ocupados" fictícios (gerados no front) | `GET /api/availability?service&pro&date`, calculado pela agenda real |
| Botão final abre o WhatsApp com a mensagem pronta | `POST /api/appointments` + confirmação automática no WhatsApp |
| Campo `duration` de cada serviço | Usado para bloquear o tempo certo na agenda |

Para ligar o widget ao SaaS, troque apenas duas funções em `js/main.js`, `initBooking()`: `renderTimes()` (buscar a disponibilidade) e `finish()` (criar o agendamento).

---

## Fases

### Fase 1: Site (este repositório) ✅
- Site institucional animado, responsivo e acessível (movimento reduzido respeitado)
- Agendamento pelo WhatsApp com a mensagem já montada
- Hospedagem gratuita no GitHub Pages

### Fase 2: Painel do salão (MVP)
- **Login** da equipe (Supabase Auth), com papéis `owner`, `staff` e `reception`
- **Agenda** do dia e da semana por profissional (arrastar para remarcar)
- **Cadastro** de serviços (preço, duração, categoria, foto) e de profissionais (serviços que cada uma faz, horários e folgas)
- **Clientes**: histórico de atendimentos, fórmulas de coloração, preferências e aniversário
- **Agendamento online** no site, ligado à agenda real
- **Lembretes** pelo WhatsApp 24h antes e confirmação de presença

### Fase 3: Gestão
- Comandas, caixa e formas de pagamento
- Comissão por profissional
- Relatórios: faturamento, ticket médio, serviços mais vendidos, taxa de faltas
- Estoque de produtos (Kérastase etc.)
- Pacotes e planos de assinatura (o hairbooking-saas já tem a tela de planos)

### Fase 4: Fidelização
- Programa de pontos e cashback
- Campanhas automáticas ("faz 45 dias da sua última coloração")
- Avaliação pós-atendimento com convite para avaliar no Google

---

## Modelo de dados (rascunho)

```sql
professionals   (id, name, role, photo_url, active)
services        (id, name, category, description, duration_min, price_cents, image_url, active)
professional_services (professional_id, service_id)
business_hours  (weekday, opens_at, closes_at)          -- horário do salão
staff_hours     (professional_id, weekday, start, end)  -- escala individual
time_off        (professional_id, starts_at, ends_at, reason)
clients         (id, name, phone, email, birthday, notes, created_at)
appointments    (id, client_id, professional_id, service_id, starts_at, ends_at,
                 status: pending|confirmed|done|no_show|canceled,
                 source: site|whatsapp|instagram|balcao, notes)
```

Regras de segurança (RLS): o público só pode **ler** serviços e profissionais e **criar** agendamento pendente. Ver e editar a agenda exige login da equipe.

## Stack sugerida
- **Front**: Next.js (base hairbooking-saas) + Tailwind + Framer Motion
- **Back**: Supabase (Postgres + RLS + Auth + Edge Functions)
- **WhatsApp**: API oficial da Meta (Cloud API) ou um provedor como Z-API para lembretes
- **Deploy**: Vercel (painel) e GitHub Pages ou Vercel (site)

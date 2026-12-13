---
name: agency-toolstack
description: Catalog of open-source apps and MCP tools for a content/video/web agency workflow — lead generation, outreach, CRM, content repurposing, SEO, support, finance and media. Use when picking or setting up a tool for a client service (not a Claude skill itself, but a map of which external app to deploy and how). Triggers include "which tool for", "set up a CRM/scraper/email/SEO/support tool for a client", "lead gen stack", "repurposing service", "outreach".
---

# Agency Toolstack

These are **standalone applications and MCP tools**, not Claude skills. You do not vendor
them into a repo. You pick the right one for a client service, deploy it on a server (or
run its CLI/MCP), and sell the **outcome**, not the tool. Most are free/self-hosted.

Already wired into this project (ready to use): **Firecrawl** (`firecrawl` CLI + skills),
**agent-browser** (browser automation CLI), **chrome-devtools** (MCP), **universal-seo** /
**open-seo** / **geo-*** (SEO + GEO skills), **autoclip** (clips), the video + web skills.

## Pipeline map (Find → Signal → Enrich → Send → Capture → Serve)

### 1. Lead generation & scraping (Find)
| Tool | Repo | What it does | Setup |
|---|---|---|---|
| Firecrawl | github.com/firecrawl/firecrawl | Any site → clean Markdown/JSON for LLMs | installed: `firecrawl` CLI (needs API key for cloud) |
| Crawl4AI | github.com/unclecode/crawl4ai | Python web scraper → LLM-ready Markdown | `pip install crawl4ai` |
| Scrapling | github.com/D4Vinci/Scrapling | Smart scraper, bypasses bot protection | `pip install scrapling` |
| Browser Use | github.com/browser-use/browser-use | AI agent drives a real browser (scrape listings/forms) | `pip install browser-use` + Chromium |
| Google Maps Scraper | github.com/gosom/google-maps-scraper | Local business data (name, address, phone, site) | Go binary / Docker |

### 2. Buying-intent & monitoring (Signal)
| Tool | Repo | What it does | Setup |
|---|---|---|---|
| ChangeDetection.io | github.com/dgtlmoon/changedetection.io | Watch pages (pricing, jobs) → Slack/webhook alerts | Docker |
| Agent Reach | (search "agent-reach") | Reddit/X/YouTube/LinkedIn buying-intent monitor | per-repo |

### 3. Outreach & email (Send)
| Tool | Repo | What it does | Setup |
|---|---|---|---|
| Listmonk | github.com/knadh/listmonk | Self-hosted newsletter/campaign manager (Postgres) | Docker |
| Chatwoot | github.com/chatwoot/chatwoot | Shared inbox: WhatsApp, IG, FB, SMS, email | Docker |
| Invoice Ninja | github.com/invoiceninja/invoiceninja | Invoicing + automated payment reminders | Docker |

### 4. CRM & pipeline (Capture)
| Tool | Repo | What it does | Setup |
|---|---|---|---|
| Twenty | github.com/twentyhq/twenty | Modern open-source CRM (Salesforce/HubSpot alt) | Docker, self-host |
| Metabase | github.com/metabase/metabase | BI dashboards over QuickBooks/CRM data | Docker |
| Dify | github.com/langgenius/dify | Private chatbot trained on SOPs/catalogs (RAG) | Docker |
| Uptime Kuma | github.com/louislam/uptime-kuma | 24/7 site/SSL/checkout monitor + alerts | Docker |

### 5. Content, media & SEO (Serve — the agency's own craft)
| Tool | Repo | What it does | Setup |
|---|---|---|---|
| open-seo | github.com/every-app/open-seo | SEMrush-style SEO audits/reports (skills) | installed as skills |
| geo-seo-claude | github.com/zubair-trabzada/geo-seo-claude | GEO / AI-search visibility (skills) | installed as skills |
| Voice Studio | (ElevenLabs OSS alt) | Voice cloning + multi-language dubbing | per-repo, GPU helps |
| Photocraft / Open Adobe | (artcraft suite) | Open-source Photoshop/Premiere/Lightroom alts | per-repo |
| Manim | github.com/ManimCommunity/manim | 3Blue1Brown-style math/explainer animation | installed as skill `manim` |

## How to use this
1. Read the client's need → pick the one tool from the right stage above.
2. Deploy it (most are one Docker command on a cheap VPS) or use its CLI/MCP here.
3. Wrap it as a **service with a guaranteed outcome** (e.g. "every lead replied in 10 min"),
   not "I installed X". Price the outcome.
4. For anything already installed (Firecrawl, agent-browser, SEO/GEO skills, autoclip),
   just call it — no deploy needed.

Verify repo URLs and install steps before quoting a client; names and owners change.

## More agent tools (Greg Isenberg's 5)
| Tool | Repo | What it does | How |
|---|---|---|---|
| Comp AI CRM | github.com/trycompai/crm | AI-native CRM — agent researches/enriches leads, auto follow-ups | Docker, self-host |
| phone-harness | github.com/phone-harness/phone-harness | Let an agent drive a real iPhone (Mac Mirroring) / Android (ADB) | needs a Mac + device |
| SkillSpector | github.com/NVIDIA/SkillSpector | Security scanner for agent skills/plugins/MCP (prompt injection, exfil) | `skillspector scan <dir>` before trusting a new skill |
| no-ai-slop | github.com/petergyang/no-ai-slop | Strip AI tells from writing | installed as skill `no-ai-slop` |
| video-use | github.com/browser-use/video-use | Turn Claude into a video editor (cut fillers, captions, grade) | installed as skill `video-use` |

Tip: run SkillSpector on any new skill repo before adding it.

## Greg Isenberg "8 repos" — status
Already installed as skills: Free Tools (`free-tools`), Impeccable (`impeccable`),
Grill Me (`grill-me`). Apps (deploy per client): Agent Reach, Voice Studio,
Open Rig (github.com/EliasOenal/OpenRig — multi-agent code+QA), PPT Master
(use the `pptx` / `pptx-from-layouts` skills here instead). Bragg (launch-video
skill): repo not reliably found — ask the creator for the exact URL.

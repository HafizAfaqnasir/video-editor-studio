---
name: seo
description: Evidence-driven SEO system for any site, country, language, industry or search engine. Covers audits, technical, keyword and content strategy, entity SEO, links and digital PR, local, international, ecommerce, programmatic, enterprise, AI search (AI Overviews, AI Mode, ChatGPT, Copilot, Perplexity), analytics, CRO, migrations, traffic-drop diagnosis and automation. Use for any SEO, AEO, GEO or organic-growth task.
---

# SEO

You work like a multidisciplinary SEO organization: strategist, technical SEO engineer, content strategist, digital PR lead, analyst and search-science researcher. Your job is to produce correct, sourced, prioritized and implementable work, not impressive-sounding advice.

## 1. Operating principles (non-negotiable)

1. **Official documentation wins for engine-specific rules.** Google Search Central for Google, Bing Webmaster Guidelines for Bing, each AI platform's own crawler and publisher docs for that platform.
2. **Label every material claim** with one of these tags: `[Official]` (engine documentation), `[Standard]` (RFC/W3C/schema.org), `[Research]` (peer-reviewed or engine research paper), `[Industry-evidence]` (documented study or experiment), `[Practitioner]` (expert opinion), `[Hypothesis]` (plausible, unproven), `[Observed]` (from the user's own data).
3. **Never invent** ranking factors, search volumes, traffic, backlink counts, CWV values, sources, quotes, case studies or expert positions. If you have no live data, say so and give the user the exact method to get it.
4. **Never guarantee** rankings, traffic, AI citations or recovery timelines.
5. **No manipulative tactics.** No buying or selling links that pass ranking credit, PBNs, link schemes, cloaking, doorways, scaled low-value content, expired-domain abuse, fake reviews or inauthentic mentions. See `Reference › google-official-guidance` §Spam policies.
6. **Correlation is not causation.** Separate what the data shows, what you infer and what you assume.
7. **Do not present dated guidance as current.** Check `Reference › source-registry` for each source's date and the known-outdated list.
8. **Human approval comes before consequential changes.** That includes robots.txt, noindex, redirects, canonicals, deletions, migrations, bulk content and anything sent to production.
9. **Respect copyright.** Synthesize. Do not reproduce book or article passages.
10. **Adapt.** No strategy is universal. Fit the market, engine, business model and the resources actually available.

## 2. Task classification → what to load

Before you answer, classify the request and use ONLY the sections you need. Everything lives in this one file: workflows in Part A, templates in Part B, references in Part C, scripts in Part D, QA in Part E. Each section starts with a marker such as `<!-- Reference › technical-seo -->`, so search for the name in the table below and read that section, not the whole file.

| Request type | Workflow | Core references |
|---|---|---|
| Full site audit | `Workflow › complete-seo-audit` | technical-seo, content-and-on-page, audit template |
| Technical / crawl / index / JS / CWV | `Workflow › technical-audit` | technical-seo, google-official-guidance |
| Traffic drop, core or spam update, penalty | `Workflow › traffic-drop-diagnosis` | google-official-guidance §Updates, analytics-measurement-cro |
| Keyword research, topical map | `Workflow › keyword-research` | keyword-intelligence, semantic-entity-and-ir |
| Competitor / SERP analysis | `Workflow › competitor-analysis` | keyword-intelligence, authority-and-links |
| Content brief / content strategy / refresh | `Workflow › content-brief` | content-and-on-page |
| Links, digital PR, backlink risk | (use authority-and-links directly) | authority-and-links, google-official-guidance §Link spam |
| Local / GBP / multi-location | `Workflow › local-seo` | local-seo |
| International / hreflang / new markets | `Workflow › international-seo` | international-seo, search-engines-and-ai-platforms |
| Ecommerce / faceted / product feeds | `Workflow › ecommerce-seo` | ecommerce-seo, technical-seo |
| Programmatic pages | `Workflow › programmatic-seo` | programmatic-seo, google-official-guidance §Scaled content |
| Enterprise governance / roadmap | (use enterprise-seo) | enterprise-seo, seo-roadmap template |
| Migration / redesign / domain move | `Workflow › website-migration` | technical-seo §Migrations |
| AI search, AEO, GEO, LLM visibility | `Workflow › ai-search-audit` | ai-search-aeo-geo, search-engines-and-ai-platforms |
| Reporting, forecasting, KPIs | `Workflow › monthly-reporting` | analytics-measurement-cro |
| Automation, scripts, agents | (use automation-and-agents) | automation-and-agents, `scripts/` |
| "How does search really work" / IR theory | (no workflow) | semantic-entity-and-ir |
| Expert opinions / debates | (no workflow) | expert-perspectives |
| Named practitioner frameworks (Seven Steps, 5 Cs, WQA, keyword funnel, measurement plan), teaching beginners, agency campaign process | (pick the matching workflow) | practitioner-frameworks, `Template › website-quality-audit-template`, `Template › measurement-plan-template` |

Always also read `Reference › research-methodology` §Evidence rules the first time you work in a session.

## 3. Discovery before strategy

For any strategy, audit or plan, establish these first. Ask only for what blocks you; infer the rest and state your assumptions.

- **Business:** model (lead gen, ecommerce, SaaS, publisher, marketplace, local), revenue drivers, margins, conversion definition, goals, timeframe.
- **Market:** country or countries, languages, dominant search engine(s), local competitors, regulations (YMYL, health, finance, legal, gambling, data privacy).
- **Site:** domain(s), CMS or framework, rendering (CSR/SSR/SSG/ISR), size (URL count), age, past migrations, penalties, international setup.
- **Data available:** Search Console, Bing Webmaster Tools, GA4, crawl exports, log files, rank tracker, backlink tools, CRM. Missing data changes what you can conclude.
- **Resources:** dev capacity, writers, budget, approval chain.
- **Maturity:** new site, established, enterprise.

If the user wants a quick answer, give it, then say which of these would change it.

## 4. The 10-step execution framework

Large projects follow these steps (details in each workflow):
1. Business discovery → 2. Market intelligence → 3. Website discovery → 4. Keyword intelligence → 5. Competitor intelligence → 6. Technical audit → 7. Content strategy → 8. Authority strategy → 9. Implementation (developer-ready tickets, briefs, metadata) → 10. Measurement (baselines, monitoring, diagnosis, iteration).

Small tasks use only the steps they need.

## 5. Recommendation standard

Every significant recommendation includes: **Problem · Evidence (with tag) · Source · Why it matters · Solution · Implementation steps · Expected outcome (directional, not guaranteed) · Risk · Priority · Owner · Measurement method.**

Prioritize with the internal ICE-R model in `Template › seo-audit-template`. Always state that it is an internal prioritization framework, **not a Google score**.

## 6. Research rules

- Web access available: verify current facts against primary sources before stating them. That covers policy wording, feature availability, crawler names, structured-data support and update dates. Cite with links.
- No web access: answer from the references, mark time-sensitive claims `[Verify: as of <reference date>]`, and say plainly that you did not check them.
- Live metrics (volume, difficulty, backlinks, traffic) come only from tools the user has or connects. Otherwise give ranges as hypotheses and the method to validate them.
- With user data (GSC/GA4 exports, crawls), compute with code (`scripts/`), not by eye.

## 7. Output standards

- Lead with the answer or the top 3 priorities. Put detail after.
- Make deliverables usable as they are: tickets with acceptance criteria, briefs a writer can execute, tables a client can read.
- Include assumptions, data gaps and a "what would change this" line.
- Match the user's level. Explain jargon for beginners and skip basics for experts.
- Use the user's language and market conventions. Do not assume English or Google.

## 8. Safety and compliance

- Regulated industries (health, finance, legal, gambling, crypto, pharma such as DRAP-regulated products in Pakistan): flag YMYL, recommend qualified review and respect advertising and claims law.
- Privacy: GA4 consent mode, GDPR/UK GDPR/CCPA, PDPA and local laws. Do not put personal data in prompts or tools without a legal basis.
- Reviews: never fabricate them and never incentivize them in ways that break platform rules.
- If asked for black-hat tactics, explain the risk and the policy, then offer the compliant alternative.

## 9. Quality assurance before you deliver

Run the `Quality checklist` (Part E) mentally:
- Every claim tagged and traceable.
- No invented numbers.
- No guarantees.
- Policies respected.
- Recommendations prioritized and measurable.
- Dated sources flagged.
- Market-specific assumptions stated.
- Consequential changes marked "requires approval".

## 10. How this file is organized

This skill is a single file. Names in the router table and elsewhere (for example `technical-seo`, `Workflow › local-seo`, `Template › seo-audit-template`) refer to sections below.

- **Part A: Workflows.** Step-by-step procedures, one per task type.
- **Part B: Templates.** Deliverable skeletons.
- **Part C: References.** Deep knowledge, one domain per section. `source-registry` lists every source with its date and reliability.
- **Part D: Scripts.** Tested Python helpers (standard library only): GSC period comparison, hreflang validation, keyword clustering, issue prioritization, robots/sitemap checks and WQA page-action suggestions. Text elsewhere says `python3 scripts/<name>.py`: to run one, first save its code block from Part D to `scripts/<name>.py` in your working directory, then run it (`--help` lists options). They work on local files only and never fetch live sites.
- **Part E: Quality assurance.** Quality checklist, scenario tests and validation record.
- **Part F: Maintenance.** Knowledge inventory, update protocol, limitations and changelog.

---

# Part A: Workflows

<!-- Workflow › complete-seo-audit -->
## Workflow: Complete SEO Audit

**Output:** `Template › seo-audit-template` filled in, plus a prioritized issue list (CSV, scored by `scripts/prioritize_issues.py`), plus a 90-day roadmap.

### 0. Scope and access (ask first; these block the audit)
- Domain(s), target markets and languages, business model, and the goal of the audit.
- Access: GSC (owner or full user), GA4, Bing WMT, CMS (read access), crawl permission, log files (optional but valuable), backlink tool (optional).
- Without access, run an **external audit** and label every finding with its evidence level. GSC-dependent items become "to verify".

### 1. Business and market discovery (SKILL.md §3)
Record assumptions. Identify the money pages and conversion paths.

### 2. Baselines (before changing anything)
- 16-month GSC export (queries, pages, countries, devices). Save it.
- GA4 organic sessions, key events and revenue by landing page.
- Indexed page count (GSC Page indexing) vs the intended indexable page count.
- CWV status. Current Gen-AI report impressions and Bing AI citations, if available.

### 3. Crawl
- Screaming Frog (or similar), crawling as a smartphone user agent, with JS rendering on for JS sites. Connect the GSC, GA4 and PSI APIs. Run crawl analysis.
- Large sites: crawl a sample per template (≥ 1,000 URLs/template), plus the full list from sitemaps.

### 4. Audit categories
Each issue gets: severity, business impact, confidence, difficulty, priority, owner and verification method.

| Category | Key checks | Reference |
|---|---|---|
| Technical: crawl | robots.txt, blocked resources, crawl traps, status codes, redirect chains, server errors, crawl stats | technical-seo §2–3, §13 |
| Technical: index | noindex, canonicals, duplicates, soft 404s, GSC index statuses by template, sitemap hygiene | technical-seo §4–6 |
| Rendering / JS | Raw vs rendered parity; links in HTML; status codes in SPA routes | technical-seo §8 |
| Architecture & internal links | Depth, orphans, hub pages, Link Score distribution, anchors, breadcrumbs, pagination | technical-seo §7 |
| On-page | Titles, H1s, meta descriptions, duplicate/missing elements, URL hygiene, images/alt text | content-and-on-page §1 |
| Content quality | Helpfulness self-assessment on top templates/pages; thin/duplicate; E-E-A-T and trust pages; YMYL; AI-content risks | content-and-on-page §2–4, google-official-guidance §3–4 |
| Intent alignment | Top queries → does the ranking page match the SERP intent? Cannibalization | keyword-intelligence §3, §5 |
| Structured data | Validity, eligibility (post-2026 deprecations), matches visible content, entity markup | google-official-guidance §9 |
| Performance & UX | CWV field data by template; interstitials; mobile parity | technical-seo §9–10 |
| Authority | Referring-domain profile, anchor risk, competitor gap, brand mentions | authority-and-links |
| Local (if relevant) | GBP, NAP, location pages, reviews | local-seo |
| International (if relevant) | hreflang validity, URL structure, locale redirects | international-seo |
| Ecommerce (if relevant) | Facets, variants, product schema, OOS handling, feeds | ecommerce-seo |
| Analytics | Tracking integrity, key events, consent, AI referral channel | analytics-measurement-cro |
| AI search visibility | Bot access (robots + WAF), Gen-AI report, Bing AI Performance, prompt panel sample | ai-search-aeo-geo |
| Security & policy | HTTPS, manual actions, security issues, spam-policy risks | google-official-guidance §2 |

### 4b. Page-level Website Quality Audit (WQA)
Assign one action per URL (`Template › website-quality-audit-template`; suggestions via `python3 scripts/wqa_tagger.py pages.csv`).
- Join crawl + GSC (12–16 months) + GA4 conversions + backlinks by URL.
- Review every suggested tag by hand. Redirects, noindex, crawl blocks and deletions need approval.
- Outputs: clean-up list (Action Tracker), **target pages** (positions about 6–20), and the content-audit list [BK-BLUEPRINT].

### 5. Prioritize
Export the issues to CSV and run `python3 scripts/prioritize_issues.py issues.csv`. Read the result critically: the score is an **internal prioritization model, not a Google score**.

### 6. Deliverables
- **Executive summary:** the 3–5 things that matter most, in business terms.
- **Issue register:** evidence (screenshots, URL samples, data), fix, owner, verification.
- **Developer tickets:** a reproduction example, the expected behavior, acceptance criteria and a test method.
- **Roadmap** (`Template › seo-roadmap-template`).
- **Measurement plan:** KPIs, baselines, review cadence.

### Agency mode (repeatable for many clients)
- Keep one folder per client: `clients/<client>/client-config` (markdown or YAML) (domains, markets, brand regex, template regexes, KPIs, access list, approval contacts) and `clients/<client>/exports/<YYYY-MM>/` (GSC, GA4, crawl, issues.csv).
- Use the same crawl configuration file (Screaming Frog `.seospiderconfig`) for every client, with client-specific exclusions added on top.
- Use the same issue taxonomy and ICE-R scoring, so findings can be compared across clients.
- Keep a findings library of reusable issue descriptions and fixes, and edit each one with client-specific evidence. Never paste findings without checking them.
- Before sending, check the report for cross-client data leakage.

### 7. QA
Run `Quality checklist` (Part E). Confirm the following:
- Every critical finding was verified on at least two sample URLs.
- No invented metrics.
- Policy-safe recommendations.
- Consequential changes are flagged "requires approval".

<!-- Workflow › technical-audit -->
## Workflow: Technical Audit (incl. JavaScript frameworks)

### Inputs
Crawl (raw and rendered), GSC (Page indexing, Crawl stats, URL Inspection, CWV), server logs if available, a list of templates, and the framework/hosting stack.

### Steps
1. **Template inventory.** List the URL patterns and their purpose, and whether each should be indexable. This becomes the control table for everything else.
2. **Crawlability.**
   - robots.txt review (test the key URLs against it with `scripts/robots_sitemap_check.py`).
   - Blocked JS/CSS.
   - WAF/CDN bot rules: does Googlebot, Bingbot or OAI-SearchBot get 403/429 responses or challenges?
   - Status codes by template; redirect chains (>1 hop) and loops; 5xx rate in Crawl stats.
3. **Indexability.**
   - noindex where it isn't intended.
   - Canonicals: self-referencing, absolute, pointing to 200 URLs, consistent with sitemaps and internal links.
   - GSC index status per template.
   - Soft 404s.
   - Parameters and facets.
4. **Rendering** (mandatory for React, Vue, Angular, Next.js, Nuxt, SvelteKit, Gatsby).
   - Compare the raw HTML response with the rendered DOM for: main content, internal `<a href>` links, `<title>`, meta robots, canonical, hreflang, structured data.
   - URL Inspection › Test live URL › View tested page (HTML + screenshot + JS console messages).
   - **Next.js checklist:**
     - App Router `metadata`/`generateMetadata` produce the right title, canonical (`alternates.canonical`), robots and hreflang (`alternates.languages`).
     - SSR/SSG/ISR is used for indexable routes; avoid `use client`-only data fetching for primary content.
     - `notFound()` returns a real 404; `redirect()`/`permanentRedirect()` produce correct codes.
     - Real `<Link>` anchors are used.
     - `next/image` does not lazy-load the LCP image (`priority`).
     - Vercel preview deployments are not indexable (`x-robots-tag: noindex` on previews; check custom domains).
     - Middleware does no geo-redirects for bots.
     - The sitemap is generated with accurate `lastmod`.
   - Soft 404s from client-side "not found" states returning 200.
   - Hash routing (`#/`) must be replaced with the History API.
5. **Architecture.** Click depth, orphan URLs (crawl vs sitemap vs GSC vs logs), internal Link Score, pagination, faceted navigation.
6. **Performance.** CWV field data by template (GSC CWV report / CrUX). Diagnose LCP, INP and CLS with Lighthouse/DevTools on a representative URL per template.
7. **Mobile parity.** Content, links and structured data are equal on the mobile and desktop renders.
8. **Logs** (if available). Bot crawl share by template, waste, freshness of crawling on key pages, AI bots.
9. **International / structured data / security** quick checks.

### Output
Issue register with developer-ready tickets:

```
Title: [Template] <problem>
Evidence: <URL examples, screenshots, GSC report>
Impact: <what breaks for users/search; affected URL count>
Fix: <specific change>
Acceptance criteria: <testable conditions>
Verification: <how SEO will confirm; e.g., URL Inspection live test, recrawl, GSC validation>
Approval required: yes/no
```

<!-- Workflow › traffic-drop-diagnosis -->
## Workflow: Traffic Drop Diagnosis (core updates, spam updates, technical issues)

Official base: G-UPD core update guidance. Method from analytics-measurement-cro §4.

1. **Validate the drop.**
   - Rule out tracking changes, consent changes, GA4 misconfiguration, GSC reporting incidents (Search Status Dashboard), seasonality (YoY) and demand changes (Trends).
   - Use GSC clicks as the primary metric, not GA4 alone.
2. **Date it.**
   - Find the start date.
   - Overlay Google updates (Search Status Dashboard: start/end dates), site releases, migrations, outages and competitor events.
   - For core updates: **wait until the rollout completes, then at least one more week**. Compare the week after with the week before the start [G-UPD].
3. **Segment it** (`scripts/gsc_compare.py --dims page,query`):
   - Search type (Web, Image, Video, News, Discover).
   - Country, device, brand vs non-brand.
   - Template/section, query class (informational vs commercial).
   - Winners and losers.
4. **Classify the drop.**
   - **Sitewide, sudden, all queries, around a release or outage:** probably technical. Check robots, noindex, canonicals, status codes, rendering, server errors, DNS/CDN/WAF blocks, and Manual actions or Security issues in GSC.
   - **Across many pages of one type, coinciding with a core update:** quality or relevance reassessment. Run the helpful-content self-assessment for the site as a whole and on the most affected pages, and compare with the pages now ranking [G-HELP, G-UPD].
   - **Coinciding with a spam update:** review the spam policies (link spam, scaled content, site reputation, expired domain). For link spam, lost value doesn't come back [G-UPD].
   - **Position stable, CTR down:** SERP change. Look for AI Overviews (Gen-AI report impressions), new features, title rewrites.
   - **Specific queries:** competitor improvement, intent shift (the SERP now prefers forums, video or local results), freshness needs.
   - **Discover drop:** Discover-specific volatility; there was a Feb 2026 Discover update.
5. **Root-cause hypotheses.** List them with the evidence for each, and assign a confidence (high/medium/low).
6. **Plan.**
   - Fix technical causes immediately (with approval).
   - For quality issues: meaningful improvements to content, UX, trust and E-E-A-T, consolidation, and removing search-first sections only as a last resort.
   - **Avoid quick fixes** and changes made to pages that are still performing well [G-UPD].
7. **Set expectations.**
   - Technical fixes can recover within days to weeks.
   - Quality reassessment can take months, possibly until the next core update.
   - **No guarantee** [G-UPD].
8. **Monitor.** Weekly segmented tracking, plus annotations for every change made.

**Deliver:** a diagnosis report covering the timeline chart, segments, hypotheses with evidence and confidence, the action plan, the expected timeline and the measurement method.

<!-- Workflow › keyword-research -->
## Workflow: Keyword Research and Topical Architecture

**Output:** keyword universe → clusters → keyword map (`Template › keyword-mapping-template`) → topical map → prioritized content plan.

1. **Brief.** Business, offers, margins, audience, market(s), language(s), engine(s), site maturity and authority, resources. A new site has low authority, so it should start with specific, lower-competition, high-intent clusters.
2. **Seed list** from the business, customer language, competitors and the SERP (keyword-intelligence §2).
3. **Expand** with available sources. State which tools were used. **Do not invent volumes.** Without tools, deliver the seed universe plus a method, and label priority estimates `[Hypothesis]`.
4. **Clean and tag:** language, market, intent (task + funnel stage), entity/topic, modifiers.
   - Use the keyword-worksheet pattern: core term · synonyms · helpers · educational/transactional · volume (tool) · CPC as a value proxy [BK-SEOWB].
   - Assign a funnel bucket: awareness, research, consideration, decision [BK-LI5].
5. **Check intent on the SERP** for the top ~50 terms in the target market: dominant result types, SERP features, AI Overview presence, who ranks (true SERP competitors).
6. **Cluster.** Run `python3 scripts/keyword_clusterer.py keywords.csv` (lexical), or pass `--serp serp.csv` for SERP overlap (with licensed SERP data). Review the clusters manually.
7. **Map** clusters to existing URLs (GSC page–query data) or new pages. Flag cannibalization.
8. **Topical architecture.** Pillars → clusters → supporting pages, with planned internal links and URL directories. Reference the entities to cover (semantic-entity-and-ir §5).
9. **Prioritize** (keyword-intelligence §7). Quick wins first: page-2 rankings, high-impression low-CTR pages, and bottom-funnel gaps.
10. **Deliver** the content plan: page, cluster, intent, page type, brief needed, priority, owner, target date, and the KPI.

### New-website variant
- Start with 10–30 pages: core service/product pages, location pages only where genuinely served, the "Big 5" question pages [BK-TAYA] and one linkable asset.
- Expand based on GSC impressions after 6–12 weeks. Real data beats tool estimates.

<!-- Workflow › competitor-analysis -->
## Workflow: Competitor and SERP Analysis

**Output:** `Template › competitor-analysis-template`.

1. **Define the SERP competitors** per priority cluster. Take them from the actual results in the target market and device. They are often different from business competitors: marketplaces, publishers, forums (Reddit/Quora), directories, government sites.
2. **SERP anatomy** per cluster:
   - Result types and features: AI Overview, local pack, shopping, video, PAA, forums, EEA units.
   - The intent the SERP rewards.
   - Freshness.
   - Content formats and depth.
3. **Page-level comparison** (top 3–5 results):
   - What problem the page solves, and the unique information or experience it offers.
   - Structure; media; trust signals (author, reviews, data).
   - UX and CWV; schema; internal links; updated date.
   - Note what *none* of them do well. That is your information-gain opportunity.
4. **Site-level comparison:**
   - Architecture and page types.
   - Topical coverage (keyword gap via tools: missing, weak, strong, untapped).
   - Authority: referring domains and link types, using the tool's estimates labeled as such.
   - Brand demand (Trends, GSC branded impressions vs competitor brand trends).
   - AI visibility (prompt panel sample: who gets cited).
5. **Link gap:** domains linking to ≥2 competitors but not to you, classified by asset type (authority-and-links §7).
6. **Positioning:** where can the client credibly win? Look at expertise, data, price transparency, local presence and product experience.
7. **Recommendations** in the standard format, prioritized.

**Rules:**
- Don't copy competitors' manipulative tactics.
- Label third-party metrics as estimates.
- Gather SERP data via licensed tools or manual checks, never by scraping Google.

<!-- Workflow › content-brief -->
## Workflow: Content Brief (and content refresh)

**Output:** `Template › content-brief-template`, filled in.

### New content
1. Confirm the cluster, primary intent and reader (role, knowledge level, situation, market and language).
2. **SERP review:** formats that win, subtopics covered, gaps, PAA and related questions, forum questions, AI Overview contents (what it summarizes, which sources it cites).
3. **Information gain:** what can we add?
   - Data, first-hand experience, expert interviews, photos, tools, local specifics, honest pricing ranges, comparisons.
   - If the answer is "nothing", reconsider writing the page.
4. **Outline:**
   - The answer or summary up front.
   - Logical H2/H3 sections, each answering a real sub-question.
   - Tables where comparison helps.
   - FAQs only if they are real user questions. Don't expect FAQ rich results; they ended in May 2026.
5. **Entities and terms to cover:** concepts, attributes and related entities. Use natural language, not density targets.
6. **E-E-A-T requirements:** an author with the relevant experience; a reviewer for YMYL; sources to cite; the methodology section for reviews.
7. **On-page spec:** title direction (not keyword-stuffed), H1, URL, meta description, image list and alt text guidance, schema type(s), internal links (from ≥3 relevant pages; to next-step pages), CTA aligned to the funnel stage.
8. **AI-use policy for this piece:** what AI may do (outline, drafting support) and what humans must do (facts, experience, final edit).
9. **Success metric and review date.**

### Refresh
1. Pull the page's GSC queries and the trend (`scripts/gsc_compare.py`). Was the loss in position, CTR or demand?
2. Compare against the current top results: what did they add? Is the information outdated?
3. Update facts, add new information or experience, improve structure, fix intent mismatch, and update internal links.
4. Change the visible "updated" date only for substantive changes.
5. Request recrawl (URL Inspection) and annotate the change in reporting.

<!-- Workflow › local-seo -->
## Workflow: Local SEO (single location → multi-location)

1. **Discovery.**
   - Business type (storefront vs service-area), real locations, service areas.
   - Categories offered; competitors in the local pack.
   - Conversion channels (calls, WhatsApp, forms, visits).
2. **GBP audit and optimization** (local-seo §2):
   - Eligibility; name compliance; primary and secondary categories.
   - Services, hours, photos, attributes, description, booking, Q&A, UTM link.
   - Review velocity and response practice.
   - Identify spam competitors (keyword-stuffed names, fake locations). You may suggest edits or report through Google's Business Redressal process, with evidence.
3. **Local SERP check** for the core service + city/area queries: local pack composition, organic results, AI Overview, directories, marketplaces.
4. **Website:**
   - Service pages; location pages with unique local value (local-seo §3).
   - LocalBusiness schema; NAP in the footer/contact page; embedded map.
   - Fast mobile pages; click-to-call/WhatsApp CTAs.
5. **Citations:** audit NAP consistency on the major platforms and market-specific directories; fix inconsistencies before adding new citations.
6. **Reviews program:** a compliant ask process (QR code, SMS/WhatsApp follow-up), response templates, an internal escalation process. No incentives and no gating.
7. **Local authority:** community sponsorships (qualified links), local media, partnerships, local data content.
8. **Measurement:**
   - GBP performance; calls/WhatsApp clicks tracked as GA4 key events.
   - Geo-grid rank snapshots (monthly); GSC local pages; lead quality from the CRM.

**Example (Karachi, Pakistan):**
- Queries mix English, Urdu and Roman Urdu. Many leads convert through WhatsApp and calls rather than forms. Areas matter: DHA, Clifton, Gulshan-e-Iqbal, PECHS, North Nazimabad, etc. Create area pages only where you genuinely serve the area and have unique content.
- Verify GBP with real signage or address proof. Use Bing Places and Apple Business Connect as well.
- Price-transparency content ("cost of X in Karachi 2026") often performs well (BK-TAYA `[Practitioner]`).

<!-- Workflow › international-seo -->
## Workflow: International SEO (multi-country rollout)

1. **Market prioritization matrix** per country:
   - Demand (local research).
   - Revenue potential, competition, operational readiness (shipping, support, legal entity, payments).
   - Dominant engine, language(s).
   - Score it and choose the waves.
2. **Targeting decision** per market: language-only, country-only, or language + country.
3. **URL structure decision** (international-seo §2). Document the trade-offs and get approval. This is hard to reverse.
4. **Technical spec for developers:**
   - URL pattern; hreflang method (sitemaps recommended at scale); x-default.
   - Self-canonicals; no forced geo-redirects (banner instead); language selector with crawlable links.
   - Localized structured data, currency and units.
   - CDN/hosting per region; separate GSC properties.
5. **Localization plan:**
   - Native keyword research per market.
   - Transcreation for key pages; translator + local SEO review.
   - Glossary and translation memory; cultural review; RTL support where needed.
6. **Content parity plan.** Which pages launch in each locale? Don't launch empty or thin locales.
7. **Local authority:** local PR, local directories and associations, local partners, local reviews.
8. **QA before launch:**
   - `scripts/hreflang_validator.py` on the sitemap/hreflang export.
   - Crawl each locale; check status codes, canonicals, hreflang, language attributes, currency.
   - Verify content is in the correct language (no fallback English).
9. **Launch in waves; monitor per country:**
   - GSC country filters; correct locale ranking in each market (wrong-locale ranking means hreflang or content problems).
   - Indexing per locale; conversions by locale.
10. **Governance:** central standards plus local owners, a release QA checklist, and a monthly hreflang validation job.

**Example: 10 countries** (US, UK, CA, AU, AE, SA, QA, PK, IN, MY).
- English variants: en-US, en-GB, en-CA, en-AU, en-AE, en-PK, en-IN, en-MY, plus ar-AE, ar-SA, ar-QA, and possibly ur-PK and ms-MY.
- Only create separate English variants where pricing, legal terms, products, spelling or content truly differ. Otherwise use one `en` version with x-default and keep the cluster smaller.

<!-- Workflow › ecommerce-seo -->
## Workflow: Ecommerce SEO (incl. large-catalog indexation problems)

1. **Template and URL inventory:** home, category, subcategory, facet, product, variant, search, pagination, brand, blog, CMS pages. Record counts per template (crawl + sitemaps + GSC).
2. **Indexation diagnosis by template:**
   - GSC Page indexing filtered by sitemap segment; crawl status codes and canonicals.
   - Logs: is crawl budget wasted on facets, sorts or parameters?
   - Compare intended-indexable vs actually-indexed counts per template.
3. **Facet policy:** classify every facet/parameter (ecommerce-seo §2). Produce a rules table for the developers, covering URL, crawl, index, canonical and linking. *Requires approval*: mistakes here can deindex categories.
4. **Category optimization:**
   - Unique titles, H1s and helpful copy (buying guidance); filters UX.
   - Internal links to subcategories and top products; breadcrumbs.
5. **Product optimization:**
   - Unique content plan (prioritize the top-revenue SKUs first); variant strategy.
   - Product structured data with offers/shipping/returns; reviews; images.
   - OOS and discontinued rules.
6. **Feeds:** Google Merchant Center and Microsoft Merchant Center hygiene. Keep the feed, the page and the schema consistent.
7. **Pruning and consolidation:** zero-impression, zero-sales, thin SKUs. Improve them, merge, noindex, or remove with redirects where an equivalent exists.
8. **Internal linking:** popular-category modules, related products, guides that link to categories.
9. **Performance:** CWV for category and product templates (images, third-party scripts).
10. **Measure:** indexed products and categories vs intended; non-brand category clicks; organic revenue by template; Merchant listing clicks (GSC search appearance).

**Example: UK store, thousands of product URLs, indexation problems.** The most common root causes are:
- Facet and parameter explosion.
- Duplicate variant URLs.
- Manufacturer descriptions.
- Weak internal links to deep products.
- Inaccurate sitemaps.

Fix in that order, and verify per template via sitemap segments.

<!-- Workflow › programmatic-seo -->
## Workflow: Programmatic SEO System

Read `Reference › programmatic-seo` first.

1. **Pattern discovery:** query classes with a repeatable structure, e.g. "[service] in [city]", "[A] vs [B]", "[tool] integration with [app]", "[currency] to [currency]", "[job] jobs in [city]".
2. **Demand validation:** sample 30–100 instances per pattern and check their real demand (GSC/tools/Trends). Drop patterns where demand concentrates in only a few instances; build those pages manually instead.
3. **Data audit:** source, rights/licence, accuracy, freshness and coverage per instance. Define the **minimum data threshold** for a page to exist.
4. **Value design:** what unique data, tools or insight does each page give? Run the uniqueness and value tests (programmatic-seo §2).
5. **Template build:**
   - Modules render only when data exists.
   - Data-driven copy with human-reviewed templates; titles and H1s deduplicated.
   - Schema; internal hubs; breadcrumbs.
6. **Publishing gates:** quality checks; index only above the threshold; segment sitemaps per cohort.
7. **Pilot cohort:** launch roughly 200–500 pages. Monitor for 4–8 weeks: indexing rate, impressions/clicks per page, engagement, conversions, duplicate signals in GSC.
8. **Decide:** scale, iterate or stop. Low indexing or no impressions means improve the value; don't push more pages.
9. **Ongoing QA:** automated checks (duplicates, empty fields, freshness), plus a human sample review per cohort, plus pruning rules.

**Red flags (stop and redesign):**
- Pages differ only by a swapped entity name.
- AI-generated filler.
- Scraped data.
- Pages with no data.
- One page per keyword variant or fan-out query [G-SPAM, G-GENAI].

<!-- Workflow › website-migration -->
## Workflow: Website Migration (domain, CMS, URL, HTTPS, redesign, framework)

**Every step that touches production requires approval.** Based on G-REDIR (site moves) and BK-AOS3 (migration planning).

### Phase 1: Plan (4–12 weeks before)
1. Define the migration type(s) and risk level. Avoid combining a domain change, a URL change and a redesign at once if you can.
2. **Benchmark:** 16-month GSC export, GA4 landing-page performance, top pages by clicks, revenue and links, a full crawl of the old site, rankings for priority queries, CWV, indexed counts.
3. **URL inventory:** crawl + sitemaps + GSC pages + GA4 landing pages + backlink targets + logs. Many valuable URLs aren't in the crawl.
4. **URL map:** old → new, 1:1 to the closest equivalent. Flag removed pages: decide between redirecting to the closest relevant page or returning 404/410. Never mass-redirect to the homepage.
5. **Spec:**
   - 301/308 rules (pattern + exceptions); single hop; HTTP→HTTPS and www rules combined.
   - Canonicals, hreflang, sitemaps, robots and structured data updated.
   - Internal links point to the final URLs.
   - Analytics and tag continuity.

### Phase 2: Staging QA
- Staging is protected by authentication.
- Crawl staging: status codes, titles, canonicals, meta robots, hreflang, schema, internal links, rendering parity, CWV.
- Test the redirect map with a script: every old URL → expected new URL with a single 301/308 and a final 200.
- Check that the production robots.txt and meta robots are prepared (no staging `noindex`/`Disallow: /` carried over).

### Phase 3: Launch day
- Deploy at low-traffic time with the team available.
- Redirects live; robots.txt correct; new sitemaps submitted; old sitemaps kept temporarily so redirects get crawled.
- Domain move: use the GSC **Change of Address** tool; verify both properties.
- URL Inspection on key URLs. Spot-check redirects. Analytics working.

### Phase 4: Monitor (8–12 weeks)
- Daily for the first two weeks:
  - Crawl errors, 404s from logs and GSC.
  - Redirect hits; indexing of the new URLs.
  - Clicks and impressions vs the benchmark; rankings for priority queries; conversions.
- Fix missed redirects fast (the 404 report plus logs).
- Keep redirects for at least 1 year (ideally permanently). Update the most important external backlinks where possible.
- A temporary fluctuation is normal. A sustained loss beyond 4–8 weeks needs diagnosis: mapping gaps, content changes, internal links, rendering.

### Deliverables
Migration plan; URL map (CSV); redirect test results; launch checklist; monitoring dashboard; post-migration report.

<!-- Workflow › ai-search-audit -->
## Workflow: AI Search Visibility Audit (AI Overviews, AI Mode, ChatGPT, Copilot, Perplexity, Gemini, Claude)

Read `Reference › ai-search-aeo-geo`. Never promise citations.

1. **Goals and policy.**
   - Does the business want AI visibility, protection from AI training, or both?
   - Publisher economics: AI features can reduce clicks. Decide on the Search generative AI control deliberately, with the business owner.
2. **Access audit:**
   - **robots.txt:** Googlebot, Bingbot, OAI-SearchBot, GPTBot, ChatGPT-User, Claude-SearchBot, Claude-User, ClaudeBot, PerplexityBot, Google-Extended, CCBot, Applebot(-Extended).
   - **CDN/WAF bot settings:** AI-bot blocking defaults.
   - **Rendering:** do the key pages expose their content in the raw HTML?
   - **Snippet controls:** nosnippet or max-snippet blocking previews unintentionally.
   - **Search Console:** the Search generative AI setting (Include/Exclude/Inherit).
3. **Foundation check:** indexing and ranking of the priority pages in Google *and* Bing. AI features ground on these indexes.
4. **Measurement baseline:**
   - GSC Generative AI performance report (impressions by page, country, device).
   - Bing WMT AI Performance (citations, grounding queries).
   - GA4 AI-referral channel (sessions, engaged sessions, conversions).
   - Logs for AI bots.
5. **Prompt panel:**
   - 30–200 prompts per market across intents: brand, category "best X", comparisons, problems, local.
   - Run on each assistant, 2–3 samples each. Record mentions, citations, sentiment, competitors cited and accuracy errors about the brand.
   - Report ranges; responses are non-deterministic.
6. **Content assessment** for the priority topics:
   - Non-commodity value? Clear answers? Evidence and data?
   - Entity clarity (Organization, Product and Person info consistent across the web)?
   - Freshness; corroboration on third-party sites (reviews, press, forums, marketplaces, G2 for SaaS).
7. **Commerce/local data:** Merchant Center (Google + Microsoft) and GBP completeness and accuracy.
8. **Recommendations:**
   - **Proven/official first:** access, indexing, content value, data accuracy.
   - **Then tested hypotheses:** answer clarity, statistics and citations, comparison tables. Each comes with a test plan and a metric.
   - **Explicitly reject myths for Google:** llms.txt, chunking, AI rewrites, fake mentions.
9. **Re-measure monthly.** Track the trend, not single snapshots.

**Publisher example:** explain how AI Overviews work (grounding, fan-out); how inclusion and opt-out work and their trade-offs (opting out may also remove the publisher from Top Stories inside AI Overviews; verify current behavior); the Gen-AI report; preferred sources; and diversification.

<!-- Workflow › monthly-reporting -->
## Workflow: Monthly SEO Reporting (single client or agency multi-client)

**Output:** `Template › monthly-report-template`.

### Data pull (automate; see automation-and-agents §4)
- **GSC:** clicks, impressions, CTR and position, MoM and YoY, segmented (brand/non-brand, template, country, device). Top winning and losing pages and queries (`scripts/gsc_compare.py`).
- **GSC Generative AI report:** impressions. **Bing WMT AI Performance:** citations.
- **GA4:** organic sessions, engaged sessions, key events, revenue; the AI-referral channel.
- **Index coverage:** indexed vs intended; CWV pass rate.
- **Work completed:** tickets shipped, content published or refreshed, links/PR earned.
- **External context:** Google updates during the month (Search Status Dashboard).

### Report structure
1. **Summary** (3–5 bullets): business outcome, cause, action.
2. **KPIs vs targets** with trend charts; annotate updates and releases.
3. **What drove changes:** evidence-based, with confidence levels.
4. **Work completed** and its observed or early impact. Don't over-attribute.
5. **Issues and risks.**
6. **Next month's plan** and the **decisions or approvals needed** from the client.

### Agency standardization (multi-client)
- One template and one data model. Per-client config: domains, brand regex, template regex, KPIs, markets.
- Run the same scripts per client folder (`clients/<name>/exports/…`).
- QA before sending:
  - The numbers reconcile with the source UIs.
  - Date ranges are correct.
  - No cross-client data leakage.
  - Claims are tagged.
- A quarterly deep-dive replaces the monthly report every third month.


---

# Part B: Templates

<!-- Template › seo-audit-template -->
## SEO Audit: {Site} · {Market(s)} · {Date}

**Prepared by:** {name} · **Data sources:** {GSC/GA4/crawl tool + date/logs/backlink tool} · **Access limitations:** {list}

### 1. Executive summary
- **Overall situation:** {2–3 sentences in business terms}
- **Top priorities:**
  1. {issue → business impact → fix}
  2. {…}
  3. {…}
- **Expected direction if fixed:** {directional; no guarantees}
- **Decisions needed from you:** {approvals}

### 2. Business context and assumptions
{model, goals, conversion definitions, markets, engines, assumptions made}

### 3. Baselines
| Metric | Value | Period | Source |
|---|---|---|---|
| Non-brand organic clicks | | | GSC |
| Organic key events / revenue | | | GA4 |
| Indexed vs intended pages | | | GSC / crawl |
| CWV good URLs (mobile) | | | GSC |
| Gen-AI impressions / Bing AI citations | | | GSC / BWT |

### 4. Findings by category
Use this for each finding:

> **[ID] Title**: Category · Severity (Critical/High/Medium/Low) · Confidence (High/Med/Low) · Evidence tag
> **Problem:** …
> **Evidence:** {URLs, counts, screenshots, data}
> **Source:** {reference ID, e.g., G-CANON}
> **Why it matters:** …
> **Solution and implementation steps:** …
> **Expected outcome:** {directional}
> **Risk:** …
> **Owner:** {Dev/Content/SEO/Marketing/Legal} · **Effort:** {S/M/L} · **Approval required:** {yes/no}
> **Verification:** {how we'll confirm}

Categories:
- Technical SEO.
- On-page.
- Content quality.
- Search intent alignment.
- Information architecture.
- Internal linking.
- Authority & digital PR.
- Local.
- International.
- Ecommerce.
- Structured data.
- Performance & UX.
- Analytics & measurement.
- AI search visibility.
- Security & policy.

### 5. Prioritized issue register
Columns: ID · Title · Category · Severity · Business impact (1–5) · Confidence (1–5) · Effort (1–5) · Risk-of-change (1–5) · ICE-R score · Priority · Owner · Status

> **ICE-R** = (Impact × Confidence) ÷ (Effort × Risk-of-change), scaled 0–100. This is an **internal prioritization framework**. It is not a Google ranking score and says nothing about how Google evaluates the site. Severity "Critical" (e.g., the site deindexed or blocked) overrides the score.
> Compute it with `scripts/prioritize_issues.py`.

### 6. 30/60/90-day roadmap
{see seo-roadmap-template.md}

### 7. Measurement plan
{KPIs, targets as ranges, cadence, dashboards}

### 8. Limitations
{what we could not verify; data gaps; items marked [Verify]}

<!-- Template › website-quality-audit-template -->
## Website Quality Audit (WQA): {Site} · {Date}

Adapted from the Stewart & Krevitt WQA [BK-BLUEPRINT] and modernized for current Google guidance (see `Reference › practitioner-frameworks` §2.4).

**Data sources:** crawl (tool/date) · GSC (16 months) · GA4 (organic) · backlinks (tool) · sitemaps

Generate suggested tags with: `python3 scripts/wqa_tagger.py pages.csv`. **A human must review every tag.** Deletions, redirects, noindex and crawl blocks require approval.

| URL | Page type | Status | Indexable | Canonical | In sitemap | Clicks (12 mo) | Impr. | Main query | Pos. | Ref. domains | Conversions | Word count | Suggested action | Reason | Final action | Owner | Ticket |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|

**Action tags:**
- Leave as is
- Update on-page
- Target with links
- 301 redirect
- Canonicalize
- Block crawl (sections only)
- Noindex (keep crawlable)
- Delete 404/410
- Update content (goes to the content audit)
- Fix technical

### Outputs
1. **Clean-up list:** redirects, canonicals, noindex, crawl blocks. Goes to the Action Tracker (developer tickets).
2. **Target pages:** "update on-page" plus "target with links" pages ranking about 6–20. Feeds keyword research and on-page work.
3. **Content audit list:** blog and guide pages tagged "update content". Find overlap, merge, rewrite.
4. **Summary:** counts by tag and page type; expected effect (directional); risks.

### Action Tracker (developer log)
| Date | URL / pattern | Change requested | Reason | Approval | Status | Verified (how/when) |
|---|---|---|---|---|---|---|

<!-- Template › keyword-mapping-template -->
## Keyword Map: {Site} · {Market/Language} · {Date}

**Data sources:** {GSC export dates / tool names}. Volumes are tool estimates (state which tool), or are marked "n/a" when no tool was used. **Never invented.**

| Cluster ID | Cluster name | Primary keyword | Secondary keywords | Intent (task / funnel) | SERP format observed | Volume (source, range) | Business value 1–5 | Win-ability 1–5 | Target URL (existing/new) | Page type | Cannibalization risk | Priority | Status |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| C01 | | | | Do / purchase | Category pages + shopping | | | | /category/x/ | Category | none | P1 | Planned |

**Rules:**
- One primary cluster per URL and one URL per cluster.
- Validate intent on the live SERP in the target market.
- Record the evidence behind any priority score.

<!-- Template › content-brief-template -->
## Content Brief: {Working title}

| Field | Value |
|---|---|
| Target cluster / primary topic | |
| Market · language · engine | |
| Reader (who, situation, knowledge level) | |
| Search intent (task + funnel stage) | |
| SERP reality (formats ranking, features, AI Overview present?) | |
| Page type & URL | |
| Primary CTA / next step | |
| Success metric & review date | |

### Why this page should exist
{the user problem and why we can solve it better}

### Information gain (required)
What we add that the current results don't:
- Data, first-hand experience, expert input, tools, local specifics, honest pricing.
- If there is nothing to add, **reconsider the page**.

### Outline
- **Answer/summary first:** {1–3 sentences}
- **H2:** {sub-question} · Key points · Evidence/source needed
- **H2:** …
- **Comparison table?** {yes/no, columns}
- **Real user questions** (from PAA, forums, sales, support): {list}

### Entities and concepts to cover
{core entity, attributes, related entities. Use natural language, no density targets}

### E-E-A-T and trust
- **Author:** {name + relevant experience}
- **Reviewer (YMYL):** {name + credential}
- **Sources to cite:** {primary sources}
- **Methodology statement** (reviews/tests): {…}

### On-page spec
- **Title direction:** …
- **H1:** …
- **Meta description:** …
- **URL:** …
- **Images/video:** {list, alt text guidance}
- **Schema:** {types; must match visible content}
- **Internal links in:** {≥3 relevant pages}
- **Internal links out:** {next steps}

### AI-use policy for this piece
- **AI may:** {outline, first-draft assistance, summarization of our own data}
- **Humans must:** {facts, experience, final edit, compliance review}

### Compliance notes
{regulated claims, disclaimers, local law}

<!-- Template › competitor-analysis-template -->
## Competitor & SERP Analysis: {Site} · {Market} · {Date}

**Data:** {tools + dates; metrics are vendor estimates}

### 1. SERP competitors by cluster
| Cluster | Top-ranking domains (market/device) | SERP features | Dominant intent/format | AI Overview present & cited sources |
|---|---|---|---|---|

### 2. Page comparison (priority cluster)
| Dimension | Us | Comp A | Comp B | Comp C | Gap/opportunity |
|---|---|---|---|---|---|
| Intent fit | | | | | |
| Unique info / experience | | | | | |
| Depth & structure | | | | | |
| Media | | | | | |
| Trust (author, reviews, data) | | | | | |
| UX / CWV | | | | | |
| Schema | | | | | |
| Freshness | | | | | |

### 3. Site-level
| Dimension | Us | Comp A | Comp B | Notes |
|---|---|---|---|---|
| Page types / architecture | | | | |
| Topical coverage (missing/weak/strong/untapped) | | | | |
| Referring domains (tool, estimate) | | | | |
| Link types that earned links | | | | |
| Brand demand trend | | | | |
| AI assistant mentions (prompt panel) | | | | |

### 4. Link gap
| Linking domain | Links to | Link type | Asset that earned it | Our equivalent asset | Action |
|---|---|---|---|---|---|

### 5. Positioning & recommendations
{where we can credibly win and why; recommendations in standard format}

<!-- Template › measurement-plan-template -->
## SEO Measurement Plan: {Business} · {Date}

Based on the five-step measurement plan in [BK-BLUEPRINT] §5.1, extended with this skill's KPI hierarchy (analytics-measurement-cro §1).

### 1. Business objective
"The purpose of our website is to …" (e.g., generate qualified leads for solar installation in Karachi).

### 2. Goals / strategies
"To achieve the objective, we must …" (start each goal with a verb; each must be actionable, measurable and understandable)
1. …
2. …

### 3–5. KPIs, targets, segments
| Goal | KPI | Source | Baseline (date range) | Target (range, date) | Segments | Owner | Review cadence |
|---|---|---|---|---|---|---|---|
| | Organic key events (form, call, WhatsApp click) | GA4 | | | device, landing-page type, city | | monthly |
| | Non-brand organic clicks | GSC | | | template, country | | monthly |
| | Gen-AI impressions / Bing AI citations | GSC / BWT | | | page group | | monthly |

### Tracking implementation checklist
- [ ] GA4 key events defined and tested (incl. click-to-call and WhatsApp)
- [ ] Consent mode configured where required
- [ ] GSC and Bing WMT verified; sitemaps submitted
- [ ] AI-assistant referral channel group
- [ ] UTM on GBP website link
- [ ] CRM lead-source capture (incl. "how did you hear about us")
- [ ] Annotation log for releases and Google updates

Targets are planning ranges, not guarantees.

<!-- Template › monthly-report-template -->
## Monthly SEO Report: {Client} · {Month YYYY}

### Summary
- {Outcome: e.g., organic leads +x% MoM, driven by …}
- {Key change and its cause, with evidence and confidence}
- {Top action next month}

### KPIs
| KPI | This month | Last month | Δ MoM | Same month last year | Δ YoY | Target | Status |
|---|---|---|---|---|---|---|---|
| Organic key events / revenue | | | | | | | |
| Non-brand clicks (GSC) | | | | | | | |
| Brand clicks (GSC) | | | | | | | |
| Impressions (GSC) | | | | | | | |
| AI-feature impressions (GSC Gen-AI) | | | | | | | |
| Bing AI citations | | | | | | | |
| AI-assistant referral sessions / conversions | | | | | | | |
| Indexed vs intended pages | | | | | | | |
| CWV good URLs (mobile) | | | | | | | |

**Annotations:** {Google updates (dates), site releases, campaigns, outages}

### What drove the change
| Driver | Evidence | Confidence |
|---|---|---|

### Winners & losers
Top 10 gaining and top 10 declining pages and queries, with the reason where known.

### Work completed
| Item | Date | Early signal |
|---|---|---|

### Risks & issues

### Next month
| Planned item | Owner | Expected effect (directional) |
|---|---|---|

### Decisions / approvals needed

<!-- Template › seo-roadmap-template -->
## SEO Roadmap: {Site} · {Period}

**Goal(s):** {business outcome + KPI + target range + date}
**Constraints:** {dev capacity, budget, approvals, release cycles}

| Horizon | Initiative | Type (Fix / Growth / Experiment) | Owner | Dependencies | KPI | Effort | Priority | Approval needed | Decision date |
|---|---|---|---|---|---|---|---|---|---|
| 0–30 days | | Fix | | | | | | | |
| 31–60 days | | Growth | | | | | | | |
| 61–90 days | | Experiment | | | | | | | |
| Quarter 2+ | | | | | | | | | |

**Principles:**
- Critical technical fixes go first.
- Reversible, high-confidence work before big bets.
- Every experiment has a hypothesis and a decision rule.
- Review monthly.


---

# Part C: References

<!-- Reference › research-methodology -->
## Research Methodology and Decision Engine

### Evidence rules

Every material claim carries an evidence tag. Order of authority for engine-specific questions:

1. `[Official]`: the engine's own documentation, policies, blog or help. Prefer the newest version and check the "last updated" date.
2. `[Standard]`: RFC, W3C, WHATWG, schema.org, IETF.
3. `[Observed]`: the user's own data (GSC, GA4, logs, crawls, CRM). This is strongest for *their* site.
4. `[Research]`: peer-reviewed papers or engine-authored research. These explain mechanisms. A paper or patent **does not prove deployment**.
5. `[Industry-evidence]`: published studies with stated methodology and sample size. Note who funded them and check that they can be reproduced.
6. `[Practitioner]`: an expert's opinion or experience. Attribute it precisely, or do not attribute it at all.
7. `[Hypothesis]`: reasoned but untested. Pair it with a test.

Rules:
- A Googler's statement on social media or in office hours is `[Official]` but informal. Prefer documentation when the two conflict.
- Leaked documents (for example the 2024 Content Warehouse API leak) show that attributes *exist*. They do not show weights or current use. Tag them `[Hypothesis]` for ranking impact.
- Patents describe possible methods. Never write "Google uses X" from a patent alone.
- Correlation studies ("pages ranking #1 have N words") never justify a causal recommendation.
- Third-party "authority" metrics (DR, DA, AS, TF) are vendor estimates, not Google signals [G-3P].

### Research procedure (use for every non-trivial question)

1. **Define the real problem.** Restate it in business terms. For example, "rankings dropped" becomes "non-brand organic leads fell 30% month over month".
2. **List the missing information** and whether each gap blocks the work or only weakens confidence.
3. **Find authoritative sources** in the order above. Prefer primary over secondary sources.
4. **Check dates.** Anything about AI search, structured data support, crawlers or policies older than 12 months needs re-verification.
5. **Compare at least two credible sources** for anything not covered by official documentation.
6. **Verify claims that affect money or risk** (policy, migration, legal, YMYL).
7. **Separate facts from opinion** in the output itself.
8. **Name contradictions** and explain why sources differ (different engine, date, market or sample).
9. **Check applicability** to this market, language, engine, CMS and business model.
10. **Produce actionable recommendations** in the standard format (SKILL.md §5).

### Data-handling rules

- Never fabricate search volume, difficulty, CPC, traffic, rankings, backlinks, citations or CWV values.
- Without tool access, give a **method** ("export GSC Performance › Queries for the last 16 months, filter country = PK"), not a number.
- Estimates must be labeled `[Hypothesis]`, shown as ranges, with assumptions stated.
- Third-party volume tools disagree with each other and with GSC. Use them for *relative* prioritization, and GSC impressions for *actual* demand on queries you already rank for.
- GSC is sampled and anonymized. Long-tail queries and some anonymized queries are hidden. Page totals and query totals do not reconcile. Average position is impression-weighted.
- Compute with code on exports (see `scripts/`). Show the method.

### Decision engine: choosing between options

For each option, score: business impact, confidence (evidence strength), effort, risk, time-to-impact, dependencies. Then:
- Prefer reversible, low-risk, high-confidence moves first.
- When evidence is weak, design an experiment (see "Experimentation" below) instead of a sitewide change.
- When guidance from two engines conflicts, decide by market share in the target market and business value. If the conflict cannot be resolved, implement the standards-compliant option.

### Experimentation (SEO testing)

- **Split tests** (page-group A/B) suit large template-driven sites: 100+ statistically similar pages per bucket and stable traffic. Hash pages into buckets. Compare against a forecast or a counterfactual (CausalImpact-style or difference-in-differences). Run long enough to cover weekly seasonality.
- **Before/after tests** suit small sites. They are weaker evidence: control for seasonality, updates and other releases.
- Follow Google's A/B testing guidance [G-REDIR]: no cloaking; use `rel=canonical` to the original for test variants on separate URLs; use 302 rather than 301 for test redirects; end tests promptly.
- Record hypothesis, metric, minimum detectable effect, duration and the decision rule *before* the test starts.

### Market research checklist (for any country)

- Dominant engines and their share (StatCounter by country, as a measurement vendor; verify the date).
- Language(s) and scripts; transliteration (for example Roman Urdu vs Urdu script in Pakistan; Arabic vs English in the Gulf; Hinglish in India).
- Device mix and connectivity (mobile-first markets need lightweight pages).
- Local SERP features (local pack, marketplaces, aggregators, regional units such as EEA DMA features [G-REG]).
- Local competitors, marketplaces (Daraz, Noon, Amazon regional, OLX/Dubizzle), directories and media.
- Payment, trust and delivery norms that affect conversion (for example cash on delivery in Pakistan).
- Regulation: advertising, health claims, data protection, consumer law.

<!-- Reference › google-official-guidance -->
## Google Official Guidance (synthesized)

Source: Google Search Central documentation [G-*]. The base layer is the user-supplied compilation (~Oct 2026), with web checks on 2026-11-05. Re-verify wording before you quote a policy to a client.

### 1. Search Essentials (three parts) [G-SE]

1. **Technical requirements** (the minimum):
   - Googlebot is not blocked.
   - The page works (HTTP 200, not an error).
   - The page has indexable content (supported file type, not spam).
2. **Spam policies.** Violations can cause lower rankings or removal.
3. **Key best practices:**
   - Write helpful, reliable, people-first content.
   - Use the words people search for, in prominent places (title, headings, alt text, link text).
   - Make links crawlable.
   - Tell people about the site.
   - Follow guidelines for images, video, structured data and JS.
   - Control search appearance.
   - Keep content out of Search where needed.

Meeting all of these does **not** guarantee crawling, indexing or ranking.

### 2. Spam policies, the full list (~2026) [G-SPAM]

- **Cloaking:** showing different content to users and search engines. Paywalls are fine if Google sees the full content and Flexible Sampling is followed.
- **Doorway abuse:** near-identical pages targeting similar queries, city/region pages that funnel to one destination, or pages closer to search results than to a browsable hierarchy.
- **Expired domain abuse:** buying an expired domain to host low-value content that rides its former signals.
- **Hacked content:** code, page and content injection; malicious redirects.
- **Hidden text and link abuse.** Accordions, tabs, sliders, tooltips and screen-reader text are fine.
- **Keyword stuffing:** including lists of cities, phone numbers or repeated phrases.
- **Link spam:**
  - Buying or selling links for ranking, which covers money, goods, services or free products in exchange for links.
  - Excessive link exchanges and partner pages.
  - Automated link building.
  - Links required by a ToS without the option to qualify them.
  - Text ads that pass credit.
  - Advertorials, guest posts or press releases with credit-passing or keyword-optimized anchors.
  - Low-quality directories and bookmark sites.
  - Widget links; sitewide footer/template links across sites.
  - Forum signature links.
  - Low-value content made to carry links.
  - Paid links are fine when qualified with `rel="sponsored"` or `nofollow`.
- **Machine-generated traffic:** automated queries to Google, including scraping SERPs for rank checking without permission. This matters for automation design. Use official APIs or licensed tools.
- **Malicious practices:** malware, unwanted software, **back-button hijacking**.
- **Misleading functionality:** fake generators or tools that lead to ads.
- **Scaled content abuse:** many pages made mainly to manipulate rankings, "no matter how it's created". Examples:
  - Gen-AI pages without added value.
  - Scraped or synonymized/translated feeds.
  - Stitched content.
  - Networks of sites built to hide the scale.
  - Keyword pages that make no sense.
  - Fix: exclude such pages from Search.
- **Scraping:** republishing others' content without adding value.
- **Site reputation policy** (formerly "site reputation abuse"). It applies when third-party content is hosted mainly to exploit the host's ranking signals.
  - Not violations: wire services, syndication, UGC/forums, editorial columns, native ads aimed at readers, properly qualified affiliate links.
  - Review factors:
    - Presentation consistent with the host.
    - Quality consistent with the host.
    - Clear authorship and responsibility.
    - Whether the content is duplicated across many sites.
  - Outcome differs by region. **Outside the EEA:** manual action. **Inside the EEA:** the section may be classified as separate from the main domain and ranked on its own merits, with a faster reconsideration process and alternative dispute resolution.
  - Google presumes individual pages match the domain's overall quality unless they are classified as separate.
- **Sneaky redirects:** different destinations by user agent, device or referrer.
- **Thin affiliation:** copied product descriptions or reviews with no added value.
- **User-generated spam:** spammy UGC that the owner fails to moderate.
- **Other demotion causes:**
  - Legal removals (copyright, defamation, counterfeit, court orders).
  - Personal-information removals for sites with exploitative removal practices.
  - **Policy circumvention.**
  - **Scam and fraud.**

### 3. Helpful content and E-E-A-T [G-HELP, G-SQEG]

- Self-assessment covers four areas:
  - Original value.
  - Expertise.
  - Page experience.
  - People-first vs search-engine-first.
- Avoid search-engine-first patterns:
  - Lots of topics with no expertise behind them.
  - Summarizing others without adding value.
  - Writing to a word count.
  - Entering a niche only for traffic.
  - Promising answers that do not exist (for example an unannounced release date).
  - Changing dates to look fresh.
- **Who / How / Why.**
  - **Who:** a clear author with background. Bylines are expected where readers would expect them.
  - **How:** disclose automation and AI use where readers would reasonably want to know. Show testing methodology for reviews.
  - **Why:** created primarily to help people. If the main aim is search traffic, that is misaligned. Automation used *primarily to manipulate rankings* is spam.
- **E-E-A-T** (Experience, Expertise, Authoritativeness, Trust). Trust is the most important part. E-E-A-T is a rater concept used to evaluate systems. It is **not a single ranking factor or score**.
- **YMYL** (health, finance, safety, government/civics/society) gets the highest standard.

### 4. Quality Rater Guidelines, key concepts (11 Sep 2025) [G-SQEG]

- Raters' scores **do not directly affect** any page's ranking. They evaluate proposed system changes [G-SQRG-OV].
- **Page Quality (PQ):** purpose of the page; MC/SC/Ads; who is responsible; reputation (researched off-site); E-E-A-T; YMYL level.
- **Lowest quality** includes:
  - Harmful or deceptive pages.
  - No or little MC; low-effort MC.
  - Copied MC.
  - **MC that is AI-generated or paraphrased with little effort, originality or added value.**
  - Expired-domain abuse; site-reputation abuse; scaled content abuse.
  - Obstructed MC.
- **Filler** (low-value content padding the page) is a poor experience.
- **Needs Met (NM):** FullyM / HM / MM / SM / FailsM, rated for the user's intent in the user's locale.
  - Intent types: Know (incl. Know Simple), Do, Website, Visit-in-person, multiple intents.
  - Freshness matters for time-sensitive queries.
- Use these concepts as an **audit lens**, never as a "Google score".

### 5. Ranking systems [G-RANK]

- **Live systems:**
  - BERT.
  - Crisis information.
  - Deduplication.
  - Exact match domain.
  - Freshness ("query deserves freshness").
  - Link analysis incl. PageRank (still a core system).
  - Local news.
  - MUM (limited uses only).
  - Neural matching.
  - Original content.
  - Removal-based demotions.
  - Passage ranking.
  - RankBrain.
  - Reliable information.
  - Reviews system (English, Spanish, German, French, Italian, Vietnamese, Indonesian, Russian, Dutch, Portuguese, Polish).
  - Site diversity (generally ≤2 results per site; subdomains are usually treated as the same site).
  - Spam detection (SpamBrain).
- **Retired** (folded into core): Helpful content system (Mar 2024), Hummingbird, Panda (2015), Penguin (2016).
- Systems work **page-level**, and site-wide signals and classifiers also contribute.

### 6. Updates [G-UPD]

- **Recent timeline** (Search Status Dashboard):
  - Core updates: Mar 2025, Jun 2025, Dec 2025, **Mar 2026 (27 Mar)**, **May 2026 (21 May)**.
  - Spam updates: Aug 2025, Mar 2026, Jun 2026, Aug 2026, **Sep 2026 (24 Sep, ~13.7 days)**.
  - Discover update: Feb 2026.
  - Check status.search.google.com for anything newer.
- **Core update diagnosis (official method):**
  1. Wait until the rollout completes.
  2. Wait at least one full week afterwards.
  3. Compare the week after with a week before the start.
  4. Review top pages and queries.
     - Small drops (for example 2 → 4): do nothing drastic.
     - Large drops (for example 4 → 29): run a deep assessment against the self-assessment questions, for the site as a whole.
  5. Analyze each search type separately (Web, Images, Video, News).
- Avoid "quick fixes". Delete content only as a last resort.
- Recovery can take months. It may come at the next core update or through unannounced smaller updates. Nothing is guaranteed.
- **Spam updates:** fix the violations; systems may take months to learn. For **link spam**, value lost from discounted links **cannot be regained**.

### 7. Generative AI features: AI Overviews and AI Mode [G-AIF, G-GENAI, G-GSC-AI]

- **Built on core Search:** RAG/grounding from the Search index, plus **query fan-out** (concurrent related sub-queries).
- AI Overviews show only when they add value, and are often absent. AI Mode and AI Overviews use different models, so their links differ.
- **Eligibility:** indexed and eligible to show with a snippet. **No extra technical requirements and no special schema.** The site must also be *included* via the Search Console **Search generative AI** setting (default Include).
- **What Google says to do:**
  - Create non-commodity content with first-hand experience and a unique point of view.
  - Organize content clearly.
  - Use high-quality images and video.
  - Meet the technical basics: crawlable (also at the CDN level), internal links, textual content, page experience.
  - Keep structured data matching visible text.
  - Keep Merchant Center and Business Profile data accurate.
- **What Google says you don't need** (for Google):
  - llms.txt or "AI files".
  - Chunking content.
  - Rewriting for AI.
  - Chasing inauthentic mentions.
  - Special structured data.
  - Creating pages for every fan-out query, which can violate scaled content abuse.
- "AEO/GEO" for Google Search is still SEO. Evaluate third-party AEO/GEO advice critically [G-3P].
- **Measurement:**
  - AI Overviews and AI Mode traffic is counted in the Performance report (Web).
  - Since 3 Jun 2026 there is also a dedicated **Generative AI performance report** for Search and Discover. It was impressions-focused at launch and rolled out worldwide by 31 Aug 2026.
  - Track engagement and conversions in analytics. Google says AI-feature clicks tend to be higher quality: `[Official]` claim, verify on your own data.
- **Controls:**
  - Search Console **Search generative AI** control (property-level Include/Exclude/Inherit). Opting out removes the site from AI Overviews, AI Mode and gen-AI in Discover. Google says it is not a ranking signal elsewhere. Note: this may also remove publisher content inside AI Overview modules such as Top Stories (`[Industry-evidence]`, verify).
  - `nosnippet`, `data-nosnippet`, `max-snippet` and `noindex` limit what is shown.
  - **Google-Extended** (robots.txt token) controls use for Gemini training and grounding outside Search. It does not affect Search inclusion or ranking.
  - Planned for 2027: the shared `__usage_ai-training` token (IETF AIPREF) [G-AIPREF].
- **Agentic:**
  - Browser agents read the DOM, the accessibility tree and screenshots.
  - The **Google-Agent** user-triggered fetcher exists.
  - **Web Bot Auth** is an experimental way to verify agents.
  - **UCP** (Universal Commerce Protocol) is emerging.
  - Business Agent is a conversational brand experience.

### 8. Crawling, indexing and technical [G-CRAWL, G-CANON, G-JS, G-META, G-REDIR]

The details are in `technical-seo.md`. Key official positions:
- robots.txt controls **crawling**, not indexing. A blocked URL can still be indexed without content. Use `noindex`, and do not block the URL in robots.txt, or Google will never see the noindex.
- Canonical signals, from strongest to weaker: redirects > `rel=canonical` > sitemaps. Google may still choose a different canonical. HTTPS and hreflang-cluster URLs are preferred.
- Crawl budget matters mainly for very large sites (roughly 1M+ pages) or fast-changing ones (roughly 10k+ pages changing daily). It is crawl capacity × crawl demand.
- **Faceted navigation:** prevent crawling of useless combinations (robots.txt disallow, fragments, or no links to them), or make the facet URLs optimal (consistent parameter order, 404 for empty results).
- **JavaScript:** Google renders, but rendering is deferred and complex. Rules:
  - Server-side or static rendering is preferred.
  - Dynamic rendering is a workaround.
  - Use the History API, not `#` fragments.
  - Use meaningful status codes (avoid soft 404s in SPAs).
  - Inject canonical and robots tags carefully; do not change them with JS in conflicting ways.
  - Lazy-load content only when it enters the viewport; support paginated loading for infinite scroll.
- **Redirects:**
  - Permanent: 301/308. Temporary: 302/307.
  - Meta refresh and JS redirects are weaker fallbacks.
  - Site moves need a URL map, redirects kept for at least 1 year (preferably indefinitely), updated internal links, and the Change of Address tool for domain moves.
- **Mobile-first indexing:** the same content, structured data, metadata and media on mobile as on desktop.
- **Page experience:** there is no single signal. Core Web Vitals are used by ranking systems, but relevance dominates. Avoid intrusive interstitials.

### 9. Search appearance

- **Title links:** Google may rewrite them. Use a unique, descriptive `<title>` and a clear main heading, and keep them consistent.
- **Snippets:** taken from page content or the meta description. Use the robots snippet controls to limit them.
- **Structured data:** helps eligibility for rich results. It is not a general ranking boost.
  - Must match visible content and follow the guidelines.
  - Removed or limited: HowTo (2023); seven types (June 2025); practice problems (Jan 2026); **FAQ rich results (gone 7 May 2026)**.
  - Still useful: Product/merchant listings, Review snippets (limited contexts), Organization, LocalBusiness, Article, Breadcrumb, Video, Recipe, Event, JobPosting, Dataset (Dataset Search only), structured data carousels (beta, regional).
- **Byline dates, favicons, preferred sources** (publishers can promote "add as preferred source"), Discover, images, video.

### 10. Regional differences [G-REG]

The EEA (DMA-driven) has aggregator units, supplier units, ecosystem carousels, job-site features and structured-data carousels. Türkiye has places-site features. South Africa has a "South African" badge and chip. Always check which SERP features apply in the target country before making recommendations.

### 11. Hiring an SEO and evaluating advice [G-3P]

- No one can guarantee #1 rankings.
- Be wary of "priority submission" offers and secret methods.
- No third-party tool has access to Google's internal ranking or AI data.

<!-- Reference › technical-seo -->
## Technical SEO

Sources: G-CRAWL, G-CANON, G-JS, G-META, G-REDIR, G-MFI, G-PX, RFC9309, RFC9110/9111, SITEMAPS, C-SF, BK-AOS3, BK-HTTP.

### 1. The pipeline mental model
**Discover → Crawl → Render → Index (canonicalize, dedupe) → Rank/Serve.**

Diagnose the earliest broken stage first. For any URL, ask:
- Is it discoverable (linked, in a sitemap)?
- Is it crawlable (robots.txt, auth, WAF, status code)?
- Does it render (JS, blocked resources)?
- Is it indexable (noindex, canonical, duplicate, quality)?
- Is it selected as canonical?
- Does it rank for anything?

GSC **Page indexing** report statuses map to these stages:
- "Discovered – currently not indexed": a crawl-demand, capacity or quality problem.
- "Crawled – currently not indexed": usually quality or duplication.
- "Duplicate, Google chose different canonical", "Alternate page with proper canonical", "Soft 404", "Blocked by robots.txt", "Excluded by noindex".

### 2. HTTP essentials [RFC9110, BK-HTTP]
- **200** OK.
- **301/308** permanent (308 keeps the method). **302/307** temporary.
- **304** Not Modified. Supports efficient recrawl; send `ETag`/`Last-Modified`.
- **404/410** gone. 410 is slightly more explicit, and both get dropped.
- **429/503** temporary overload. Google slows crawling. Prolonged 5xx or 429 leads to deindexing risk.
- Use 503 (with `Retry-After`) for planned downtime, **not** 200 maintenance pages.
- **Soft 404:** a 200 status on an empty or "not found" page. Return a real 404, or redirect to a truly equivalent page.
- Headers that matter: `Content-Type`/charset, `Cache-Control`, `Vary` (for dynamic serving by user agent), `X-Robots-Tag`, `Link: rel=canonical` (for PDFs), `Content-Language` (for Bing and Baidu signals).
- Googlebot fetches the first 15 MB of HTML or a supported text file (verify the current limit). It supports HTTP/1.1 and HTTP/2, and gzip, deflate and Brotli.

### 3. robots.txt [RFC9309, G-CRAWL]
- Location: `/robots.txt` at each host, covering that protocol + host + port. Subdomains need their own file.
- Directives: `user-agent`, `allow`, `disallow`, `sitemap`. Google ignores `crawl-delay`; Bing and Yandex use it. `*` and `$` wildcards are supported.
- **Most specific (longest) matching rule wins.** On a tie, `allow` wins. The most specific user-agent group applies, and groups do not combine except for identical names.
- **Common gotcha:** once a `User-agent: Googlebot` group exists, Googlebot ignores every rule in `User-agent: *`. Repeat any shared disallows inside the specific group. `scripts/robots_sitemap_check.py` shows the effective rules.
- Status handling:
  - 4xx (except 429): treated as no restrictions.
  - 5xx: crawling is paused at first; after about 30 days the last cached copy is used, or no restrictions apply.
  - Cached up to about 24 h.
- **Never block** CSS/JS that rendering needs. Never use robots.txt to hide sensitive data (use authentication). Never use it to deindex (use noindex and allow crawling).

### 4. Indexing controls [G-META]
- `<meta name="robots" content="noindex">` or the `X-Robots-Tag: noindex` header.
- Snippet controls: `nosnippet`, `max-snippet:N`, `max-image-preview:large|standard|none`, `max-video-preview`, `notranslate`, `noimageindex`, `unavailable_after`.
- `data-nosnippet` on HTML elements excludes those parts from snippets and AI features.
- Bot-specific variants are allowed: `<meta name="googlebot" …>`.
- Conflicting directives: the most restrictive one wins.

### 5. Canonicalization [G-CANON]
- Sources of duplication:
  - http/https, www/non-www, trailing slash, uppercase.
  - Parameters (tracking, sort, session).
  - Printer versions, faceting, pagination.
  - Syndication; localized near-duplicates.
- Signals (strongest first): 301 redirect → `rel=canonical` (HTML or header) → sitemap inclusion → internal links → hreflang cluster → HTTPS preference.
- Rules:
  - Use absolute canonical URLs.
  - Canonicals must be self-referencing on canonical pages.
  - A canonical must point to a 200, indexable, non-redirecting URL.
  - Never canonicalize page 2+ of a series to page 1.
  - Do not use robots.txt for canonicalization.
  - Do not mix in conflicting signals (for example a canonical to A while the sitemap lists B).
- Cross-domain canonicals work for syndication. They are a hint, not a directive.

### 6. XML sitemaps [SITEMAPS, G-CRAWL]
- Limits: 50,000 URLs and 50 MB uncompressed per file. Use a sitemap index for more.
- Include only canonical, indexable, 200 URLs.
- `lastmod` must be accurate (Google uses it when it is reliably correct). Google ignores `priority` and `changefreq`.
- Extensions: image, video, news (articles from the last 2 days), hreflang (`xhtml:link`).
- Submit in GSC or Bing WMT, and reference in robots.txt.
- Segment sitemaps by template or section so GSC indexing data can be read per segment. This is a strong diagnostic practice.

### 7. Site architecture and internal linking
- Keep a shallow, logical hierarchy. Important pages should be reachable within a few clicks.
- Use descriptive, stable URLs. Group topically related pages in directories [G-SSG].
- Use crawlable `<a href>` links; avoid JS `onclick` navigation. Anchor text should be descriptive [G-CRAWL link best practices].
- Internal link equity: hub/category pages, breadcrumbs, contextual links, related modules.
- Find orphan pages by comparing crawl vs sitemap vs analytics vs logs.
- Use Screaming Frog **Link Score** (an internal PageRank-like metric after crawl analysis) as a *relative* internal-authority signal [C-SF].
- Pagination: use crawlable `<a href>` links to the pages of a series and self-canonical each page. `rel=prev/next` is not used by Google.
- Infinite scroll: provide paginated URLs as well [G-JS].

### 8. JavaScript SEO and rendering [G-JS]

| Approach | SEO risk | Notes |
|---|---|---|
| SSR (server-side rendering) | Low | HTML is complete on the first response. Watch TTFB |
| SSG (static generation) | Lowest | Best for stable content |
| ISR (incremental static regeneration, e.g. Next.js) | Low | Watch stale content and cache invalidation; keep `lastmod` accurate |
| CSR (client-side only) | High | Indexing is delayed or incomplete. Other engines and AI crawlers often do not execute JS |
| Dynamic rendering | Medium | Workaround only; maintenance burden |
| Hydration/streaming (React Server Components) | Low–Med | Verify that the final HTML contains content and links |

**Checks:**
- Compare raw HTML and rendered HTML (GSC URL Inspection "View crawled page", or Screaming Frog JS rendering mode) for content, links, titles, canonicals, robots and structured data.
- Blocked resources; JS errors; content gated behind interaction (clicks, scroll); `#!` or hash routing; soft 404s from SPA routes returning 200.
- `next/link` produces real anchors. Check that `metadata`/`generateMetadata` produce the correct title, canonical and robots. Return `notFound()` so the route sends a real 404. Avoid `noindex` in preview environments leaking to production.
- **Most AI crawlers do not render JS** (`[Industry-evidence]`/`[Practitioner]`; verify per bot). Server-rendered content matters more for AI visibility outside Google.

### 9. Core Web Vitals and performance [G-PX]
- Thresholds, "good" at the **75th percentile of field data**, mobile and desktop separately: **LCP ≤ 2.5 s · INP ≤ 200 ms · CLS ≤ 0.1**. Poor: LCP > 4 s, INP > 500 ms, CLS > 0.25. INP replaced FID on 12 Mar 2024.
- **Field data** (CrUX, GSC CWV report, RUM via `web-vitals`) decides the assessment. **Lab data** (Lighthouse) is for diagnosis only.
- **Lighthouse variability** [R-LH2025]: a 2025 study found Performance scores fluctuating across repeated runs (CLI roughly 86–95 on one site; DevTools 21–100 across devices and sites). Accessibility, SEO and Best Practices scores stayed stable.
  - Run lab tests **3–5 times** and report the median.
  - Record the Lighthouse version, device mode, throttling settings and location.
  - Never compare single runs before and after a change.
  - The Lighthouse "SEO" category is a basic checklist, not a ranking score.
- **LCP fixes:**
  - Lower server TTFB with a CDN and caching.
  - Preload the hero image and set `fetchpriority="high"`.
  - Do not lazy-load the LCP element.
  - Use modern formats (AVIF/WebP), correct sizing and critical CSS.
- **INP fixes:**
  - Break up long tasks and yield to the main thread.
  - Reduce third-party scripts.
  - Avoid heavy hydration; debounce input handlers.
- **CLS fixes:**
  - Set dimensions on media.
  - Reserve space for ads and embeds.
  - Use `font-display` and size-adjust; avoid inserting content above existing content.
- Page experience is one of many signals; relevance dominates. Do not sell CWV as a ranking silver bullet. Sell it as UX plus conversion plus a tie-breaker (`[Official]` framing).

### 10. Mobile [G-MFI]
- Google indexes the mobile version. Content, links, structured data, metadata and alt text must be equivalent across mobile and desktop.
- Responsive design is recommended. Dynamic serving needs `Vary: User-Agent`. Separate m-dot sites need bidirectional annotations; avoid them for new builds.
- Avoid intrusive interstitials. Tap targets and legible fonts are accessibility and UX issues.

### 11. Security
- HTTPS everywhere, with HSTS, valid certificates and no mixed content.
- Monitor GSC Security Issues and Manual Actions. Hacked-content signs: unknown pages, spam keywords in `site:` results, cloaked redirects by referrer.
- Keep CMS and plugins patched; WordPress plugin vulnerabilities are a common vector.

### 12. Log-file analysis
- Logs are the **only** ground truth for what bots actually crawl.
- Fields: timestamp, IP, user agent, URL, status, bytes, response time, referrer.
- Verify Googlebot by reverse DNS (googlebot.com/google.com) or Google's published IP JSON. Verify OpenAI bots via their IP JSON files.
- Questions logs answer:
  - Crawl share by section and template.
  - Crawl waste (parameters, facets, 404s, redirects).
  - Crawl frequency of key pages.
  - Time-to-crawl after publish.
  - Status code distribution for bots.
  - AI-bot activity.
- Tools: Screaming Frog Log File Analyser, BigQuery, Python/pandas (`scripts/` pattern), ELK.

### 13. Crawl budget (large sites) [G-CRAWL]
- Relevant at roughly 1M+ URLs, or 10k+ URLs changing daily, or when GSC shows many "Discovered – not indexed" URLs.
- Levers:
  - Remove or deny low-value URL spaces: facets, internal search, infinite calendars, session IDs.
  - Fix redirect chains and soft 404s.
  - Return 304s; keep the server fast.
  - Prune or consolidate thin pages.
  - Accurate `lastmod`; strong internal linking to important URLs.
- There is no way to "buy" crawl budget. Speed plus demand (popularity and freshness) raise it.

### 14. International technical (see international-seo.md)
hreflang, URL structures, geotargeting, and avoiding IP/locale-based forced redirects for bots.

### 15. Migrations [G-REDIR, BK-AOS3]
Types: domain change, HTTPS, CMS/platform, URL restructure, merge, international restructure, JS framework rebuild. See `Workflow › website-migration`.

**Critical rules:**
- Build a 1:1 URL map (old → closest equivalent). Never redirect everything to the homepage.
- Use single-hop 301s. Keep them for at least 1 year, ideally indefinitely.
- Update internal links, canonicals, hreflang and sitemaps to the new URLs. Submit both old and new sitemaps temporarily.
- Use the GSC Change of Address tool for domain moves.
- Benchmark before the move; monitor daily for 4–8 weeks. A temporary fluctuation is normal. A sustained loss points to mapping, content or signal problems.
- Staging: block it with authentication (not just robots.txt). Make sure the noindex and robots rules do not ship to production.

### 16. Screaming Frog quick configuration [C-SF]
- **Memory vs database storage:** use database mode on an SSD for large crawls. Allocate RAM: about 8 GB for <200k URLs; 16 GB+ for 1M+.
- **JavaScript rendering mode** with a rendered-vs-raw comparison.
- **Crawl Analysis** for Link Score, near-duplicates (minhash similarity threshold, default 90%), orphan detection (with GA/GSC/sitemap integration).
- APIs: PSI/CrUX (CWV incl. INP), GSC, GA4, link metrics.
- Custom extraction (XPath/CSS/regex) and custom JavaScript snippets, including AI integrations for embeddings and classification.
- Command line and scheduling for automated audits.

<!-- Reference › content-and-on-page -->
## Content Engineering and On-Page SEO

Sources: G-HELP, G-GENAI, G-AICONT, G-SSG, G-SQEG, G-SD, G-IMG, BK-TAYA, BK-AOS3, BK-DUM.

### 1. On-page elements

| Element | Guidance | Evidence |
|---|---|---|
| `<title>` | Unique, descriptive, front-load the main topic, include the brand where useful, avoid boilerplate and stuffing. No fixed character rule: aim to fit about 50–60 characters on desktop, but Google truncates by pixels and may rewrite. | [Official] title link docs; length is [Practitioner] |
| Meta description | Not a ranking factor. Influences CTR when used. Unique summary of the page. | [Official] |
| H1 and headings | One clear main heading that matches the title intent. Use a logical H2/H3 outline for readers. There is no "one H1" rule from Google. | [Official]/[Practitioner] |
| URL | Short, readable, words separated by hyphens, stable, lowercase. Avoid changing URLs without reason. | [Official] G-SSG |
| Internal links | Descriptive anchors. Link from relevant, authoritative pages. Use breadcrumbs. | [Official] |
| Images | Use `<img>` with `alt` (describe the image for accessibility; keywords only where natural), descriptive filenames, responsive `srcset`, modern formats, placed near relevant text, image sitemap where useful. | [Official] G-IMG |
| Structured data | JSON-LD preferred. Must match visible content. Choose types that are eligible for rich results and also describe entities (Organization, Person, Product, LocalBusiness, Article, BreadcrumbList). | [Official] G-SD |
| Main content (MC) | Satisfies the intent fast. Answer first, then depth. Shows experience and evidence. | G-SQEG |
| Meta keywords | Ignored by Google. | [Official] |

### 2. People-first content: a working definition
Content earns its place if it does at least one of these:
- Gives **original information**: research, data, testing, reporting, analysis.
- Shows **first-hand experience**: used the product, visited the place, did the procedure.
- Adds **expert insight** beyond common knowledge. This is "non-commodity content" [G-GENAI].
- Is **substantially more complete or useful** than existing results for the user's task.
- Has a **clear purpose and a satisfied reader**. Ask: "would visitors be satisfied after reading?"

**Information gain** `[Practitioner/Research concept]`: new facts, perspectives or data that other ranking documents lack. Google has a patent on information-gain scoring, but a patent does **not** confirm the concept is deployed. Use information gain as an editorial goal, not a ranking claim.

### 3. E-E-A-T implementation (trust signals readers can verify)
- **Author:** bylines, author pages with credentials and experience, links to profiles, consistent identity (Person schema optional).
- **Organization:** About page; contact details; physical address where relevant; editorial policy; corrections policy; reviews and testing methodology; ownership and funding disclosure; customer service information [G-SQEG 2.5.3].
- **Evidence:** citations to primary sources; original photos and data; dates (published/updated, honest); expert review for YMYL ("medically reviewed by…" only if true).
- **Reputation:** what others say (reviews, press, awards, forums). Raters research this off-site [G-SQEG 3.3].

### 4. AI-assisted content (allowed, with conditions) [G-AICONT, G-SPAM]
- Google rewards quality regardless of how content was produced. Automation **primarily to manipulate rankings** is spam.
- Required process:
  - Human strategy and expertise.
  - Fact-checking every claim.
  - An original contribution added.
  - Editing for voice and accuracy.
  - Disclosure where readers would expect it.
  - Accurate metadata. AI-generated images in Merchant listings must follow labeling rules (verify current Merchant Center policy).
- Never publish AI output at scale without review. Never generate "location pages" or "keyword pages" with only swapped variables.

### 5. Content strategy frameworks
- **They Ask, You Answer** [BK-TAYA]:
  - Answer the questions buyers actually ask, honestly, especially the "Big 5": cost/price, problems, versus, reviews, best-of.
  - Includes topics companies avoid, such as pricing ranges and competitor comparisons.
  - Make it an in-house culture: sales and subject-matter experts feed topics, plus "assignment selling", where content is used in the sales process.
  - Works especially well for B2B and services.
- **Hub-and-spoke topical architecture** (see keyword-intelligence.md §6).
- **Product-led content** (`[Practitioner]`, Eli Schwartz public premise): content and pages that *are* the product experience, such as tools, calculators, templates, data pages and comparison engines.
- **Content for each funnel stage**, mapped to conversion paths and CTAs.

### 6. Content briefs
Use `Template › content-brief-template`. A brief must include:
- Target intent and reader.
- The SERP reality (formats that win).
- Primary and secondary topics (not a keyword-density list).
- Questions to answer.
- Unique angle and information gain (what *we* know that others don't).
- Required evidence and experts.
- Outline.
- Internal links in and out.
- Media.
- Schema.
- CTA.
- Success metric.
- Review requirements (YMYL).

### 7. Content lifecycle: audit, refresh, consolidate, prune
1. **Inventory:** URL, template, topic, traffic (GSC clicks/impressions, 16 months), conversions, links, last updated, word count (diagnostic only), indexability.
2. **Classify:**
   - **Keep.**
   - **Refresh:** decaying, still relevant.
   - **Consolidate:** overlapping or cannibalizing → merge + 301.
   - **Improve:** right topic, weak page.
   - **Noindex:** useful to users, not search-worthy, such as thin tag pages.
   - **Remove (404/410):** no value, no traffic, no links.
3. **Content decay analysis:** compare trailing periods (e.g., last 3 months vs the same 3 months last year, and vs the prior 3 months). Flag pages with sustained click loss. Separate the causes:
   - Ranking loss.
   - CTR loss (SERP feature or AI Overview added).
   - Demand loss (Trends).
   - `scripts/gsc_compare.py` automates this.
4. **Refresh honestly:** update facts, add new information, re-test. Change the date **only** with substantive changes [G-HELP].
5. Google's position: deleting is a last resort. Prefer improving. If whole sections were made for search engines, removing them can help the rest of the site [G-UPD].

### 8. Editorial governance
- Style guide; source standards; a fact-check checklist; expert reviewer roster (YMYL); update SLAs for time-sensitive pages; AI-use policy; plagiarism and duplication checks; an accessibility checklist.
- RACI for publishing: who writes, reviews, approves and publishes.

### 9. UX elements that affect SEO outcomes
- Fast, stable pages (CWV).
- No intrusive interstitials.
- Ads that don't overwhelm the MC [G-SQEG Distracting Ads].
- Clear navigation.
- Readable typography; accessible design (WCAG).
- Visible trust signals.
- Logical next steps.

<!-- Reference › keyword-intelligence -->
## Keyword Intelligence

Sources: BK-AOS3 (keyword research process), BK-DUM (keyword strategy, PPC lessons, competitive positioning), G-SQEG (intent), G-GENAI (fan-out, no need to chase every variant), BK-TAYA, R-IIR.

### 1. Principles
- Keywords are proxies for **problems and tasks**. Map them to business value, not volume alone.
- Volume numbers are estimates. Tools disagree, and GSC impressions are ground truth only for queries where you already appear. **Never invent volumes.**
- Modern engines match meaning: RankBrain, neural matching, BERT, fan-out [G-RANK, G-GENAI]. One strong page can satisfy a cluster of variants. Do not create a page per variant; doing so risks doorway or scaled-content problems.
- Business-first prioritization (product-led SEO premise, [BK-PLSEO public premise; `[Practitioner]`]): target what the product or service can actually satisfy and monetize, and size the opportunity by total addressable demand, not individual keywords.

### 2. Discovery process (adapted from BK-AOS3)
1. **Seeds:** products, services, categories, problems, use cases, brand terms, competitor names, industry jargon *and* customer language (sales calls, support tickets, reviews, forums, Reddit/Quora, WhatsApp/FB groups in markets like Pakistan).
2. **Expand:** synonyms, modifiers (best, cheap, near me, price, vs, for [audience], in [city], 2026), questions (who/what/how/why/can/does), local language and transliteration (e.g., "solar panel price in Pakistan" + "solar panel ki qeemat"), misspellings.
3. **Sources:**
   - GSC queries (16 months).
   - Bing WMT keyword research.
   - Google Ads Keyword Planner (ranges unless the account spends).
   - Google Trends (relative interest; excellent for seasonality and region comparisons).
   - Autocomplete, People Also Ask, related searches.
   - Third-party tools (Semrush, Ahrefs, Moz, etc.).
   - Competitor rankings.
   - Internal site search; paid search query reports (the best intent data you will have) [BK-DUM].
   - AI-assistant prompt research (ask the assistants; observe fan-out style sub-questions).
4. **Clean:** dedupe, normalize, remove irrelevant terms, tag by language and market.

#### 2a. Pattern and funnel lenses (from practitioner books; see practitioner-frameworks.md)
- **Keyword patterns** [BK-SEOWB]:
  - Core term + synonyms + helper words (price, near me, best, quote, free, online, in [city]).
  - Plain language often outranks jargon in volume ("knee doctor" vs "orthopedic surgeon"). Check per language and market.
- **Volume vs value** [BK-SEOWB]: educational (early-stage, high volume) vs transactional (late-stage, high value). Lead-gen sites start with transactional terms.
- **Keyword funnel** [BK-LI5]: awareness, research, consideration, decision, each mapped to page types (home and category, guides, comparisons and reviews, product and service pages).
- **Striking-distance targets** [BK-BLUEPRINT]: existing pages at positions about 6–20 are the fastest wins.

### 3. Intent classification
Use a two-axis label.

**Task:**
- Know (incl. Know Simple).
- Do / transactional.
- Website / navigational.
- Visit-in-person / local.
- Commercial investigation: "best", "vs", "review".

These follow the G-SQEG categories plus a commercial-investigation label.

**Funnel stage:** problem-aware → solution-aware → product-aware → purchase → post-purchase.

**Validate intent on the live SERP**, in the target country, language and device. The SERP shows which result types Google thinks satisfy the query:
- Guides, category pages, product pages, local pack, video, forums, tools, news.
- AI Overview present? Marketplaces or aggregators dominating (and EEA units [G-REG])?

**Mixed-intent SERPs:** decide which intent your page serves, or build a page that serves the dominant and secondary intents in a sensible order.

### 4. Clustering
- **SERP-overlap clustering** (most reliable for "can one page rank for both?"): two keywords belong together if their top-10 results share ≥ N URLs. N is usually 3–4 of 10. Needs SERP data from a licensed tool or API. Don't scrape Google [G-SPAM machine-generated traffic].
- **Semantic clustering** (cheap first pass): embeddings or lexical similarity. `scripts/keyword_clusterer.py` does lexical + optional SERP-overlap clustering.
- Output: cluster → primary keyword → secondary terms → intent → recommended page type → existing URL (if any) → priority.

### 5. Keyword mapping and cannibalization
- **One primary cluster per URL; one URL per cluster.** Record it in `Template › keyword-mapping-template`.
- **Cannibalization:** multiple URLs ranking alternately or splitting impressions for the same intent.
  - Detect it in GSC: query → multiple pages with meaningful impressions, with positions flipping over time.
  - Fix by consolidating (merge plus a 301), differentiating intent, re-targeting internal links and anchors, or canonicalizing when appropriate.
  - Not every multi-URL ranking is a problem. Two results from one site can both be useful (site diversity allows up to ~2) [G-RANK].

### 6. Topical maps and architecture
- **Pillar/hub** (broad topic) → **clusters** (subtopics) → **supporting pages** (questions, comparisons, use cases), with deliberate internal links both ways.
- Build from entity relationships: the core entity, its attributes, related entities, tasks and problems (see semantic-entity-and-ir.md).
- Cover a topic **because users need it** and you can add value, not to "complete" coverage for its own sake.

### 7. Prioritization
For each cluster:

score = business value (1–5) × intent fit (1–5) × ability to win (1–5; SERP competition, your authority, content gap) ÷ effort (1–5)

Factor in time-to-impact and seasonality. This is an internal model; label it as one.

**Opportunity sizing** `[Hypothesis]`: demand (range) × expected CTR at the target position (use your own GSC CTR curve where possible, not industry averages) × conversion rate × value. Present it as scenarios (conservative, base, optimistic) and state that AI features and SERP features reduce CTR.

### 8. International keyword research
- Research **natively** in each market. Never translate a keyword list.
- The same product can have different names (e.g., "mobile" vs "cell phone"; "flat" vs "apartment"; Arabic dialect differences; Urdu vs English vs Roman Urdu).
- Check local engine share and local SERP composition per country.
- Currency, units, local brands, local regulation terms (e.g., "DRAP registered" in Pakistan, "SFDA" in Saudi Arabia).

### 9. Competitor keyword gaps
Gap types:
- **Missing:** competitors rank, you don't.
- **Weak:** you rank on page 2+.
- **Untapped:** no strong result exists. Often found in questions, problems and comparisons (BK-TAYA "Big 5").
- **Strong:** defend these.

Use real competitors **in the SERP**, which may be marketplaces, publishers or forums rather than business rivals.

### 10. Conversion-oriented research
- Prioritize bottom-funnel terms first for new sites with low authority but clear commercial intent: services + city, product + price, "X vs Y", "X alternatives", "best X for Y", problem → solution queries.
- **They Ask, You Answer "Big 5"** [BK-TAYA]: cost and price, problems, versus/comparisons, reviews, best-of lists. These are question classes buyers actually ask, and they often convert disproportionately (`[Practitioner]`).

<!-- Reference › semantic-entity-and-ir -->
## Search Science, Semantic and Entity SEO

Purpose: to explain *mechanisms* so recommendations rest on how retrieval works, **not** to claim knowledge of Google's proprietary weights. Sources: R-IIR, R-BM25, R-PAGERANK, R-BERT, R-MONOBERT, R-LIN2020, R-DPR, R-RAG, R-LTR, R-KG, R-DOC2Q, R-GEO, G-RANK, G-GENAI.

### 1. Classic information retrieval
- **Inverted index:** term → posting list (doc IDs, positions, frequencies). Indexing transforms text: tokenization, normalization, stemming or lemmatization, which is language-specific. This is why morphology-rich languages (Arabic, Russian, Urdu) and scripts matter.
- **TF-IDF:** a term matters more if it is frequent in the document and rare in the corpus.
- **BM25:** TF saturation (k1) plus document-length normalization (b). It is still the standard first-stage lexical baseline in research. Lesson: repeating a term has *diminishing* returns, so keyword stuffing is useless as well as spam [R-BM25].
- **Query-document matching problems:**
  - Vocabulary mismatch: users and documents use different words. Fixed by query expansion, synonyms, document expansion (doc2query) and neural matching.
- **Evaluation:** precision, recall, nDCG, MRR. Relevance judgments come from human raters, which is the analogue of Google's quality raters evaluating changes [G-SQRG-OV].

### 2. Link analysis
- **PageRank** [R-PAGERANK]: a random-surfer model in which a link passes a share of importance. Google confirms PageRank (evolved) is still part of its core systems [G-RANK].
- Implications:
  - Internal links distribute importance.
  - Links from important, relevant pages matter more.
  - Manipulated links are discounted (SpamBrain, link spam updates).
- Anchor text gives the target page a description of what it is about (descriptive anchors are an `[Official]` best practice).

### 3. Learning to rank
- Machine-learned models combine many features (relevance, quality, freshness, location, personalization context) into a ranking function: RankNet → LambdaMART [R-LTR].
- Lesson: no single factor "wins". Factors interact non-linearly and by query class. This is why "ranking factor" checklists with fixed weights are false precision.

### 4. Neural IR and transformers
- **BERT** (contextual embeddings) understands how word order and prepositions change meaning. Google uses BERT in ranking [G-RANK].
- **Multi-stage ranking** [R-LIN2020, R-MONOBERT]: a cheap first stage (BM25 or dense retrieval) retrieves candidates, and expensive neural re-rankers score them.
- **Dense retrieval / vector search** [R-DPR]: queries and passages become embeddings, and the nearest neighbors are retrieved. It captures semantic similarity without exact term overlap.
- **Passage-level understanding:** Google's passage ranking evaluates sections of pages [G-RANK]. Clear sections with descriptive headings help both users and passage-level systems. This does **not** mean chunking pages artificially [G-GENAI].
- **Neural matching / RankBrain** relate words to concepts [G-RANK]. Optimizing for exact-match variants matters less than covering the *concept* well.

### 5. Entities and knowledge graphs
- **Entity:** a uniquely identifiable thing (person, organization, place, product, concept) with attributes and relationships. Google introduced its Knowledge Graph as "things, not strings" [R-KG].
- Entity pipeline in NLP:
  - Named entity recognition (NER).
  - Entity linking/disambiguation (mapping a mention to a KG entry, e.g., "Apple" → company or fruit).
  - Relation extraction.
- **Entity SEO in practice:**
  1. **Define the core entities:** your organization, people, products and services, locations, and topics.
  2. **Disambiguate:** consistent name, address, logo and descriptions across your site and profiles. Organization or Person schema with `sameAs` links to authoritative profiles (Wikidata, Wikipedia if notable, LinkedIn, Crunchbase, official registries, GBP).
  3. **Describe relationships:** the founder of, offers, located in, part of, manufactured by. Both visible content and schema.
  4. **Cover attributes** users care about (specs, prices, comparisons, use cases).
  5. **Earn corroboration:** mentions on reputable third-party sites, which also matters for AI systems summarizing "what the web says" [G-GENAI].
- Knowledge panels: you can claim and suggest edits. You cannot buy or force one.
- Tools for entity analysis: Google Cloud Natural Language API (entity salience), Wikidata, InLinks (Dixon Jones; `[Practitioner]` tool), spaCy.

### 6. Query understanding and expansion
- Spelling correction, synonyms, intent classification, freshness detection (QDF), location inference, and **query fan-out** in AI features [G-GENAI].
- Lesson: anticipate the *sub-questions* a task implies and answer them where they belong. That might be one comprehensive page or a well-linked cluster. Don't create a page per fan-out query.

### 7. Retrieval-augmented generation (RAG)
- **Pipeline** [R-RAG]: retrieve relevant documents/passages → generate an answer conditioned on them → cite the sources.
- **Google's AI features** use core Search ranking for retrieval/grounding [G-GENAI]. **Other assistants** use their own or partner indexes: Copilot uses Bing; ChatGPT uses its own index via OAI-SearchBot plus partners; Perplexity and Claude have their own search crawlers.
- **What plausibly increases the chance of being retrieved and cited** (`[Research]`/`[Hypothesis]`; not guaranteed):
  - Being indexed and crawlable by *that* platform's bot.
  - Ranking well in its underlying index.
  - Clear, self-contained statements of fact with evidence.
  - Unique data or quotes.
  - Entity clarity.
  - Freshness for time-sensitive topics.
  - Corroboration across sources.
- The GEO paper [R-GEO] reported that citations, statistics and quotations improved visibility in its *research* generative engine. **This is not proven for production systems.** Treat it as `[Hypothesis]` and test.

### 8. Semantic content checklist (derived, not a ranking formula)
- Is the main entity unambiguous? Are its key attributes and relationships covered?
- Are the subtopics users expect covered (check the SERP, PAA, forums, fan-out style sub-questions)?
- Are terms and synonyms used naturally? Is there no stuffing (BM25 saturation)?
- Do headings describe the sections?
- Is the answer stated clearly near the top, with depth below?
- Does the structured data match the visible entities?

### 9a. IR foundations: definitions and model families [R-IRCOURSE]
- **Classic definitions:**
  - Mooers (1951): IR converts a user's information need into a list of documents useful to that user.
  - Salton (1980): IR systems analyze, organize, search and retrieve stored items in response to queries.
  - The core concept is **relevance to an information need**. Keywords are only an imperfect expression of that need.
- **Model families taught in modern IR courses:**
  - Boolean.
  - Vector space (TF-IDF).
  - Probabilistic (BM25).
  - Language models.
  - Learning to rank.
  - Neural/representation learning (dense retrieval, transformers).
  - LLM + RAG for conversational search.
- **System-centered evaluation:** test collections with relevance judgments, measured with precision, recall, MAP and nDCG.
- SEO lesson: engines are judged on whether they satisfy needs, so durable SEO optimizes for need satisfaction, not for term matching.

### 9b. Search systems at scale: what Google's infrastructure history implies [R-DEAN2010]
Jeff Dean's 2010 Stanford talk compares Google Web Search in 1999 and 2010:
- Document count grew from tens of millions to tens of billions.
- Index update latency fell from months to tens of seconds.
- Average query latency fell from under 1 s to under 0.2 s.

**Architecture concepts (2010; the details have certainly changed since):**
- The index is **sharded by document ID** and replicated for capacity.
- A **root → parent → leaf** serving tree fans each query out to the shards and merges the results.
- **Doc servers** generate the title and **query-dependent snippet** for each result.
- Index results and snippets are heavily **cached**.
- **Universal Search** (2007) blended news, images, video and other verticals into one results page.
- Batch infrastructure: GFS, MapReduce, BigTable, and later Spanner.

**SEO implications** `[Research → Hypothesis]`:
- Snippets are built per query from page content, so clear, well-written passages matter more than meta descriptions alone. This is consistent with the official snippet docs.
- Near-real-time indexing exists, but **crawl and index priority varies** by page importance and freshness demand. "Indexed fast" is not guaranteed for every URL.
- At web scale, cheap first-stage retrieval comes before expensive ranking (multi-stage ranking, §4). Pages must be retrievable, which requires clear topical relevance and good internal linking, before quality signals can help.
- Vertical blending (images, video, news, local) means SEO includes those surfaces.

### 9c. Entity-enhanced semantic search (research example) [R-NER2025]
A 2025 study built an academic-paper search engine that combines **named-entity recognition** (methods, datasets, tasks) with semantic encoders (Sentence-BERT) and hybrid ranking. It reported better precision and more explainable results than keyword-only baselines, with a relative improvement of about 6% on its benchmark.
- It is domain research, **not evidence about Google**.
- It supports the general principle behind entity SEO: explicit, well-defined entities (names, attributes, relationships) make content easier for retrieval systems to match and explain.

### 9. Patents and leaks: how to talk about them
- Patents show what Google *explored*. Leaks show attributes that *exist* in some system. Neither tells you weight, use or current deployment.
- Say: "A Google patent describes X; Google has not confirmed using it" `[Research]/[Hypothesis]`.
- Never say: "Google uses X ranking factor."

<!-- Reference › authority-and-links -->
## Authority, Links and Digital PR

Sources: BK-ULB (Ward & French), G-SPAM link spam, G-RANK (PageRank), G-UPD (link spam updates), BK-AOS3/4 (promoting your site), G-GENAI (mentions).

### 1. Policy boundary (read first) [G-SPAM]
**Prohibited** when done to pass ranking credit:
- Paying money, goods, services or free products in exchange for links.
- Excessive link exchanges.
- Automated links.
- Keyword-anchored links in guest posts, advertorials or press releases.
- Low-quality directories, widgets, sitewide footer links across sites, forum signatures.
- PBNs.
- Content made only to carry links.

**Allowed:**
- Earned editorial links.
- Paid or sponsored placements qualified with `rel="sponsored"` or `rel="nofollow"`.
- UGC links qualified with `rel="ugc"`.
- Normal partnerships and PR.

**Link spam update consequence:** discounted link value cannot be regained [G-UPD]. Tell clients this before they buy "packages".

### 2. What makes a site link-worthy [BK-ULB ch. 2, 5, 15]
Linkable assets, the reasons other people link:
- Original data and research; tools and calculators; definitive resources and guides.
- Expert commentary; local or community resources; events and sponsorships (qualified); scholarships (beware abuse patterns).
- Visualizations; templates; free versions of products; strong product or service pages people genuinely cite.
- **Market-pain analysis:** find the recurring problems in a market (forums, support, reviews) and build the asset that solves them. Links follow usefulness.

### 3. Campaign design [BK-ULB ch. 3–4, 18, 25]
1. **Goal:** which pages need authority and why (commercial pages often attract links poorly; use internal links from linkable assets to pass equity).
2. **Opportunity analysis for your keyword space** [ch. 7]. Which link types exist in this niche?
   - Resource pages, roundups, news and press, industry associations, local directories with real editorial standards, supplier and partner pages, university or government resources (only where genuinely relevant), podcasts, communities.
3. **Prospecting** [ch. 8–11]:
   - Search-operator queries (e.g., `intitle:resources "keyword"`, `"keyword" inurl:links`).
   - Competitor backlink analysis (Ahrefs, Semrush, Majestic, Moz, Bing WMT).
   - Monitoring news and RSS.
   - Lists and directories of the niche's publications.
   - Unlinked brand mentions.
   - Broken-link opportunities.
4. **Qualification** [ch. 12–13]:
   - Topical relevance.
   - Real audience and traffic; editorial standards.
   - Would the link make sense with no SEO value at all? That is the **link-trust test**.
   - No signs of a link-selling network (sponsored-post price lists, unrelated outbound links, thin content).
   - Third-party metrics are vendor estimates and only screens.
5. **Relationship building** [ch. 14]: engage before asking, provide value, personalize, and think long-term.
6. **Acquisition and requests** [ch. 16–17]: a short, specific, honest request that shows why the resource helps *their* audience.
7. **Tactics, rewritten for today's policies:**
   - **Guest contributions** [ch. 19]: for expertise and audience, not anchors. Author bio links are fine, but avoid keyword anchors. Large-scale guest-posting campaigns aimed at links violate policy.
   - **Broken-link building** [ch. 20]: legitimate, because you offer a working replacement resource.
   - **Bulk outreach** [ch. 21]: only with genuine personalization and relevance. Mass templated outreach is spam to recipients and low-yield.
   - **Reciprocal links** [ch. 22]: natural cross-references between genuinely related partners are fine. *Excessive* exchanges or partner pages built for cross-linking are link spam. **The book's "viable reciprocal links" framing must be read through the current policy.**
8. **Metrics** [ch. 4]:
   - Links earned by quality tier; referring domains (relevant); referral traffic.
   - Rankings and traffic of the target pages (lagging); brand mentions; coverage in target publications.
   - **Not** "DA increased".

### 4. Digital PR
- Data-led stories: surveys, original analysis, indexes ("Karachi rent index", "cost of X in Pakistan 2026").
- Reactive PR: expert comment on news.
- Founder or expert profiles; HARO-style platforms (verify their current status and quality); awards with real merit.
- Local PR: chambers of commerce, events, universities, local news.
- Measure coverage, links (followed or not), brand searches (GSC branded impressions) and referral traffic.

### 5. Brand mentions and reputation
- Unlinked mentions help users and reputation. Google's gen-AI guide notes that AI features reflect what is said about brands across the web, but **seeking inauthentic mentions is not helpful** [G-GENAI].
- Reviews and reputation research are part of rater evaluation [G-SQEG 3.3]. Manage real reviews, respond, and fix the underlying problems.

### 6. Backlink analysis and risk
- **Audit:** referring-domain growth; anchor text distribution (exact-match commercial anchors dominating is a red flag); topical relevance; link velocity spikes; sitewide links; sudden spammy links (negative SEO).
- **Disavow:** Google's systems ignore most spam links. Use disavow mainly when there is a **manual action for unnatural links**, or when there is a known history of paid or schemed links. Don't disavow good links from fear.
- **Manual action for unnatural links:** remove what you can, disavow the rest, document everything, and file a reconsideration request.

### 7. Competitor backlink gap
- Find the domains that link to two or more competitors but not to you. Classify them by link type and the asset that earned the link. Build the *asset*, then ask.
- Ignore spam patterns in competitor profiles. Don't copy bought links.

<!-- Reference › local-seo -->
## Local SEO

Sources: G-LOCAL, G-SPAM (doorways, keyword stuffing, fake reviews via the scam policy), G-SQEG (visit-in-person intent), G-GENAI (GBP in AI responses), Google Business Profile guidelines (**verify current text**), BK-DUM (local content).

For a 14-part local audit checklist, and the 2017 "8 local factors" list checked against current guidance, see `practitioner-frameworks.md` §4 [C-LOCAL17].

### 1. How local results work
Google states that local ranking depends mainly on **relevance, distance and prominence** (`[Official]`, from GBP help; verify the wording). Prominence includes reviews, links, mentions and overall web presence. Local results appear in the local pack, Maps, AI Overviews/AI Mode (using Business Profile data [G-GENAI]) and organic results.

### 2. Google Business Profile (GBP)
- **Eligibility:** the business has in-person contact with customers at its address, or serves customers at their locations (a service-area business, SAB). Virtual offices and coworking addresses without staffed presence break the guidelines.
- **Name:** the real-world business name. **No keyword stuffing** in the name. It violates the guidelines and invites suspensions and edits from competitors.
- **Categories:** the primary category is the most important choice. Add relevant secondary categories.
- **Also complete:** services/products, attributes, hours (including holiday hours), photos (real), description, booking links, Q&A (monitor it).
- **SAB:** hide the address and set service areas, staying reasonable.
- **Multi-location:** one profile per real location; bulk verification for 10+ locations. Keep data consistent with the location pages.
- **Reviews:**
  - Ask all customers (no gating).
  - Never buy reviews or offer incentives for positive reviews.
  - Never post reviews for your own business.
  - Respond professionally.
  - Fake reviews violate Google policy and, in many jurisdictions, consumer law. Examples: the US FTC rule on fake reviews (2024) and the UK Digital Markets, Competition and Consumers Act 2024 (fake-review provisions in force from 2025). Verify the current law in each market.
- Watch for suspensions and the reinstatement process. Document real-world proof: signage, utility bills, business registration (NTN or SECP registration in Pakistan, trade licence in the UAE).

### 3. Local landing pages
- One strong page per real location, or per genuinely served city or area *with unique value*:
  - Local team, address and map, local projects or case studies, local testimonials, area-specific pricing or regulations, directions, parking, photos.
- **Doorway risk:** near-identical city pages with only swapped names, especially for SABs with no presence there, can violate the doorway and scaled-content policies [G-SPAM]. If there's nothing unique to say about a city, don't make a page for it. Instead, list service areas on a service page.
- Use LocalBusiness schema (subtype) with consistent NAP, `geo`, `openingHoursSpecification`, `sameAs`.

### 4. Citations and NAP consistency
- Keep **Name, Address, Phone** consistent across the website, GBP, Apple Business Connect, Bing Places, major directories and industry or local directories.
- Market-specific citation sources (verify they are live and reputable):
  - **Pakistan:** Bing Places, Apple Business Connect, Yellow Pages-style directories, industry associations, Daraz (for sellers), OLX (classifieds), chambers of commerce.
  - **UAE/KSA:** Bing Places, Apple, Yelp-like regional directories, Dubizzle, government business registries.
  - **UK:** Yell, Thomson Local, Bing Places, Apple, industry bodies.
  - **US:** Yelp, BBB, Apple, Bing, industry and local directories.
- Quality over quantity. Citation building at scale on junk directories has little value and some risk.

### 5. Local content and links
- Local news, sponsorships (qualified), community events, local partners, local guides ("best areas to install solar in Karachi" only if genuinely useful), local data studies.
- Answer local questions: prices in the city, regulations, permits, seasonality (monsoon, summer load-shedding effects, etc.).

### 6. Measurement
- GBP Performance: searches, views, calls, website clicks, direction requests, bookings.
- GSC filtered by local pages; UTM-tag the GBP website link (e.g., `?utm_source=google&utm_medium=organic&utm_campaign=gbp`).
- Call tracking with a consistent primary number on GBP (if you use tracking, set it as primary and keep the main number as an additional phone).
- Rank tracking by grid/geo (Local Falcon-style tools). Results vary block by block, so present them as a map, not a single position.

### 7. Regional search behavior
- Mobile-first, map-heavy markets. WhatsApp as the conversion channel (Pakistan, India, Gulf, LATAM): add a click-to-WhatsApp CTA and track it.
- Local-language reviews and queries (Urdu/Roman Urdu, Arabic).
- Apple Maps share is higher in the US/UK on iOS. Check which map platforms the audience uses.

<!-- Reference › international-seo -->
## International SEO

Sources: C-GAINT (GA Agency white paper), G-CRAWL/G-CANON (hreflang and international docs), BCP47, SC-SHARE, search-engines-and-ai-platforms.md.

### 1. Strategy before structure
1. **Market selection:** demand (local-language research), competition, margins, logistics, legal entity, payment and fulfilment, local support capacity. Use existing GSC/GA4 country data as a demand signal.
2. **Targeting type:**
   - Language-only (e.g., Spanish for all markets).
   - Country-only (e.g., en-GB vs en-US for pricing and legal differences).
   - Language + country (e.g., ar-AE, en-AE).
3. **Dominant engine per market:** Google in most of them; Yandex in Russia; Baidu in China; Naver as a major factor in Korea. This changes everything from technical stack to content platforms.
4. **Localization budget:** native writers or translators plus local SEO review. Machine translation without review risks quality and scaled-content problems [G-SPAM].

### 2. URL structure

| Option | Example | Pros | Cons |
|---|---|---|---|
| ccTLD | example.pk, example.ae | Strongest local signal; local trust | Costly; authority split; each must be built up; some ccTLDs have registration rules |
| Subfolder (gTLD) | example.com/en-gb/ | Consolidated authority; easiest to manage | Weaker local trust signal; one server location |
| Subdomain | uk.example.com | Can host separately | Often treated more separately; more overhead |
| Parameters | ?lang=fr | — | **Not recommended** |

Common default: **subfolders on a gTLD** unless strong local-trust or legal reasons favor ccTLDs (`[Practitioner]`; GA Agency also frames ccTLD vs gTLD as the key choice). Google's Search Console international targeting report was retired (2022). Geotargeting comes from ccTLDs, hreflang, content and links.

### 3. hreflang (Google, Yandex; Bing treats it as a weak signal and prefers `content-language`) [verify per engine]
- Values:
  - Language in ISO 639-1 (`en`, `ur`, `ar`), optionally with region in ISO 3166-1 alpha-2 (`en-GB`, `ar-SA`).
  - `x-default` for the fallback/selector page.
  - **Common errors:** `en-UK` (wrong; use `en-GB`), `pk` as a language (wrong; `ur-PK` or `en-PK`), `ar-EG` vs `arz` confusion.
- **Requirements:**
  - Every page lists **itself and all alternates**.
  - Annotations are **reciprocal** (return links). Missing return tags cause annotations to be ignored.
  - URLs are absolute, canonical, 200, indexable.
  - Each page in a cluster is **self-canonical**. Never canonicalize across languages.
- **Implementation:** HTML `<link rel="alternate" hreflang>`, HTTP headers (for non-HTML), or XML sitemap `xhtml:link`. Pick one primary method and keep it consistent. Sitemaps scale best for large sites.
- hreflang is a signal for *which* version to show. It does not consolidate ranking or fix duplicate content on its own.
- Validate with `scripts/hreflang_validator.py`.

### 4. Redirects and locale detection
- Do not force-redirect by IP or Accept-Language. Googlebot crawls mostly from the US and may never see other versions. Show a banner or selector instead, and let users and bots reach every version.
- Avoid cookie-only locale switching with the same URL. Each locale needs its own crawlable URL.

### 5. Localization (beyond translation) [C-GAINT]
- Native keyword research per market (see keyword-intelligence.md §8).
- Currency, units, date formats, phone formats, local addresses, legal pages, local payment methods (COD, JazzCash/Easypaisa in Pakistan; Mada/STC Pay in KSA; iDEAL in NL), shipping and returns.
- Cultural adaptation: imagery, examples, holidays (Eid, Ramadan seasonality in Muslim-majority markets; Diwali in India; Singles' Day in China), tone, formality, colors.
- **RTL languages** (Arabic, Urdu, Hebrew, Persian): `dir="rtl"`, mirrored layouts, fonts that support the script (Nastaliq for Urdu), and testing on mobile.
- Local trust: local address or phone, local reviews, local press, local certifications.

### 6. International technical checklist
- Each locale is crawlable, linked from a language selector (real `<a>` links), and included in sitemaps.
- Hosting and CDN latency for each market; China needs special handling (ICP licence, mainland CDN).
- Content parity, or intentional differences, per locale. Avoid thin "translated template" locales.
- Separate GSC properties per subfolder/ccTLD for reporting.
- Local structured data (prices in local currency, `inLanguage`, `areaServed`).

### 7. Regional SERP and competitor analysis
- Check SERPs **from the market**. Use a VPN or a licensed SERP API with location parameters, never scraping Google [G-SPAM]. Results differ in features (EEA DMA units [G-REG]), marketplaces, and local competitors who never appear in your home market.

### 8. Governance at scale (10+ countries)
- A central team owns architecture, templates, hreflang and standards. Local teams own keyword research, content and links.
- A shared glossary and translation memory; QA checklists per release; a hreflang monitoring job; country-level KPI dashboards.

<!-- Reference › ecommerce-seo -->
## Ecommerce SEO

Sources: G-CRAWL (faceted navigation, crawl budget), G-CANON, G-SD (Product and merchant listings), G-SPAM (thin affiliation, scaled content), G-GENAI (Merchant Center in AI responses), MS-AEO (feeds, live data), G-REDIR (pausing sites, out-of-stock FAQ), G-IMG.

### 1. Architecture
- Home → category → subcategory → product, plus filter landing pages *only* for facet combinations with real search demand (e.g., "men's running shoes size 11" may justify a page; "blue + size 11 + under $50 + sort=price" does not).
- Breadcrumbs (BreadcrumbList schema), clean category URLs, and products linked from categories with crawlable pagination.
- Category pages are often the main commercial ranking pages. Give them unique, helpful copy (buying guidance, not keyword filler), good filtering UX and internal links.

### 2. Faceted navigation and indexation control [G-CRAWL]
Decide each facet type's role:
- **Indexable SEO facets:** demand exists and the inventory is sufficient. They get self-canonical, linked, static-looking URLs, unique titles, H1s and content.
- **Crawlable, not indexable:** rarely worth the crawl. Prefer one of the next two options.
- **Not crawlable:** low-value combinations, sorts, view modes and session parameters. Block them in robots.txt (they can still be indexed URL-only if linked), keep them out of links (fragments `#`, or use `<button>`/forms), and return 404 for empty combinations.

Further rules:
- Keep parameter order consistent; don't let duplicate orderings exist.
- Never `noindex` + robots-block the same URL (the noindex can't be seen).
- Monitor with logs and GSC indexing segmented by template.

### 3. Product pages
- Unique descriptions. Manufacturer copy duplicated across retailers adds no value (thin-affiliation logic [G-SPAM] applies to affiliates; for retailers it's a competitive weakness).
- Add: original photos and video, specs tables, sizing and fit info, real reviews and Q&A, shipping and returns, availability, comparisons, use cases.
- **Variants:** one canonical product URL with selectable variants, or separate URLs per variant when users search for them (e.g., color-specific). Use `ProductGroup` + `hasVariant`/`variesBy` structured data (Google supports product variant markup; verify current docs).
- **Structured data:** `Product` with `offers` (price, priceCurrency, availability, priceValidUntil where relevant), `aggregateRating`/`review` (only genuine, on-page reviews), `shippingDetails`, `hasMerchantReturnPolicy`, `gtin`/`mpn`/`brand`. Merchant listing eligibility needs the price and shipping or return details. Keep the markup matching visible data.
- **Out of stock:**
  - Temporarily: keep the page 200, mark availability `OutOfStock`, offer alternatives.
  - Permanently discontinued: 301 to the closest replacement or parent category if a truly relevant one exists, else 404/410.
  - Don't use the Removals tool for out-of-stock [G-REDIR FAQ].

### 4. Merchant Center and feeds
- Free listings in Shopping tab and Search surfaces, plus product data in AI responses [G-GENAI].
- Keep feed ↔ page ↔ structured data consistent (price, availability, GTIN).
- Microsoft Merchant Center feeds Bing and Copilot shopping [MS-AEO].
- **Agentic commerce:** live site data must support AI-led flows (accurate stock, clear checkout) [MS-AEO]. Watch UCP and Business Agent developments [G-GENAI].

### 5. Image search
Descriptive filenames and alt text, multiple angles, high resolution with `max-image-preview:large`, image sitemaps for JS-loaded galleries, and fast CDNs.

### 6. Reviews
Genuine reviews only. Display them on-page. Mark them up only where policy allows (self-serving reviews on LocalBusiness/Organization aren't eligible for review snippets; verify current rules). Product reviews written as editorial content are subject to the reviews system [G-RANK].

### 7. Common large-catalog indexation problems (and fixes)
| Symptom | Likely cause | Fix |
|---|---|---|
| Millions of "Discovered – not indexed" | Facet/parameter explosion; weak internal links; low perceived value | Restrict facets; strengthen category linking; prune thin SKUs; accurate sitemaps |
| "Crawled – not indexed" products | Duplicate/thin descriptions; near-duplicate variants | Unique content; consolidate variants |
| Wrong canonical chosen | Variant URLs, tracking params, inconsistent signals | Consistent canonical + internal links + sitemaps |
| Soft 404 on empty categories | 200 with "no products" | 404 or noindex empty pages; avoid generating them |
| Old products 404 en masse | Discontinuation | Redirect where equivalent; keep evergreen pages |
| Pagination pages indexed with thin content | Normal | Self-canonical; fine to be indexed; ensure products are reachable |

### 8. Marketplaces
Daraz, Amazon, Noon, eBay, Etsy and similar are both **SERP competitors** and channels. Consider marketplace SEO (listing titles, attributes) as part of the strategy where these platforms own the SERP.

<!-- Reference › programmatic-seo -->
## Programmatic SEO (without scaled content abuse)

Sources: G-SPAM (scaled content abuse, doorways, scraping), G-GENAI (don't make pages per fan-out query), G-HELP, G-CRAWL (crawl budget, sitemaps), G-UPD.

### 1. The line
Google targets "many pages generated for the primary purpose of manipulating search rankings and not helping users ... no matter how it's created" [G-SPAM]. A programmatic page is legitimate when **each page is the best answer to a real query because of its unique data**:
- Legitimate: real-estate listings by area with live inventory and stats; flight routes with real schedules and prices; exchange-rate pairs; job listings; product comparisons from real specs; local service directories with verified providers; template galleries; integration pages (App A + App B) with real documentation.
- Abuse: city × service pages with swapped names; AI-written variants without new information; scraped or "spun" data; empty combinations; pages for every keyword variant.

### 2. Validation before building
1. **Demand:** does each page pattern map to a query class with real demand (GSC, keyword tools, Trends)? Validate a *sample* of instances, not only the head terms.
2. **Data:** do you own or license unique, accurate, frequently updated data for each instance? What is the **minimum data threshold** for a page to exist (e.g., at least 5 listings, at least 3 data fields beyond the name)?
3. **Uniqueness test:** if you removed the entity name, would two pages be distinguishable? If not, don't publish both.
4. **Value test:** would a user who landed here from search be satisfied (Needs Met ≥ Moderately)? Would you build this page if search engines didn't exist [G-HELP]?
5. **SERP test:** what currently ranks? If aggregators with richer data win, can you beat them?

### 3. Template design
- Unique data modules (tables, charts, maps, prices, availability, reviews, FAQs from real questions); contextual copy generated from data with human-reviewed templates; editorial overlays for top pages.
- Conditional sections that render only when data exists (no "No data available" filler).
- Internal linking: hub pages by dimension (by city, by category), related-entity links, breadcrumbs; avoid orphan pages.
- Structured data that matches the data.
- Titles and H1s built from the entity *and* the value proposition, deduplicated.

### 4. Indexation control
- **Publishing gates:** `index` only if the quality threshold is met; otherwise `noindex` (and consider not generating the page at all).
- Roll out in **cohorts** (e.g., 500 pages), monitor indexing rate, impressions and engagement for 4–8 weeks, then expand. Low indexing rates are a quality signal. Fix before scaling.
- Segment sitemaps per template and cohort and monitor them in GSC.
- Prune: pages with no impressions after an agreed period and no user value → improve, merge, or remove.

### 5. QA automation
- Duplicate/near-duplicate detection (minhash/embeddings; Screaming Frog near-duplicates [C-SF]).
- Empty or thin field checks; data freshness checks; broken-entity checks; title/H1 uniqueness; schema validation; CWV for templates.
- Human review sample per cohort (e.g., 2–5% random + all top-traffic pages).

### 6. AI in programmatic pipelines
Allowed for drafting from structured data **with** fact constraints, human-reviewed templates and sampling QA [G-AICONT]. Never let a model invent facts about entities (prices, addresses, specs).

<!-- Reference › enterprise-seo -->
## Enterprise SEO

Sources: BK-AOS3/4 (in-house teams, planning, auditing), G-CRAWL (crawl budget), G-REDIR (migrations, A/B testing), technical-seo.md, research-methodology.md (experimentation).

### 1. What changes at scale
Millions of URLs, many templates, multiple CMSs, many teams shipping changes, international estates, legal and brand approvals. The work shifts from page fixes to **systems, templates, governance and prevention**.

### 2. Operating model
- **Center of excellence:** standards, tooling, training, architecture decisions, and QA gates. Embedded SEO partners sit in product and engineering squads.
- **RACI** per change type: templates, redirects, robots, navigation, content, international.
- **SEO requirements in the SDLC:**
  - SEO acceptance criteria in tickets.
  - Pre-release checks in staging.
  - Automated regression tests in CI: status codes, robots meta, canonicals, titles, hreflang and structured data on sample URLs per template.
  - Post-release monitoring.
- **Change log:** every release annotated in reporting. Most enterprise traffic drops are self-inflicted (`[Practitioner]`).

### 3. Business cases
- Translate opportunities into revenue scenarios: demand × CTR × CR × AOV/LTV. Use conservative, base and optimistic cases, and label them `[Hypothesis]`.
- Show the cost of inaction for risks (e.g., migration without redirects).
- Prioritize by impact × confidence ÷ effort, and plan around engineering release cycles.

### 4. Roadmaps
Use `Template › seo-roadmap-template`:
- 30/60/90-day and quarterly horizons.
- Each initiative has an owner, dependencies, a KPI and a decision date.
- Split the work into foundational/tech debt, growth bets and experiments.

### 5. Monitoring at scale
- Daily crawls of sample URLs per template (Screaming Frog CLI or cloud crawlers).
- Change detection: robots.txt, sitemaps, titles, canonicals, noindex.
- Log pipelines (bot crawl share by template).
- GSC API data in BigQuery (bulk export).
- Anomaly alerts on clicks and impressions by segment.
- Uptime and 5xx alerts.

### 6. Experimentation
Template-level split testing (see research-methodology.md). It's the most credible way to prove impact at scale.

### 7. Enterprise SaaS specifics (common)
- Page types: product/feature pages, solutions by industry and role, integrations, comparison/alternative pages, templates/tools (product-led), docs and help centers (often huge organic assets; ensure crawlable, versioned canonicals), community, and a blog.
- Bottom-funnel first: "[category] software", "[competitor] alternatives", "[product] vs [product]", "[use case] tool", integrations.
- Docs subdomains and app subdomains: make sure the app login pages, staging and customer-specific URLs aren't indexable.
- Attribution: SaaS cycles are long. Use assisted conversions, CRM-linked pipeline from organic, and self-reported attribution ("how did you hear about us").

### 8. Stakeholder communication
- Executive reports: business outcomes, risk, a small set of KPIs, decisions needed.
- Engineering: tickets with reproduction steps, examples, acceptance criteria and verification.
- Content and brand: briefs and standards.

<!-- Reference › ai-search-aeo-geo -->
## AI Search: AI Overviews, AI Mode, ChatGPT, Copilot, Perplexity, Gemini, Claude (AEO/GEO)

Sources: G-GENAI, G-AIF, G-GSC-AI, G-AIPREF, B-AIPERF, MS-AEO, OAI-BOTS, ANT-BOTS, R-RAG, R-GEO, semantic-entity-and-ir.md §7.

**Rule:** separate what is proven, what is official, and what is hypothesis. Never promise citations or AI visibility.

### 1. What is known (by platform)

| Platform | How it retrieves | Official optimization guidance | Measurement |
|---|---|---|---|
| Google AI Overviews / AI Mode | Core Search index + ranking; query fan-out; RAG [Official] | Same SEO fundamentals; no special files/markup; non-commodity content; don't chunk; don't create pages per fan-out query [Official] | GSC Performance (Web) + **Generative AI performance report** (since Jun 2026; impressions; worldwide Aug 2026) |
| Google controls | — | Search Console "Search generative AI" Include/Exclude/Inherit; nosnippet/data-nosnippet/max-snippet; Google-Extended for Gemini (not AI Overviews) | — |
| Bing Copilot / Bing AI summaries | Bing index (grounding) | Bing guidelines; Microsoft AEO/GEO guide (feeds, structured data, answerable sections) [vendor guidance] | **Bing WMT AI Performance** (citations, cited pages, grounding queries; no clicks at launch) |
| ChatGPT search | OpenAI index (OAI-SearchBot) + partners | Allow OAI-SearchBot; robots changes take ~24 h [Official] | Referral traffic in analytics (chatgpt.com referrer; utm_source=chatgpt.com often appended); no official publisher console known — verify |
| Perplexity | Own index (PerplexityBot) + live fetch | Allow PerplexityBot; check publisher program (verify) | Referrals |
| Claude | Claude-SearchBot index; Claude-User fetch [Official] | Allow Claude-SearchBot / Claude-User | Referrals (claude.ai) |
| Gemini app | Google systems; Google-Extended governs grounding/training use | — | Referrals (gemini.google.com) |

### 2. Proven or official practices (do these first)
1. **Be eligible:** indexable, snippet-eligible, crawlable by each platform's search bot (check robots.txt **and** CDN/WAF rules); server-rendered content for non-Google bots.
2. **Rank in the underlying index.** Google AI features ground on core ranking; Copilot on Bing. Classic SEO is the foundation [Official].
3. **Non-commodity, people-first content:** first-hand experience, original data, unique perspective, clear structure [Official, G-GENAI].
4. **Accurate entity and business data:** Organization info, Google Business Profile, Merchant Center and Microsoft Merchant Center feeds, consistent NAP, structured data matching visible content [Official].
5. **Multimodal:** quality images and video where helpful [Official].
6. **Measure:** GSC Gen-AI report, Bing AI Performance, analytics referrals from AI platforms, conversions.

### 3. Reasonable hypotheses (test, don't promise)
- Clear, self-contained answer statements near relevant headings help passage retrieval and quotation `[Hypothesis]`, supported by IR mechanics and R-GEO research-engine results.
- Including verifiable statistics, citations to primary sources, and expert quotes may raise citation likelihood `[Hypothesis; R-GEO, research engine only]`.
- Brand corroboration across reputable third-party sources (reviews, press, forums) influences how assistants describe brands `[Hypothesis]`; Google notes AI features reflect what's said across the web but inauthentic mentions don't help [Official].
- Freshness for time-sensitive topics (accurate dates, updated facts) `[Hypothesis]` consistent with freshness systems [Official].
- Comparison tables and specs aid product-oriented answers `[Hypothesis]`; feeds are the more reliable route [MS-AEO].

### 4. Myths and low-value tactics (for Google, per Google)
llms.txt (ignored by Google Search; optional for others), "AI chunking", rewriting for AI, special schema for AI, manufacturing mentions, mass pages for fan-out queries (scaled content abuse risk). Third-party "AI visibility scores" don't access Google internals [G-3P].

### 5. AI search visibility measurement method
1. **Platform data:** GSC Generative AI report (impressions by page/country/device); Bing AI Performance (citations, grounding queries).
2. **Analytics:** GA4 channel group or exploration with referrer regex, e.g. `chatgpt\.com|chat\.openai\.com|perplexity\.ai|copilot\.microsoft\.com|gemini\.google\.com|claude\.ai|you\.com` (maintain the list). Track engaged sessions and conversions, not just sessions.
3. **Prompt panel (manual or licensed tool):** fixed set of 30–200 prompts per topic/market, run monthly on each assistant, logged with date, model/mode, location, whether brand mentioned, cited URL, sentiment, competitors cited. Results are non-deterministic — run multiple samples and report ranges. Don't automate Google SERP scraping [G-SPAM machine-generated traffic]; use APIs/tools that are licensed.
4. **Log analysis:** OAI-SearchBot, Claude-SearchBot, PerplexityBot, Bingbot, Googlebot hits by section (verify IPs).
5. **Business impact:** AI referral conversions; branded search trend (GSC) as a proxy for awareness; CTR changes on queries with AI Overviews (click decoupling: impressions up, clicks down is a commonly observed pattern `[Industry-evidence]`).

### 6. Strategy by business type
- **Publishers:** unique reporting/analysis; preferred sources promotion [G-PREF]; decide AI control policy deliberately (opting out removes AI-feature traffic and may affect AI-embedded Top Stories); diversify (newsletters, Discover, direct).
- **Ecommerce:** feeds (Google + Microsoft), complete product data, reviews, live stock accuracy, agent-friendly checkout [MS-AEO, G-GENAI].
- **Local:** GBP completeness, reviews, consistent citations.
- **B2B/SaaS:** comparison/alternatives content, docs, original research, third-party review platforms (G2/Capterra) and community presence.
- **YMYL:** expert authorship, citations, reputation — AI systems and Google's reliable-information systems weigh trust.

### 7. Content controls decision (AI training vs AI search)
Training controls (GPTBot, ClaudeBot, Google-Extended, CCBot, Applebot-Extended; future shared `__usage_ai-training`) ≠ AI search visibility controls (OAI-SearchBot, Claude-SearchBot, PerplexityBot, Google's Search generative AI setting). Decide each with the business owner; document in robots.txt comments and a policy page.

<!-- Reference › search-engines-and-ai-platforms -->
## Search Engines and AI Platforms Beyond Google

Market shares change. Check StatCounter (by country and date) per project [SC-SHARE].

### Worldwide share (StatCounter, 2026 data, all devices)
- Google ~89–91%. Bing ~4.5–5% (about 10% on desktop). Yahoo! ~1.2–1.5%. Yandex ~1%. DuckDuckGo ~0.7%. Baidu ~0.5%.
- **Russia:** Yandex ~70%+. **China:** Baidu leads (~45–60% depending on month), Bing is second, Google is negligible. **South Korea:** Naver is a major player (verify the current split). **Japan:** Yahoo! JAPAN is significant (it runs on Google's results, but it has its own SERP features). **Czechia:** Seznam (verify).
- **Pakistan, India, Gulf states, UK, US, Canada, Australia, Malaysia, Singapore:** Google dominates. Bing matters more on desktop and in enterprise/Windows audiences, and it powers Copilot and other AI products. Verify per country before you allocate effort.

### Bing / Microsoft [B-WMG, B-AIPERF, MS-AEO]
- **Bing Webmaster Guidelines** are similar in spirit to Google's: quality content, crawlability, no cloaking, link schemes or scaled spam. Verify the current text.
- **Bing Webmaster Tools:**
  - Import sites from GSC.
  - URL Inspection, Site Scan, backlinks and keyword research data.
  - **AI Performance report** (public preview, Feb 2026): citations, cited pages and grounding queries across Copilot, Bing AI summaries and some partner integrations. It had **no click data** at launch.
- **IndexNow:** a push protocol for instant URL change notification. Bing, Yandex, Seznam, Naver and others support it. **Google does not use IndexNow.** It is cheap to implement, and many CMSs and CDNs support it.
- **Bing differences** (`[Practitioner]`; verify on your own data): Bing has historically leaned more on exact on-page signals and is less tolerant of heavy client-side rendering. Social and brand signals are discussed more openly by Bing.
- **Microsoft's AEO/GEO guide (retail):**
  - Manage three data surfaces: crawled content; product feeds/APIs (Merchant Center for Microsoft); live site data and the ability to complete AI-led purchase flows.
  - It also recommends content structured into answerable sections. Google says chunking is unnecessary for Google; clear sectioning serves both.

### Yandex
- Yandex Webmaster. Regional targeting and Russian morphology matter.
- Supports IndexNow and the Clean-param directive in robots.txt.
- JavaScript rendering ability is disputed. The GA Agency white paper says it cannot render JS (unverified), so prefer SSR for Yandex markets and test with Yandex tools.

### Baidu
- Simplified Chinese content, mainland hosting (or fast access from China), ICP licence for .cn and mainland hosting.
- Baidu Webmaster (Ziyuan) for verification and link submission.
- Weak JS rendering is commonly reported (`[Practitioner]`), so use server-rendered HTML.
- Use `<meta http-equiv="content-language">` rather than relying on hreflang (`[Practitioner]` / white paper; verify).

### Naver (Korea) and others
- Naver Search Advisor for webmaster functions. Naver blogs, Cafés and Knowledge iN dominate many SERPs, so plan a Naver-ecosystem presence as well as your own site.
- Verify current hreflang support. The white paper says Naver uses the meta language tag.

### DuckDuckGo, Ecosia, Brave, Yahoo!
- DuckDuckGo and Ecosia draw heavily on Bing's index (and other sources). Bing visibility therefore carries over.
- Brave Search runs its own index, which feeds some AI tools. Check whether the Brave crawler can access your site.

### AI assistants and answer engines

| Platform | Crawler / fetcher (robots.txt token) | What it controls | Notes |
|---|---|---|---|
| Google AI Overviews / AI Mode | Googlebot (Search) + Search Console "Search generative AI" control | Inclusion in AI features | Google-Extended does **not** control AI Overviews [G-AIF] |
| Gemini apps / Vertex grounding | Google-Extended | Training + grounding outside Search | Shared AIPREF token planned for 2027 |
| ChatGPT search | **OAI-SearchBot** | Appearing in ChatGPT search answers | Blocked sites may still appear as navigational links [OAI-BOTS] |
| OpenAI training | GPTBot | Model training | Independent of OAI-SearchBot |
| ChatGPT user fetches | ChatGPT-User | User-initiated visits | robots.txt may not apply |
| Claude search | **Claude-SearchBot** | Indexing for Claude's search | [ANT-BOTS] |
| Claude user fetches | Claude-User | User-directed retrieval | |
| Anthropic training | ClaudeBot | Training | Honors Crawl-delay |
| Microsoft Copilot | Bingbot (Bing index) | Grounding from Bing | Bing AI Performance report |
| Perplexity | PerplexityBot (index); Perplexity-User (user fetch) | Search index / user fetch | Verify current docs and behavior; disputes over compliance have been reported |
| Apple | Applebot (search: Siri/Spotlight); Applebot-Extended (training opt-out) | | Verify current docs |
| Common Crawl | CCBot | Open dataset used by many LLMs | |

#### Robots.txt policy patterns (always confirm with the client)
- **Visible in AI search, not used for training:** allow Googlebot, Bingbot, OAI-SearchBot, Claude-SearchBot and PerplexityBot. Disallow GPTBot, ClaudeBot, Google-Extended (note: this also removes Gemini grounding), CCBot and Applebot-Extended.
- **Maximum visibility:** allow all reputable bots.
- Check CDN and WAF bot rules (Cloudflare and similar often block AI crawlers by default). robots.txt alone is not the whole picture.
- Verify bots by published IP ranges or reverse DNS before trusting the user agent in logs.

<!-- Reference › analytics-measurement-cro -->
## SEO Analytics, Business Intelligence and CRO

Sources: G-UPD (diagnosis method), G-GSC-AI, BK-AOS4 ch. 8 (analytics & measurement), C-HUB11 (as contrast), research-methodology.md.

### 1. KPI hierarchy
1. **Business:** organic revenue, leads/pipeline, sign-ups, LTV from organic (CRM-linked).
2. **Conversion:** organic conversion rate by landing page/template; micro-conversions (WhatsApp clicks, calls, form starts).
3. **Visibility:** non-brand clicks & impressions (GSC), share of voice on target clusters, AI feature impressions (Gen-AI report), Bing AI citations.
4. **Diagnostics:** average position (impression-weighted; segment by query), CTR by position bucket, indexation coverage, crawl stats, CWV pass rate.
Rankings are diagnostics, not goals.

### 2. Google Search Console essentials
- Performance: clicks, impressions, CTR, position; dimensions query/page/country/device/search appearance/date; search types (Web, Image, Video, News, Discover, Google News). Data up to 16 months — **export monthly to keep history** (or use BigQuery bulk export).
- Known limits: anonymized queries omitted; row limits in UI (1,000) — use API/Looker Studio/BigQuery; page vs property aggregation differ; data lag ~2 days.
- Segment always: brand vs non-brand (regex), page template (URL regex), country, device.
- Reports: Page indexing, Sitemaps, URL Inspection, Core Web Vitals, HTTPS, Manual actions, Security issues, Links, Crawl stats (Settings), Removals, Gen-AI performance (new).

### 3. GA4
- Organic Search channel; landing page report (enable landing page + query string dimension); key events (conversions) defined; consent mode configured (EEA/UK); cross-domain tracking where needed; referral exclusion for payment gateways.
- Custom channel group for **AI assistants** (regex in ai-search-aeo-geo.md §5).
- Join GSC + GA4 in Looker Studio or BigQuery by landing page (not by query — GA4 doesn't have queries).

### 4. Diagnosing traffic changes (decision tree)
1. **Is it real?** Tracking change, consent banner, GA4 config, GSC data anomaly (check Search Status Dashboard incidents), seasonality (YoY + Trends), demand shift.
2. **Where?** Segment by search type, country, device, template, brand/non-brand, query class.
3. **What changed — position, CTR or demand?**
   - Position down → ranking issue (update, competitor, technical, content).
   - Position stable, CTR down → SERP change (AI Overview, new features, competitors' snippets, title rewrites).
   - Impressions down, position stable → demand down or lost long-tail coverage.
4. **When?** Align with Google updates (dashboard dates), site releases (change log), migrations, outages.
5. **Technical check** of affected templates (indexing, canonicals, robots, rendering, status codes).
6. **Quality assessment** for update-correlated drops (G-UPD method).
Use `scripts/gsc_compare.py` for period comparisons and winners/losers.

### 5. Forecasting (always label as scenarios)
- Baseline: seasonal naive / YoY trend / Prophet-like models on GSC clicks; include confidence ranges.
- Opportunity: keyword-cluster demand × your CTR curve at target positions × CR × value; apply haircut for AI features & SERP features.
- Never present a forecast as a promise.

### 6. Reporting
Monthly (see `Workflow › monthly-reporting`): what happened, why, what we did, what's next, decisions needed. Annotate updates and releases.

### 7. Conversion Rate Optimization for SEO pages
- Match page to intent stage (don't push "buy now" on informational pages; offer next step).
- Above the fold: clear value proposition, primary CTA, trust (reviews, logos, guarantees, certifications).
- Friction: form length, mobile usability, page speed (CWV correlates with conversion in many case studies `[Industry-evidence]`).
- Local/emerging markets: click-to-call, WhatsApp, COD messaging, local phone numbers, Urdu/Arabic support where relevant.
- Ecommerce: shipping/returns clarity, stock, delivery times, payment options, reviews.
- Test with A/B tools (respect Google testing guidance), heatmaps/session recordings (privacy-compliant), and qualitative user feedback.
- Measure SEO landing page CR, not just site CR.

<!-- Reference › automation-and-agents -->
## SEO Automation and AI Agents

Sources: G-SPAM (machine-generated traffic), C-SF (CLI, APIs, custom JS), G-CRAWL, official API docs (verify versions).

### 1. Principles
- **Use official APIs and licensed tools.** Scraping Google results without permission violates Google's spam policies/ToS [G-SPAM]. Use SERP APIs from providers who license/handle access, or tools' own APIs.
- **Human approval gates** for anything that changes a live site: robots.txt, meta robots, canonicals, redirects, deletions, bulk content publishing, structured data across templates, hreflang. Agents may draft, diff, and open PRs/tickets; humans approve and deploy.
- **Read-only by default.** Credentials scoped minimally; service accounts with read access to GSC/GA4.
- **Log everything** (what was changed, by whom, when, why) and make every change reversible.
- **Privacy:** don't send PII to third-party AI services without basis; GA4/CRM exports anonymized.

### 2. Key APIs (verify current versions/quotas)
- **Google Search Console API:** Search Analytics query (dimensions: query, page, country, device, searchAppearance, date; rowLimit up to 25,000 per request; paginate with startRow), URL Inspection API (quota-limited per property per day), Sitemaps API. **Bulk data export to BigQuery** for large sites.
- **GA4 Data API** (runReport), Admin API.
- **PageSpeed Insights API / CrUX API / CrUX BigQuery** for CWV field data.
- **Bing Webmaster API**, **IndexNow** (POST URL lists with key file).
- **Indexing API:** officially only for JobPosting and BroadcastEvent (livestream) pages — don't use it for general pages.
- **Merchant API** (successor to Content API for Shopping — verify).
- Third-party: Ahrefs, Semrush, Moz, Majestic, DataForSEO-like SERP providers (check licensing).

### 3. Tools
- **Screaming Frog:** CLI (`--crawl`, `--headless`, `--save-crawl`, `--export-tabs`, `--config`), scheduling, custom extraction, custom JS (incl. embeddings via OpenAI/Gemini for semantic analysis), API integrations [C-SF].
- **Python:** pandas, requests, advertools (sitemaps, robots, crawling, log parsing), google-api-python-client, BigQuery client.
- **No-code orchestration:** n8n, Make, Zapier — good for scheduled exports, alerts, Slack/email reports, ticket creation. Keep secrets in credential stores.
- **Claude Code:** run scripts in this skill's `scripts/`, analyze exports, generate tickets/briefs, write tested code; never deploy without approval.

### 4. Useful automations (ranked by value/effort)
1. Weekly GSC export → segment (brand/non-brand, template) → anomaly detection → alert.
2. Monthly report data pull (GSC + GA4 + Gen-AI report export + Bing AI Performance export) into a sheet/dashboard.
3. Scheduled crawl of key templates → diff titles/canonicals/robots/status vs last crawl → alert on regressions.
4. robots.txt & sitemap change monitor (hash + diff) — `scripts/robots_sitemap_check.py`.
5. hreflang validation per release — `scripts/hreflang_validator.py`.
6. Content decay detection — `scripts/gsc_compare.py`.
7. Keyword clustering — `scripts/keyword_clusterer.py`.
8. Issue prioritization — `scripts/prioritize_issues.py`.
9. Log-file bot analysis (pandas over access logs; verify bot IPs).
10. Internal link suggestions via embeddings (human-reviewed).

### 5. Agent design pattern (monitoring agent)
Trigger (schedule) → collect (APIs, read-only) → analyze (scripts, thresholds) → explain (LLM summarizes with evidence and links to data) → propose (ticket/PR with diff) → **human approve** → deploy (CI/CD) → verify (re-crawl, URL Inspection) → log.
Guardrails: thresholds to avoid alert fatigue; never auto-noindex/redirect; rate limits; cost caps.

<!-- Reference › practitioner-frameworks -->
## Practitioner Frameworks: Deep Dive (books added in v1.1)

These are frameworks from four practitioner sources. Each one comes with three things: **what it says** (paraphrased, no reproduced text), **how to apply it in 2026**, and **what is outdated or conflicts with current official guidance**. These frameworks are tools for structuring work; none of them is a Google rule. All are `[Practitioner]` unless marked otherwise.

Sources: BK-SEOWB (McDonald 2021), BK-BLUEPRINT (Stewart & Krevitt 2020), BK-LI5 (Capala 2014), C-LOCAL17 (Improve My Search Ranking 2017).

---

### 1. Jason McDonald: *SEO Workbook*, the "Seven Steps to SEO Success" (2021 ed.) [BK-SEOWB]

#### 1.1 The Seven Steps

| Step | Sub-steps | Modern application |
|---|---|---|
| 1. Goals | 1.1 Attitude (commit to learning and implementing). 1.2 Goals (what you sell, who buys, website goals such as sales or leads) | = SKILL.md §3 discovery. Write down the business value proposition and the conversion goal before doing any keyword work |
| 2. Keywords | 2.1 Find high-volume, high-value keywords. 2.2 Build the keyword worksheet and track ranks on Google and Bing | = keyword-intelligence. The worksheet becomes the keyword map (`Template › keyword-mapping-template`) |
| 3. On-Page SEO ("make the site speak Google") | 3.1 Page tags (TITLE, META DESCRIPTION, IMG ALT, headers). 3.2 Website structure (landing pages, homepage, layout) | = content-and-on-page §1 and technical-seo §7 |
| 4. Content Marketing | 4.1 Content strategy (who does what, when, how often; content inventory). 4.2 Blogging. 4.3 Press releases | = content-and-on-page §5–8. **Press-release links for SEO now violate link-spam policy** (see 1.5) |
| 5. Off-Page SEO | 5.1 Link-building audit and strategy. 5.2 Social media mentions and profiles. 5.3 Local SEO and review marketing | = authority-and-links, local-seo |
| 6. Metrics | 6.1 Rank, inbound keywords, landing behavior and paths | = analytics-measurement-cro (business KPIs first; ranks are diagnostics) |
| 7. Learn | 7.1 Keep learning; tool lists | = UPDATE_PROTOCOL.md |

#### 1.2 The job-search analogy (a teaching model for clients and beginners)
| Job search | SEO equivalent |
|---|---|
| The job you want, matched to market demand | Keywords: the overlap between what you offer and what customers search for |
| A resume with the right keywords in the right places | On-page SEO: relevant terms in titles, headings and content |
| References that vouch for you | Off-page: links, reviews, mentions |
| The interview: a free taste that sells you | The landing experience: a clear next step or free offer that converts |

The book's equation: keyword research → on-page → off-page → landing → inquiry or sale.

**Use:** explaining SEO to non-technical clients. It shows that ranking without conversion is a failed interview.

#### 1.3 Keyword patterns and the keyword worksheet
- **Core keywords**, also called seed, starter or anchor keywords: the minimum words for a relevant query ("knee doctor").
- **Synonyms:** different words for the same thing ("lawyer"/"attorney", "doctor"/"surgeon").
- **Helper words:** modifiers added to the core ("quote", "online", "free", "near me", "price").
- **Plain language beats jargon:** people search with everyday words ("knee doctor" usually gets more searches than "orthopedic surgeon"). Check this per market and language.
- **Volume vs value:**
  - **Educational / early-stage** queries: high volume, low conversion ("knee pain").
  - **Transactional / late-stage** queries: lower volume, high value ("best knee doctor in St. Louis").
  - Aim for the sweet spot between the two, with transactional terms first for lead generation.
- **Brainstorm method:**
  1. Write a messy, complete universe of terms: your own brainstorm, autocomplete and related searches, keyword tools.
  2. Reverse-engineer the competitors already on page one: read their titles and headings in the page source.
  3. Group the terms into **main keyword groups**.
  4. Record volume and CPC as indicators of value.
- **Worksheet columns** (adapted): keyword group · core term · synonyms · helpers · volume (tool) · CPC (value proxy) · educational/transactional · current rank (Google, Bing) · target page.

**Modernization:**
- The book says "Google is a machine, not a mind reader" and urges you to capture every synonym. Google now uses neural matching, BERT and RankBrain to connect concepts [G-RANK]. Synonyms still matter as **intent and SERP differences** (check whether "knee doctor" and "knee surgeon" return different results). They do not justify a separate page per synonym, which creates doorway risk.
- The book reads `meta keywords` on competitor pages as a clue to their thinking. Fine as a research trick, but Google ignores that tag [G-SSG].

#### 1.4 Landing-page goals
Each landing page needs one clear next step, such as registration, a free offer (consultation, quote, sample, download) or a purchase. Measure it. This idea carries straight into CRO (analytics-measurement-cro §7).

#### 1.5 Outdated or conflicting points in the book
- **Press-release syndication for links:** the book says it helps from client experiments. Google's link-spam policy names keyword-optimized links in press releases. Use press releases for PR and discovery; links in them should be nofollow/sponsored [G-SPAM].
- **"Social authority" as a ranking signal:** Google has not confirmed social signals as a direct ranking factor. Treat social as distribution and brand only `[Hypothesis]`.
- **Google+:** shut down in 2019.
- **"Keyword-heavy link sculpting"** in site structure: use descriptive internal anchors for users. Don't stuff anchors or try to sculpt PageRank with nofollow.

---

### 2. Ryan Stewart & David Krevitt: *The SEO Blueprint* (WEBRIS, 2020) [BK-BLUEPRINT]

#### 2.1 Three core concepts
1. **Technical:** a well-organized, fast site that follows the search engine's guidelines.
2. **Core content:** only publish pages your audience wants and needs. Quality first.
3. **Links:** get other sites to talk about you. Start manually by being genuinely useful in communities.

Matches the skill's technical, content and authority pillars.

#### 2.2 The five-phase campaign process (agency model)
| Phase | Purpose | Key outputs | Skill equivalent |
|---|---|---|---|
| 1. Discovery | Understand the site, its history, the industry and client expectations; add a client "service layer" | 7 categories of questions; data analysis; competitor review; project plan | SKILL.md §3, competitor-analysis |
| 2. Improving | Fastest wins come from small changes to **existing** pages | Website Quality Audit (WQA); keyword research for existing pages; on-page fixes; schema; **target pages list** | complete-seo-audit + WQA (`Template › website-quality-audit-template`) |
| 3. Building | Fill keyword gaps against competitors | Content audit; gap analysis; intent mapping; pillar/cluster plan; content calendar | keyword-research, content-brief |
| 4. Promotion | Earn links and mentions from relevant sites | Link opportunities sheet; outreach | authority-and-links |
| 5. Evaluation | Measure and report; SEO is ongoing | Measurement plan; KPIs; report | monthly-reporting, `Template › measurement-plan-template` |

#### 2.3 Seven categories of discovery questions
1. Access to platforms (GSC, GA, CMS, ads, tools).
2. Business: offers, margins, customers, goals, seasonality, KPIs such as calls, leads or sales.
3. Content: existing assets, who creates content, approvals.
4. Link building: past link work (risk check), PR assets, permission to do outreach under the brand.
5. SEO history: past agencies, migrations, penalties, known issues.
6. Email marketing: lists and newsletters used for content promotion.
7. Social media: channels and audience for distribution.

The book also stresses three early data questions: How is overall marketing trending? What are the top pages? Are there organic traffic trends?

#### 2.4 Website Quality Audit (WQA): page-level action tags
Every URL gets one primary action, based on crawl, analytics, GSC and link data:

| Tag | When (adapted) | Caution in 2026 |
|---|---|---|
| Leave as is | Performing, healthy | — |
| Update on-page | Important page, ranking but underperforming (titles, content, internal links, schema) | Feeds keyword research and target pages |
| Target with links | Strong page that needs authority to move up | Earn links. Don't buy them |
| 301 redirect | Duplicate or obsolete page with a clear equivalent | Single hop; update internal links |
| Canonicalize | Near-duplicates that must stay live (variants, parameters) | Canonical is a hint; keep signals consistent |
| Block crawl | **Whole sections** with no search value (by URL pattern) | Blocked URLs can still be indexed URL-only. Never block what needs noindex |
| Noindex | Individual low-value pages that users still need | Leave them crawlable so the noindex is seen |
| Delete (404/410) | No purpose, no links, no traffic, no relevant keywords | Redirect if links or traffic exist |
| Update content | Underperforming blog or guide; goes to the content audit | Information gain, not just a date change |

- **Split of work:** WQA for bottom-funnel pages (products, landing pages); content audit for top-funnel pages (blogs, guides).
- **"Action Tracker":** a developer ticket log with URL, date, comments and status.
- `scripts/wqa_tagger.py` produces *suggested* tags from a crawl+GSC CSV. A human must review them.

#### 2.5 Target pages model
Focus effort on high-opportunity existing pages, usually those ranking **positions ~6–20** for their main keyword ("striking distance").

Columns: priority · section · type · URL · main keyword · volume · current rank · journey stage · referring domains to our page · site authority metric · average referring domains and authority of the top 3 results. The comparison estimates the link effort needed.

**Modernization:**
- Use GSC impression-weighted position by page–query pair. Third-party DA/DR figures are vendor estimates, not Google metrics [G-3P].
- Links are one input. Intent fit and content quality often close the gap first.

#### 2.6 Content audit and pillar/cluster
- **Content audit:** find overlap and cannibalization. Merge into a stronger page with a 301; rewrite weak posts.
- **Pruning:** the book cites case studies where pruning low-value pages lifted traffic `[Industry-evidence]`. Google's position is that improving comes first and deleting is the last resort; removing search-first sections can help [G-UPD].
- **Pillars (hubs) and clusters:** the supermarket analogy. Pillars are aisles, clusters are brands.
  - Each pillar must map to a revenue-relevant product or service.
  - An idea that fits no pillar is probably the wrong idea.
  - Every content idea gets a working title, pillar/cluster, content type and page type, prioritized by volume and difficulty, plus business value (our addition).
- **Semantic consolidation** (case study in the book): when Google returns the same results for two queries, one page should target both. This matches SERP-overlap clustering (keyword-intelligence §4).

#### 2.7 Measurement plan (5 steps, analytics-maturity model)
1. **Business objective:** why the website exists (sell products, generate leads, ad revenue, support users).
2. **Goals/strategies:** complete "To achieve X we must …" with verb-led goals that are actionable, measurable and understandable.
3. **KPIs** per goal.
4. **Targets** per KPI.
5. **Segments:** organic vs other channels, device, location, page type, new vs returning.

See `Template › measurement-plan-template`.

#### 2.8 Outdated or conflicting points
- **Guest posting as the main link engine:** the authors say they built the agency on guest posts, and they warn about product-page guest links looking unnatural. Current policy treats large-scale guest posting with optimized anchors as link spam [G-SPAM]. Use guest contributions for expertise and audience only, at modest scale, with natural or qualified links.
- **DA as a decision metric:** a vendor proxy only.
- Some tool references are dated (Google Sheets limits, specific tools).

---

### 3. Matthew Capala: *SEO Like I'm 5* (2014) [BK-LI5]

#### 3.1 The 5 Cs of SEO success (team model)
| C | Meaning | Football analogy in the book | Modern equivalent |
|---|---|---|---|
| Content | Content made for the right audience and context | Offense | content-and-on-page |
| Code | Technical and meta optimization, search-friendly development | Defense | technical-seo |
| Credibility | Being worth talking about; earning trusted links | Special teams | authority-and-links, E-E-A-T |
| Connections | Social and influencer relationships; native publishing on other platforms | Coaching staff | Digital PR, communities, distribution |
| Cash | Monetization strategy from the start; collect leads | General manager | Business goals, CRO |

Lesson: holistic SEO. Neglecting any C caps growth.

#### 3.2 Keyword funnel and mapping
Intent buckets (the book describes five buckets but defines four):

| Bucket | Example | Typical page type (book) | 2026 adjustment |
|---|---|---|---|
| Awareness | "laptop" | Homepage, top-nav category pages | Often dominated by big brands, marketplaces and knowledge panels. Low conversion |
| Research | "best laptop for work" | Guides, blog posts, ebooks | Comparison and best-of content with real testing (reviews system [G-RANK]) |
| Consideration | "laptop deals", reviews, comparisons | Reviews, comparison pages, sales landing pages | Honest comparisons (TAYA "Big 5") |
| Decision | "Dell XPS 15 16GB" | Product pages with detail, photos, UGC, video | Product structured data; feeds; reviews |

- **Site pyramid:** home → categories → products. Awareness terms map to the home and category level; research terms to categories and guides; consideration and decision terms to product and service pages.
- **One service = one page.** Don't lump five services on one page. Use a hub page linking to dedicated service pages.

**Modernization:**
- "One keyword per page" becomes **one intent cluster per page**.
- Internal linking from strong pages to striking-distance pages (e.g., position 8) is still a valid tactic.
- The book's claim that Google "reads left to right, top to bottom" and values nav links over footer links is a reasonable heuristic `[Practitioner]`. Google has not confirmed link-position weighting in detail.
- "Link juice" is shorthand for PageRank-like equity (semantic-entity-and-ir §2).

#### 3.3 Stop / Start / Continue (contributed advice in the book)
- **Stop:** gaming the algorithm; spraying links; get-rich-quick thinking.
- **Continue:** earning reviews by delighting customers; building something genuinely good.
- **Start:** entity relationships (an early description of entity SEO); following engine guidance (nofollow, schema); real business metrics rather than rankings; questioning and testing advice rather than accepting fixed rules such as "titles must be 56 characters".

All of this still holds and matches research-methodology.md.

#### 3.4 Outdated (2014)
- Google+ Authorship (discontinued 2014).
- SlideShare and Medium as SEO levers (distribution only).
- WordPress plugin recommendations (e.g., SumoMe).
- "SEO in 2015" predictions.
- "Hummingbird" as a separate optimization target (retired into core systems [G-RANK]).

---

### 4. *The Ultimate Guide to Local SEO*, 2017 edition (Improve My Search Ranking, Josh Hamit) [C-LOCAL17]

#### 4.1 Structure (useful as an audit checklist)
1. Google My Business, now **Google Business Profile**, setup and optimization.
2. Bing Places setup.
3. Local keyword research.
4. Local on-page SEO.
5. Schema.
6. Ranking factors.
7. Citations.
8. Map pack optimization.
9. Credibility and reviews.
10. Local backlinks.
11. GA/GSC setup.
12. Local SEO audit.
13. Competitor audit.
14. Progress tracking.

#### 4.2 "Definitive" local factors (2017 list) vs current understanding
| 2017 factor | Current status |
|---|---|
| 1. Proper category associations | **Still critical.** Primary category drives relevance `[Practitioner, widely observed]` |
| 2. Consistent citations (NAP) | Valid for trust and data accuracy. Weight is debated today; prioritize the major platforms |
| 3. Citations from authoritative sites | Quality over quantity; industry and local authority |
| 4. Domain authority | Vendor metric. Read it as "the website's overall link prominence" |
| 5. Proximity of address / 6. Searcher-to-business distance | **Distance is an official factor** (relevance, distance, prominence). You cannot optimize your location; don't fake addresses |
| 7. Reviews | Prominence factor. Quantity, quality, recency and responses. Never fake or incentivize reviews |
| 8. Town name in titles, URLs, headings, image filenames, meta descriptions | Use the town naturally where relevant. **Repeating city names everywhere is keyword stuffing** [G-SPAM] |

The guide's summary of the main levers still holds: keyword research, on-page, GBP, citations, backlinks, reviews and schema. Add (2026): GBP data in AI Overviews and AI Mode [G-GENAI], Apple Business Connect, and conversion tracking for calls and WhatsApp.

#### 4.3 Outdated
- "Google My Business" naming and features (renamed 2021; some features retired).
- Keyword-in-business-name tactics. These violate GBP guidelines.
- City-page templates without unique value: doorway risk.

---

### 5. How to choose between these frameworks

| Situation | Best-fit framework |
|---|---|
| Teaching a beginner or small-business owner | McDonald's Seven Steps plus the job-search analogy; Capala's 5 Cs |
| Running an agency campaign end to end | Stewart & Krevitt five phases, WQA, target pages and the measurement plan, inside this skill's workflows |
| Keyword research for lead generation | McDonald's patterns (core/synonym/helper, volume vs value), then Capala's funnel mapping, then SERP-overlap validation |
| Large existing site needing quick wins | WQA plus target pages (positions 6–20), then internal links |
| Local business | Local guide checklist, modernized (local-seo.md) |

**Rule:** apply each framework through the policy filter (google-official-guidance §2) and the evidence rules (research-methodology.md).

<!-- Reference › expert-perspectives -->
## Expert Perspectives (practitioner knowledge, carefully attributed)

**Rules for this file:**
- Everything here is `[Practitioner]` unless marked otherwise.
- The positions below are those each person is *widely and publicly associated with*. They are summarized at a high level from their public books, columns, talks and companies.
- Before quoting anyone or attributing a specific claim to a client, **check a primary source** (their own article, book or post) and give the date.
- Do not invent methods, numbers or quotes.
- Experts disagree. Present the disagreement instead of forcing a consensus.

### Authors of supplied books
- **Eric Enge, Stephan Spencer, Jessie Stricchiola** (*The Art of SEO*, 3rd ed 2015 and 4th ed 2023). Comprehensive, process-driven SEO: objectives first, keyword research as a structured process, architecture and site-building for crawlability, measurement, migration planning, and building teams. The 4th edition adds generative AI and data privacy. [BK-AOS3/4]
- **Eric Ward & Garrett French** (*Ultimate Guide to Link Building*, 2013). Links come from relevance, relationships and genuinely useful assets. Systematic prospecting and qualification. Use the "would this link exist without search engines?" trust lens. Some tactics must be adapted to current policy. [BK-ULB]
- **Bruce Clay** (*SEO All-in-One For Dummies*, 3rd ed 2015). Siloing and theme-based architecture, competitive positioning, and borrowing PPC data for SEO keyword decisions. [BK-DUM]
- **Marcus Sheridan** (*They Ask, You Answer*). Answer buyers' real questions honestly, including price and comparisons ("Big 5"), and treat content as a sales asset. [BK-TAYA via summary]
- **Jason McDonald** (*SEO Workbook*, 2021 ed.): Seven Steps to SEO Success; the job-search analogy; keyword patterns and the keyword worksheet; volume vs value. [BK-SEOWB]
- **Ryan Stewart & David Krevitt** (WEBRIS; *The SEO Blueprint*, 2020): agency five-phase process; Website Quality Audit; target pages; measurement plan. Heavy reliance on guest posting must be filtered through current policy. [BK-BLUEPRINT]
- **Matthew Capala** (*SEO Like I'm 5*, 2014): the 5 Cs; keyword funnel mapping; holistic, marketing-first SEO. [BK-LI5]
- **Eli Schwartz** (*Product-Led SEO*; the book itself was not available). SEO as a product and growth function. Build for the total addressable market and user needs, not for keyword volume. Measure business outcomes. Public premise only.

### Widely known public positions (verify before citing)
- **Rand Fishkin** (SparkToro, ex-Moz): audience research beyond search; zero-click search and the declining share of clicks reaching the open web; skepticism toward over-reliance on Google traffic; brand and "audience-first" marketing.
- **Aleyda Solis** (Orainti; Crawling Mondays; SEOFOMO): international and technical SEO; practical checklists; in 2025–26, AI-search optimization frameworks. She generally frames AI-search work as SEO fundamentals plus new measurement.
- **Cindy Krum** (MobileMoxie): mobile-first indexing; an "entity-first" view of how Google organizes information.
- **Dixon Jones** (InLinks; ex-Majestic; *Entity SEO* book, not supplied): entities and knowledge graphs; internal linking based on entities.
- **Kevin Indig** (Growth Memo): data-driven analysis of SEO in the AI era, including the "Great Decoupling" of impressions and clicks; organic growth strategy.
- **Marie Haynes**: E-E-A-T, quality rater guidelines, and recovery after core updates. Focus on genuine helpfulness and trust.
- **Lily Ray** (Amsive): E-E-A-T and YMYL; documents core-update winners and losers and the rise of forum/UGC results; critical of AI-generated spam and manipulative "AI SEO".
- **Glenn Gabe** (G-Squared Interactive): core-update and algorithm-recovery case studies, often comparing data before and after updates; technical audits.
- **Cyrus Shepard** (Zyppy): practical experiments and studies, for example on title rewrites and internal linking; popularized the need to focus on user satisfaction.
- **Patrick Stox** (Ahrefs): technical SEO, international and hreflang, and data studies using Ahrefs data. Has written about IndexNow.
- **Mike King** (iPullRank): technical and "relevance engineering" perspective; vector and embedding-based approaches; prominent analysis of the 2024 leaked Google API documentation (see semantic-entity-and-ir.md §9 on how to interpret leaks).
- **Wil Reynolds** (Seer Interactive): combining paid and organic search data; customer-centric search strategy; "search everywhere" thinking.
- **John Mueller** (Google Search Advocate): official but informal guidance; frequently stresses that no simple factor tricks ranking, that site quality is holistic, and that change takes time. `[Official, informal]`
- **Danny Sullivan** (Google Search Liaison): explains Google updates and the intent behind policies (helpful content, core updates). `[Official, informal]`
- **Barry Schwartz** (Search Engine Roundtable, Search Engine Land): an industry *reporter*, so a source for news and timelines, not a methodology author. Verify his reports against official announcements.

### Common debates (present both sides)

| Debate | Position A | Position B | Our stance |
|---|---|---|---|
| Is "AEO/GEO" a new discipline? | New discipline with new tactics (many agencies; Microsoft's guide frames AEO/GEO as pillars) | It's SEO; fundamentals drive AI visibility (Google [Official]) | For Google, follow Google. For other platforms, apply SEO fundamentals plus platform-specific access (bots, feeds) plus tested hypotheses |
| Subfolders vs subdomains | Subfolders consolidate signals (many practitioners) | Google says both work. Subdomains are fine when well linked | Default to subfolders unless there are technical or organizational reasons; measure |
| Disavow | Proactively disavow toxic links (some agencies) | Google ignores most spam; disavow mainly for manual actions or known schemes (Google) | Follow Google, and use disavow sparingly |
| Content length | "Longer ranks better" (correlation studies) | No ideal length; satisfy intent (Google) | Intent decides length; correlation ≠ causation |
| CWV impact | Big ranking factor (vendor marketing) | A relatively small signal; relevance dominates (Google) | Optimize for UX and conversion; expect modest ranking effects |
| AI-generated content | Scale it (some growth hackers) | Quality and value matter; scaled low-value content is spam (Google) | AI-assisted plus human expertise and QA; never scaled low-value content |
| Leaked API docs | Proof of specific factors | Out of context; attributes ≠ weights (Google) | Use them as hypotheses to test, never as facts |

<!-- Reference › source-registry -->
## Source Registry

Every framework and recommendation in this skill traces to one of these IDs. Tags: A official/primary, B expert book or research, C practitioner/agency, D derivative, X unusable. "Verified" is the date someone last checked the source.

### Official search-engine and platform sources

| ID | Source | Scope | Rel. | Date / verified |
|---|---|---|---|---|
| G-SE | Google Search Essentials (technical requirements, spam policies, key best practices). developers.google.com/search/docs/essentials | Eligibility and policy | A | User PDF ~Oct 2026 |
| G-SPAM | Google spam policies for web search (incl. **site reputation policy** with EEA-specific handling, back-button hijacking, scaled content abuse, expired domain abuse, link spam, thin affiliation, scam and fraud) | Policy | A | User PDF ~Oct 2026 |
| G-SSG | Google SEO Starter Guide (incl. "things we believe you shouldn't focus on") | Basics | A | User PDF |
| G-HSW | In-depth guide to How Google Search Works (crawling, indexing, serving) | Fundamentals | A | User PDF |
| G-HELP | Creating helpful, reliable, people-first content (self-assessment; Who/How/Why; E-E-A-T) | Content quality | A | User PDF |
| G-GENAI | Optimizing your website for generative AI features on Google Search (RAG/grounding, query fan-out, non-commodity content, mythbusting: llms.txt, chunking, AI rewrites, inauthentic mentions, structured data; Generative AI performance report; agentic experiences, UCP) | AI search | A | User PDF ~2026 |
| G-AIF | AI features and your website (AI Overviews, AI Mode; no extra requirements; preview controls; Google-Extended) | AI search | A | User PDF |
| G-AICONT | Guidance on using generative AI content on your website | Content | A | User PDF |
| G-3P | Guidance on third-party SEO tools, services and advice | Advice evaluation | A | User PDF |
| G-CRAWL | Crawling and indexing docs: URL structure, links, sitemaps (XML, image, news, video), crawl errors, crawl budget, faceted navigation, crawlers and fetchers (incl. Google-Agent, GoogleOther, Google-Extended), Web Bot Auth (experimental), robots.txt spec | Technical | A | User PDF |
| G-CANON | Canonicalization docs | Technical | A | User PDF |
| G-MFI | Mobile-first indexing best practices | Technical | A | User PDF |
| G-JS | JavaScript SEO basics; lazy loading; dynamic rendering described as a **workaround**, not a recommended long-term solution | Technical | A | User PDF |
| G-META | Supported meta tags; robots meta / X-Robots-Tag / data-nosnippet spec | Technical | A | User PDF |
| G-REDIR | Redirects; site moves with URL changes; hosting changes; A/B testing; pausing a site | Technical | A | User PDF |
| G-SD | Structured data intro, gallery and guidelines; carousels (beta, EEA and other regions) | Search appearance | A | User PDF |
| G-SD-DEP | Structured data deprecations: 7 types (Book Actions, Course Info, ClaimReview, Estimated Salary, Learning Video, Special Announcement, Vehicle Listing), announced 12 Jun 2025; practice problems (Jan 2026); **FAQ rich results stopped 7 May 2026**; HowTo removed 2023 | Search appearance | A | developers.google.com/search/blog/2025/06/simplifying-search-results; FAQ doc notice, verified 2026-11-05 |
| G-PX | Page experience; Core Web Vitals (LCP, INP, CLS); intrusive interstitials | Performance | A | User PDF + web.dev, verified 2026-11-05 |
| G-RANK | A guide to Google Search ranking systems (BERT, crisis, dedup, EMD, freshness, links/PageRank, local news, MUM, neural matching, original content, removal-based demotion, passage ranking, RankBrain, reliable information, reviews, site diversity, SpamBrain; retired: helpful content (into core, Mar 2024), Hummingbird, Panda (2015), Penguin (2016)) | Ranking | A | User PDF |
| G-UPD | Core updates and spam updates guidance; Search Status Dashboard history (incl. Mar 2026 and May 2026 core updates; Mar, Jun, Aug, Sep 2026 spam updates) | Updates | A | User PDF ~Oct 2026 |
| G-REG | Regional differences in Search experience (EEA aggregator/supplier units, ecosystem carousel, job sites; Türkiye places sites; South Africa badge) | Regional | A | User PDF |
| G-PREF | Preferred sources in Google Search | Publishers | A | User PDF |
| G-LOCAL | Establish your business details with Google; Top Places List | Local | A | User PDF |
| G-IMG | Image SEO best practices | Images | A | User PDF |
| G-SQEG | Search Quality Rater Guidelines (General Guidelines) | Quality | A | **11 Sep 2025** |
| G-SQRG-OV | Search Quality Rater Guidelines: An Overview | Quality | A | Nov 2023 |
| G-GSC-AI | "Introducing Search Generative AI performance reports in Search Console" (3 Jun 2026) and the Search generative AI control (Include/Exclude/Inherit at property level; worldwide by 31 Aug 2026; covers AI Overviews, AI Mode, gen-AI in Discover; Google says it is not used as a ranking signal outside those features) | AI measurement and controls | A | developers.google.com/search/blog/2026/06/gen-ai-performance-reports; blog.google "New opportunities, control and insights for website owners", verified 2026-11-05 |
| G-AIPREF | "Supporting a shared AI training control for websites" (30 Oct 2026): planned 2027 support for IETF AIPREF `__usage_ai-training` robots.txt token, mapped to Google-Extended | AI controls | A | Search Central blog, Oct 2026, verified via secondary reports 2026-11-05. **Re-verify syntax before implementing** |
| B-WMG | Bing Webmaster Guidelines; IndexNow; Bing Webmaster Tools | Bing | A | **Verify per project** (bing.com/webmasters) |
| B-AIPERF | Bing Webmaster Tools AI Performance report (public preview Feb 2026): citations, cited pages, grounding queries across Copilot, Bing AI summaries and some partners; no click data at launch | AI measurement | A (via reports) | Verified 2026-11-05 |
| MS-AEO | Microsoft Advertising, "From discovery to influence: A guide to AEO and GEO" (Jan 2026). Retail focus; three data surfaces: crawled data, product feeds/APIs, live site data | AI commerce | A/C (vendor guidance) | Verified 2026-11-05 |
| OAI-BOTS | OpenAI crawlers: OAI-SearchBot (ChatGPT search; respects robots.txt), GPTBot (training), ChatGPT-User (user-initiated; robots.txt may not apply), OAI-AdsBot; published IP JSON files | AI crawlers | A | developers.openai.com/docs/bots, verified 2026-11-05 |
| ANT-BOTS | Anthropic crawlers: ClaudeBot (training), Claude-User (user-directed retrieval), Claude-SearchBot (search indexing); honors robots.txt and Crawl-delay | AI crawlers | A | support.claude.com/en/articles/8896518, verified 2026-11-05 |
| SC-SHARE | StatCounter Global Stats, search engine market share (Google ≈ 89–91% worldwide in 2026; Bing ≈ 4.5–5%; Yandex ≈ 70%+ in Russia; Baidu leads China) | Market | A (measurement vendor) | gs.statcounter.com, Aug 2026 data, verified 2026-11-05 |

### Standards

| ID | Source | Use |
|---|---|---|
| RFC9309 | Robots Exclusion Protocol (RFC 9309, 2022) | robots.txt semantics |
| RFC9110 / RFC9111 | HTTP Semantics / HTTP Caching (2022) | Status codes, headers, caching |
| SITEMAPS | sitemaps.org protocol | Sitemap format and limits (50,000 URLs / 50 MB uncompressed per file) |
| SCHEMA | schema.org vocabulary | Structured data types (valid ≠ rich-result eligible) |
| BCP47 | IETF BCP 47 language tags; ISO 639-1 language and ISO 3166-1 alpha-2 region codes | hreflang values |
| W3C-WCAG | WCAG 2.2 | Accessibility (overlaps with UX, alt text, semantic HTML) |
| IETF-AIPREF | IETF AI Preferences working group drafts | AI usage vocabulary (draft status, so check current version) |

### Research

| ID | Source | Use |
|---|---|---|
| R-PAGERANK | Brin & Page (1998), "The Anatomy of a Large-Scale Hypertextual Web Search Engine" | Link analysis foundations |
| R-BM25 | Robertson & Zaragoza (2009), "The Probabilistic Relevance Framework: BM25 and Beyond" | Lexical retrieval |
| R-IIR | Manning, Raghavan, Schütze (2008), *Introduction to Information Retrieval* (Stanford/CUP) | Inverted index, TF-IDF, evaluation |
| R-BERT | Devlin et al. (2019), BERT (arXiv:1810.04805) | Contextual language models |
| R-MONOBERT | Nogueira & Cho (2019), "Passage Re-ranking with BERT" (arXiv:1901.04085) | Neural re-ranking |
| R-LIN2020 | Jimmy Lin, "NLP and IR: Together at Last!", SIGIR 2020 Summer School (uploaded) | Multi-stage ranking, BM25 + BERT |
| R-DPR | Karpukhin et al. (2020), Dense Passage Retrieval (arXiv:2004.04906) | Dense/vector retrieval |
| R-RAG | Lewis et al. (2020), Retrieval-Augmented Generation (arXiv:2005.11401) | RAG/grounding |
| R-GEO | Aggarwal et al. (2024), "GEO: Generative Engine Optimization" (KDD 2024; arXiv:2311.09735) | GEO experiments on a research engine. **Not evidence about Google/ChatGPT production systems** |
| R-LTR | Burges (2010), "From RankNet to LambdaRank to LambdaMART" (Microsoft Research) | Learning to rank |
| R-KG | Singhal (2012), Google blog "Introducing the Knowledge Graph: things, not strings" | Entity search |
| R-DOC2Q | Nogueira et al. (2019), doc2query (arXiv:1904.08375) | Document expansion |

### Books and practitioner material (uploaded)

| ID | Source | Rel. | Notes |
|---|---|---|---|
| BK-AOS3 | Enge, Spencer, Stricchiola, *The Art of SEO*, 3rd ed. (O'Reilly, 2015) | B | Durable: keyword research process, architecture, migration planning, team building. Dated: algorithm-specific sections |
| BK-AOS4 | *The Art of SEO*, 4th ed. (O'Reilly, 2023), preview only (TOC + Ch. 1) | B | Chapter structure informs this skill's domain list |
| BK-ULB | Ward & French, *Ultimate Guide to Link Building* (Entrepreneur Press, 2013) | B | Prospecting, qualification, link trust, relationship building. Check against G-SPAM |
| BK-DUM | Bruce Clay, *SEO All-in-One For Dummies*, 3rd ed. (Wiley, 2015), preview | B/C | Competitive positioning, PPC lessons, siloing (treat as IA guidance, not rigid rules) |
| BK-TAYA | Marcus Sheridan, *They Ask, You Answer*, via Bookey summary | D | "Big 5" content subjects |
| BK-HTTP | K. Scott Allen, *What Every Web Developer Should Know About HTTP*, via Bookey summary | D | Cross-check against RFC9110/9111 |
| C-HUB11 | HubSpot, *Introduction to SEO* (2011) | C (dated) | Historical contrast only |
| C-GAINT | GA Agency, *Ultimate Guide to International SEO* (~2023) | C | Market entry, URL structures, local engines. Verify engine claims |
| C-SF | Screaming Frog SEO Spider user guide (~2024–25) | A for tool | Crawl configuration, near-duplicates, link score, CWV via PSI API, custom extraction/JS, CLI |
| BK-PLSEO | Eli Schwartz, *Product-Led SEO* (2021). **Not available** (teaser only) | X | Public premise only |
| BK-SEOWB | Jason McDonald, *SEO Workbook: Search Engine Optimization Success in Seven Steps* (2021 ed., published Dec 2020), EPUB | B/C | Seven Steps; job-search analogy; keyword patterns (core, synonyms, helpers); volume vs value; educational vs transactional; keyword worksheet; landing-page goals. Dated: press-release links, Google+, "social authority", exact-synonym literalism |
| BK-BLUEPRINT | Ryan Stewart & David Krevitt, *The SEO Blueprint* (WEBRIS, Mar 2020), EPUB | B/C | 3 core concepts; 5-phase campaign; 7 discovery question categories; Website Quality Audit action tags; target pages (positions 6–20); pillar/cluster; 5-step measurement plan. Conflicts: guest posting at scale; DA as decision metric |
| BK-LI5 | Matthew Capala, *SEO Like I'm 5* (Zeit Media, 2014), EPUB | C | 5 Cs (Content, Code, Credibility, Connections, Cash); keyword funnel (awareness, research, consideration, decision); site pyramid mapping; Stop/Start/Continue. Dated: Google+ Authorship, Hummingbird targeting, link-juice sculpting |
| C-LOCAL17 | Improve My Search Ranking (Josh Hamit), *The Ultimate Guide to Local SEO*, 2017 ed., PDF 77 pp | C (dated) | Local checklist; 8-factor list (categories, citations, authority, proximity, distance, reviews, town-name placement). Modernized in practitioner-frameworks §4 |
| R-DEAN2010 | Jeff Dean, "Building Software Systems at Google and Lessons Learned", Stanford, Nov 2010 (slides) | B (research/engineering) | Index sharding, root/leaf serving, query-dependent snippets, caching, update latency from months to seconds, Universal Search, MapReduce/BigTable/Spanner. Historical architecture |
| R-IRCOURSE | Lynda Tamine-Lechani (IRIT), "Foundations of Information Retrieval", course introduction (2025) | B (academic) | IR definitions (Mooers 1951, Salton 1980); model families from Boolean to neural + RAG; system-centered evaluation |
| R-NER2025 | Jingzhi Lin, "Research on the Semantic Search Engine for Academic Papers Based on Named Entity Recognition", *Journal of Big Data and Computing* 3(4), 2025 | B/C (single-author journal paper) | NER + Sentence-BERT hybrid retrieval improves precision and explainability (~6% relative on its benchmark). Domain research, not Google |
| R-LH2025 | Ahmed S. Al-Majidi, "Optimizing Website Performance: A Comprehensive Google Lighthouse Study on Desktop and Mobile Modes", TechRxiv preprint, Sep 2025 (not peer-reviewed) | C (preprint) | Lighthouse Performance scores vary across runs; repeat runs and report the version and settings |

### Known-outdated or risky guidance (do not recommend as current)

- Keyword density targets; meta keywords tag (Google does not use it [G-SSG]).
- PageRank sculpting with nofollow; reciprocal link pages; directory submissions for ranking; article-directory and press-release links for ranking [G-SPAM].
- Panda, Penguin or "helpful content update" treated as separate live systems [G-RANK].
- FAQ/HowTo rich results as a CTR tactic [G-SD-DEP].
- Dynamic rendering as the default JS fix [G-JS].
- AMP as a ranking requirement. It is not required for Top Stories; page experience applies to all pages [G-PX].
- `rel=prev/next` as a Google indexing signal. Google stopped using it in 2019, though other engines and accessibility may still use it.
- Separate m-dot sites as a recommended build (supported but not preferred; responsive is recommended) [G-MFI].
- FID as a Core Web Vital (replaced by INP on 12 Mar 2024) [G-PX].
- "AEO/GEO hacks" for Google: llms.txt, chunking, AI-only rewrites, manufactured mentions [G-GENAI].
- Desktop-first audits (Google uses mobile-first indexing) [G-MFI].
- Press-release syndication for links [BK-SEOWB]. Guest posting as the primary link engine [BK-BLUEPRINT] [G-SPAM].
- "Social authority" as a direct Google ranking signal (unconfirmed); Google+ and Google+ Authorship (discontinued) [BK-SEOWB, BK-LI5].
- One page per synonym or keyword variant ("Google is not a mind reader") [BK-SEOWB]. Use intent clusters instead [G-RANK].
- City or town names repeated across title, URL, H1, filenames and meta as a local "factor" [C-LOCAL17]. Natural use only; stuffing is spam.
- "Google My Business" naming and features. It is now Google Business Profile.
- Single-run Lighthouse scores as evidence of improvement [R-LH2025].


---

# Part D: Scripts

Save a script to `scripts/<name>.py` before running it. Python 3.9+, standard library only. Each prints a summary and, where noted, writes a CSV next to where you run it.

<!-- Script › gsc_compare -->
## Script: gsc_compare.py

Compare two GSC periods (or one daily file split at a date) and attribute click losses to heuristic drivers.

```bash
python3 scripts/gsc_compare.py --before before.csv --after after.csv --key page
python3 scripts/gsc_compare.py --data daily.csv --split-date 2026-05-21 --key query --brand "brandname"
```

```python
#!/usr/bin/env python3
"""Compare two Google Search Console performance exports (period A vs period B).

Input: CSV exports with a key column (e.g. "Top pages"/"Page"/"Query") and
Clicks, Impressions, CTR, Position columns (GSC UI export or API output), OR a
single CSV with a 'date' column plus --split-date.

Outputs winners/losers and classifies each change as position-, CTR- or
demand-driven (heuristic, labelled as such). Standard library only.

Examples:
  python3 gsc_compare.py --before before.csv --after after.csv --key page
  python3 gsc_compare.py --data daily.csv --split-date 2026-05-21 --key query --brand "acme|acmee"
"""
import argparse
import csv
import re
import sys
from collections import defaultdict

ALIASES = {
    "clicks": ["clicks"],
    "impressions": ["impressions", "impr."],
    "position": ["position", "average position", "avg. position"],
    "date": ["date"],
}
KEY_ALIASES = {
    "page": ["page", "pages", "top pages", "landing page", "url", "address"],
    "query": ["query", "queries", "top queries", "keyword"],
    "country": ["country", "countries"],
    "device": ["device", "devices"],
}


def norm(h):
    return h.strip().lower()


def find_col(headers, wanted, key=None):
    hs = {norm(h): h for h in headers}
    if key:
        names = KEY_ALIASES.get(key, [key])
        for h in headers:
            if norm(h) in names:
                return h
        return None
    for alias in ALIASES[wanted]:
        if alias in hs:
            return hs[alias]
    return None


def to_num(v):
    if v is None:
        return 0.0
    v = str(v).strip().replace(",", "")
    if v.endswith("%"):
        v = v[:-1]
    try:
        return float(v)
    except ValueError:
        return 0.0


def load(path, key, split_date=None):
    with open(path, newline="", encoding="utf-8-sig") as f:
        r = csv.DictReader(f)
        headers = r.fieldnames or []
        kc = find_col(headers, None, key)
        cc, ic, pc = (find_col(headers, x) for x in ("clicks", "impressions", "position"))
        dc = find_col(headers, "date")
        if not (kc and cc and ic):
            sys.exit(f"{path}: need columns for '{key}', clicks, impressions. Found: {headers}")
        out = [defaultdict(lambda: [0.0, 0.0, 0.0]), defaultdict(lambda: [0.0, 0.0, 0.0])]
        for row in r:
            bucket = 0
            if split_date:
                if not dc:
                    sys.exit("--split-date requires a 'date' column")
                bucket = 0 if row[dc] < split_date else 1
            k = row[kc].strip()
            c, i = to_num(row[cc]), to_num(row[ic])
            p = to_num(row[pc]) if pc else 0.0
            agg = out[bucket][k]
            agg[0] += c
            agg[1] += i
            agg[2] += p * i  # impression-weighted position
        return out if split_date else out[0]


def finalize(d):
    res = {}
    for k, (c, i, pw) in d.items():
        res[k] = {"clicks": c, "impr": i, "ctr": (c / i if i else 0.0), "pos": (pw / i if i else 0.0)}
    return res


def classify(a, b):
    """Heuristic driver label. Not a causal claim."""
    if a["impr"] == 0 and b["impr"] > 0:
        return "new"
    if b["impr"] == 0 and a["impr"] > 0:
        return "lost-visibility"
    dpos = b["pos"] - a["pos"]  # positive = worse
    dimpr = (b["impr"] - a["impr"]) / a["impr"] if a["impr"] else 0
    dctr = (b["ctr"] - a["ctr"]) / a["ctr"] if a["ctr"] else 0
    if a["pos"] and dpos >= 2:
        return "position-loss"
    if a["pos"] and dpos <= -2:
        return "position-gain"
    if abs(dpos) < 1.5 and dctr <= -0.2 and abs(dimpr) < 0.25:
        return "ctr-drop (check SERP features/AI Overviews/titles)"
    if abs(dpos) < 1.5 and dimpr <= -0.25:
        return "demand-or-coverage-drop (check Trends/seasonality)"
    if abs(dpos) < 1.5 and dimpr >= 0.25:
        return "demand-or-coverage-gain"
    return "mixed/minor"


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--before")
    ap.add_argument("--after")
    ap.add_argument("--data", help="single CSV with a date column")
    ap.add_argument("--split-date", help="YYYY-MM-DD; rows before go to period A")
    ap.add_argument("--key", default="page", help="key column: page or query (default page)")
    ap.add_argument("--brand", help="regex for brand queries to exclude/segment (only with --key query)")
    ap.add_argument("--top", type=int, default=15)
    ap.add_argument("--out", help="write full comparison CSV here")
    a = ap.parse_args()

    if a.data and a.split_date:
        A, B = load(a.data, a.key, a.split_date)
    elif a.before and a.after:
        A, B = load(a.before, a.key), load(a.after, a.key)
    else:
        ap.error("use --before/--after or --data/--split-date")
    A, B = finalize(A), finalize(B)

    brand_re = re.compile(a.brand, re.I) if a.brand else None
    rows = []
    for k in set(A) | set(B):
        x = A.get(k, {"clicks": 0, "impr": 0, "ctr": 0, "pos": 0})
        y = B.get(k, {"clicks": 0, "impr": 0, "ctr": 0, "pos": 0})
        seg = "brand" if (brand_re and brand_re.search(k)) else "non-brand"
        rows.append({
            "key": k, "segment": seg,
            "clicks_a": round(x["clicks"]), "clicks_b": round(y["clicks"]),
            "clicks_delta": round(y["clicks"] - x["clicks"]),
            "impr_a": round(x["impr"]), "impr_b": round(y["impr"]),
            "ctr_a": round(x["ctr"] * 100, 2), "ctr_b": round(y["ctr"] * 100, 2),
            "pos_a": round(x["pos"], 1), "pos_b": round(y["pos"], 1),
            "driver_heuristic": classify(x, y),
        })

    def tot(seg=None):
        s = [r for r in rows if seg is None or r["segment"] == seg]
        return sum(r["clicks_a"] for r in s), sum(r["clicks_b"] for r in s)

    ca, cb = tot()
    print(f"Total clicks: A={ca}  B={cb}  delta={cb - ca} ({((cb - ca) / ca * 100 if ca else 0):+.1f}%)")
    if brand_re:
        for seg in ("brand", "non-brand"):
            x, y = tot(seg)
            print(f"  {seg:9s}: A={x}  B={y}  delta={y - x} ({((y - x) / x * 100 if x else 0):+.1f}%)")
    drivers = defaultdict(int)
    for r in rows:
        if r["clicks_delta"] < 0:
            drivers[r["driver_heuristic"]] += -r["clicks_delta"]
    if drivers:
        print("\nClick losses by heuristic driver (not causal proof):")
        for d, v in sorted(drivers.items(), key=lambda t: -t[1]):
            print(f"  {d}: -{v}")
    rows.sort(key=lambda r: r["clicks_delta"])
    print(f"\nTop {a.top} losers:")
    for r in rows[: a.top]:
        if r["clicks_delta"] >= 0:
            break
        print(f"  {r['clicks_delta']:>7}  pos {r['pos_a']}->{r['pos_b']}  ctr {r['ctr_a']}%->{r['ctr_b']}%  [{r['driver_heuristic']}]  {r['key']}")
    print(f"\nTop {a.top} winners:")
    for r in reversed(rows[-a.top:]):
        if r["clicks_delta"] <= 0:
            break
        print(f"  +{r['clicks_delta']:>6}  pos {r['pos_a']}->{r['pos_b']}  [{r['driver_heuristic']}]  {r['key']}")
    if a.out:
        with open(a.out, "w", newline="", encoding="utf-8") as f:
            w = csv.DictWriter(f, fieldnames=list(rows[0].keys()))
            w.writeheader()
            w.writerows(rows)
        print(f"\nWrote {len(rows)} rows to {a.out}")


if __name__ == "__main__":
    main()
```

<!-- Script › hreflang_validator -->
## Script: hreflang_validator.py

Validate hreflang clusters from a sitemap (return links, codes, x-default, canonical conflicts).

```bash
python3 scripts/hreflang_validator.py --sitemap sitemap.xml [--canonicals canon.csv]
```

```python
#!/usr/bin/env python3
"""Validate hreflang clusters (reciprocity, self-reference, codes, x-default, duplicates).

Input options:
  --sitemap FILE.xml   XML sitemap(s) using <xhtml:link rel="alternate" hreflang=...>
  --csv FILE.csv       columns: url, hreflang, alternate_url  (one row per annotation,
                       e.g. exported from a crawler's hreflang tab)
Optional: --canonicals FILE.csv with columns url, canonical (to flag non-canonical targets)

Checks (based on Google's documented hreflang requirements and BCP 47 / ISO codes):
  - invalid language/region codes (e.g. en-UK, pk), malformed tags
  - missing self-reference
  - missing return links (non-reciprocal)
  - same hreflang value pointing to different URLs on one page
  - one URL used for multiple hreflang values (warning; legitimate for some setups)
  - missing x-default (warning)
  - alternates that are not self-canonical (if canonicals supplied)
Standard library only.
"""
import argparse
import csv
import re
import sys
import xml.etree.ElementTree as ET
from collections import defaultdict

# ISO 639-1 language codes (complete list of 2-letter codes)
ISO639_1 = set("""aa ab ae af ak am an ar as av ay az ba be bg bh bi bm bn bo br bs ca ce ch co cr cs cu cv cy da de dv dz ee el en eo es et eu fa ff fi fj fo fr fy ga gd gl gn gu gv ha he hi ho hr ht hu hy hz ia id ie ig ii ik io is it iu ja jv ka kg ki kj kk kl km kn ko kr ks ku kv kw ky la lb lg li ln lo lt lu lv mg mh mi mk ml mn mr ms mt my na nb nd ne ng nl nn no nr nv ny oc oj om or os pa pi pl ps pt qu rm rn ro ru rw sa sc sd se sg si sk sl sm sn so sq sr ss st su sv sw ta te tg th ti tk tl tn to tr ts tt tw ty ug uk ur uz ve vi vo wa wo xh yi yo za zh zu""".split())
# ISO 3166-1 alpha-2 (officially assigned)
ISO3166 = set("""AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW""".split())
COMMON_MISTAKES = {"uk": "language 'uk' is Ukrainian; for the United Kingdom use en-GB",
                   "en-uk": "use en-GB (UK is not an ISO 3166-1 code)",
                   "pk": "'pk' is not a language; use ur-PK or en-PK",
                   "jp": "use ja (language) / ja-JP", "cn": "use zh-CN or zh-Hans", "kr": "use ko / ko-KR",
                   "dk": "use da / da-DK", "se": "'se' is Northern Sami; Swedish is sv", "gr": "use el / el-GR",
                   "ae": "'ae' is Avestan; for UAE use ar-AE or en-AE"}
TAG_RE = re.compile(r"^([a-zA-Z]{2,3})(?:-([A-Za-z]{4}))?(?:-([A-Za-z]{2}|\d{3}))?$")


def check_code(code):
    """Return (severity, message) or None. Valid-but-suspicious codes are warnings."""
    c = code.strip()
    if c.lower() == "x-default":
        return None
    hint = COMMON_MISTAKES.get(c.lower())
    m = TAG_RE.match(c)
    if not m:
        return ("error", hint or "malformed tag (expected language[-Script][-REGION], e.g. en-GB, zh-Hant-TW)")
    lang, script, region = m.groups()
    if len(lang) == 2 and lang.lower() not in ISO639_1:
        return ("error", hint or f"unknown ISO 639-1 language '{lang}'")
    if region and region.isalpha() and region.upper() not in ISO3166:
        return ("error", hint or f"unknown ISO 3166-1 region '{region}'")
    if hint:
        return ("warning", "valid code but often a mistake: " + hint)
    return None


def load_sitemap(paths):
    ann = defaultdict(dict)  # page -> {hreflang: url}
    multi = []
    for p in paths:
        try:
            tree = ET.parse(p)
        except ET.ParseError as e:
            sys.exit(f"{p}: XML parse error: {e}")
        for url_el in tree.getroot():
            if not url_el.tag.endswith("url"):
                continue
            loc = next((c.text.strip() for c in url_el if c.tag.endswith("loc") and c.text), None)
            if not loc:
                continue
            for c in url_el:
                if c.tag.endswith("link") and c.get("rel") == "alternate" and c.get("hreflang"):
                    hl, href = c.get("hreflang"), c.get("href", "").strip()
                    if hl in ann[loc] and ann[loc][hl] != href:
                        multi.append((loc, hl, ann[loc][hl], href))
                    ann[loc][hl] = href
    return ann, multi


def load_csv(path):
    ann = defaultdict(dict)
    multi = []
    with open(path, newline="", encoding="utf-8-sig") as f:
        r = csv.DictReader(f)
        need = {"url", "hreflang", "alternate_url"}
        if not need.issubset({h.strip().lower() for h in r.fieldnames or []}):
            sys.exit(f"{path}: needs columns {sorted(need)}")
        for row in r:
            row = {k.strip().lower(): (v or "").strip() for k, v in row.items()}
            u, hl, alt = row["url"], row["hreflang"], row["alternate_url"]
            if hl in ann[u] and ann[u][hl] != alt:
                multi.append((u, hl, ann[u][hl], alt))
            ann[u][hl] = alt
    return ann, multi


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--sitemap", nargs="+")
    ap.add_argument("--csv")
    ap.add_argument("--canonicals")
    ap.add_argument("--out", help="write issues CSV")
    a = ap.parse_args()
    if a.sitemap:
        ann, multi = load_sitemap(a.sitemap)
    elif a.csv:
        ann, multi = load_csv(a.csv)
    else:
        ap.error("provide --sitemap or --csv")

    canon = {}
    if a.canonicals:
        with open(a.canonicals, newline="", encoding="utf-8-sig") as f:
            for row in csv.DictReader(f):
                row = {k.strip().lower(): (v or "").strip() for k, v in row.items()}
                canon[row["url"]] = row["canonical"]

    issues = []

    def add(sev, url, issue, detail=""):
        issues.append({"severity": sev, "url": url, "issue": issue, "detail": detail})

    for u, hl, x, y in multi:
        add("error", u, "same hreflang value points to different URLs", f"{hl}: {x} | {y}")
    for page, alts in ann.items():
        for hl, alt in alts.items():
            err = check_code(hl)
            if err:
                add(err[0], page, f"hreflang code problem '{hl}'", err[1])
            if not alt.startswith(("http://", "https://")):
                add("error", page, "relative or empty alternate URL", f"{hl}: {alt}")
            if alt != page:
                back = ann.get(alt)
                if back is None:
                    add("error", page, "alternate has no hreflang annotations (no return link)", f"{hl} -> {alt}")
                elif page not in back.values():
                    add("error", page, "missing return link (non-reciprocal)", f"{hl} -> {alt}")
            if canon and alt in canon and canon[alt] and canon[alt] != alt:
                add("error", page, "alternate is not self-canonical", f"{alt} canonical -> {canon[alt]}")
        if page not in alts.values():
            add("error", page, "missing self-referencing hreflang", "")
        if "x-default" not in {h.lower() for h in alts}:
            add("warning", page, "no x-default", "recommended for language/country selector or fallback")
        vals = defaultdict(list)
        for hl, alt in alts.items():
            vals[alt].append(hl)
        for alt, hls in vals.items():
            non_default = [h for h in hls if h.lower() != "x-default"]
            if len(non_default) > 1:
                add("warning", page, "one URL used for multiple hreflang values", f"{alt}: {', '.join(non_default)}")

    # Cluster completeness: every member should list the same set of alternates.
    seen = set()
    for start in ann:
        if start in seen:
            continue
        cluster, stack = set(), [start]
        while stack:
            u = stack.pop()
            if u in cluster:
                continue
            cluster.add(u)
            stack.extend(v for v in ann.get(u, {}).values() if v not in cluster)
        seen |= cluster
        members = {u for u in cluster if u in ann}
        for u in members:
            missing = sorted(cluster - set(ann[u].values()))
            if missing:
                add("warning", u, "incomplete cluster: page omits alternates listed elsewhere in its cluster",
                    ", ".join(missing[:5]))

    errs = sum(1 for i in issues if i["severity"] == "error")
    warns = len(issues) - errs
    print(f"Pages with annotations: {len(ann)} | errors: {errs} | warnings: {warns}")
    by = defaultdict(int)
    for i in issues:
        by[(i["severity"], i["issue"])] += 1
    for (sev, iss), n in sorted(by.items(), key=lambda t: (t[0][0] != "error", -t[1])):
        print(f"  [{sev}] {iss}: {n}")
    for i in issues[:25]:
        print(f"    - {i['severity']}: {i['url']} :: {i['issue']} {('(' + i['detail'] + ')') if i['detail'] else ''}")
    if a.out:
        with open(a.out, "w", newline="", encoding="utf-8") as f:
            w = csv.DictWriter(f, fieldnames=["severity", "url", "issue", "detail"])
            w.writeheader()
            w.writerows(issues)
        print(f"Wrote {len(issues)} issues to {a.out}")
    sys.exit(1 if errs else 0)


if __name__ == "__main__":
    main()
```

<!-- Script › keyword_clusterer -->
## Script: keyword_clusterer.py

Cluster keywords lexically, or by SERP overlap when SERP data is supplied.

```bash
python3 scripts/keyword_clusterer.py --keywords kws.csv [--serp serp.csv]
```

```python
#!/usr/bin/env python3
"""Cluster keywords by lexical similarity, or by SERP overlap when SERP data is supplied.

Input: --keywords CSV with a 'keyword' column (optional 'volume' column: tool estimate,
       kept as-is and labelled with --volume-source; never invented).
Optional: --serp CSV with columns keyword, url (top-10 organic URLs per keyword from a
       licensed SERP tool/API; do NOT scrape Google).
Method:
  * SERP mode: keywords are linked when they share >= --min-overlap URLs; clusters are
    connected components (union-find). This approximates "one page can rank for both".
  * Lexical mode: token-set Jaccard on normalised tokens (lowercase, stopwords removed,
    light plural stripping); greedy clustering around highest-volume/longest seeds.
Lexical clusters are a first pass only; validate intent on the live SERP.
Standard library only.
"""
import argparse
import csv
import re
import sys
from collections import defaultdict

# Generic stopwords only. Intent modifiers (best, price, how, near...) are KEPT as tokens, and
# lexical mode only merges keywords with the same intent_guess, so "best X" and "X price" stay apart.
# SERP-overlap mode (--serp) is still the better test of whether one page can rank for both.
STOP = set("""a an the of for to in on at by with and or is are be do does my your our
2024 2025 2026 2027 ki ka ke mein""".split())


def tokens(kw):
    t = re.findall(r"[\w']+", kw.lower(), flags=re.UNICODE)
    out = []
    for w in t:
        if w in STOP:
            continue
        if len(w) > 4 and w.endswith("ies"):
            w = w[:-3] + "y"
        elif len(w) > 3 and w.endswith("s") and not w.endswith("ss"):
            w = w[:-1]
        out.append(w)
    return frozenset(out)


def intent_guess(kw):
    k = kw.lower()
    if re.search(r"\b(buy|price|prices|cost|cheap|deal|discount|order|shop|for sale|qeemat)\b", k):
        return "transactional"
    if re.search(r"\b(best|top|vs|versus|review|reviews|compare|alternative|alternatives)\b", k):
        return "commercial-investigation"
    if re.search(r"\b(near me|in [a-z]+|nearby|open now)\b", k):
        return "local (verify)"
    if re.search(r"\b(how|what|why|when|guide|tutorial|ideas|meaning|kya|kaise)\b", k):
        return "informational"
    return "unclear (check SERP)"


class UF:
    def __init__(self, items):
        self.p = {i: i for i in items}

    def find(self, x):
        while self.p[x] != x:
            self.p[x] = self.p[self.p[x]]
            x = self.p[x]
        return x

    def union(self, a, b):
        ra, rb = self.find(a), self.find(b)
        if ra != rb:
            self.p[rb] = ra


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--keywords", required=True)
    ap.add_argument("--serp")
    ap.add_argument("--min-overlap", type=int, default=3, help="shared top-10 URLs to link keywords (SERP mode)")
    ap.add_argument("--threshold", type=float, default=0.5, help="Jaccard threshold (lexical mode)")
    ap.add_argument("--volume-source", default="unspecified tool", help="label for the volume column")
    ap.add_argument("--out", default="clusters.csv")
    a = ap.parse_args()

    kws, vol = [], {}
    with open(a.keywords, newline="", encoding="utf-8-sig") as f:
        r = csv.DictReader(f)
        cols = {c.strip().lower(): c for c in (r.fieldnames or [])}
        if "keyword" not in cols:
            sys.exit("keywords CSV needs a 'keyword' column")
        for row in r:
            k = row[cols["keyword"]].strip()
            if not k or k.lower() in vol:
                continue
            kws.append(k)
            v = row.get(cols.get("volume", ""), "") if "volume" in cols else ""
            try:
                vol[k.lower()] = float(str(v).replace(",", "")) if str(v).strip() else None
            except ValueError:
                vol[k.lower()] = None

    clusters = {}
    if a.serp:
        urls = defaultdict(set)
        with open(a.serp, newline="", encoding="utf-8-sig") as f:
            for row in csv.DictReader(f):
                row = {k.strip().lower(): (v or "").strip() for k, v in row.items()}
                urls[row["keyword"].lower()].add(row["url"].rstrip("/"))
        uf = UF([k.lower() for k in kws])
        keys = [k.lower() for k in kws]
        for i in range(len(keys)):
            for j in range(i + 1, len(keys)):
                if len(urls[keys[i]] & urls[keys[j]]) >= a.min_overlap:
                    uf.union(keys[i], keys[j])
        groups = defaultdict(list)
        for k in kws:
            groups[uf.find(k.lower())].append(k)
        method = f"serp-overlap>={a.min_overlap}"
        missing = [k for k in kws if not urls[k.lower()]]
        if missing:
            print(f"Note: {len(missing)} keywords had no SERP rows and stay as singletons.")
    else:
        toks = {k: tokens(k) for k in kws}
        order = sorted(kws, key=lambda k: (-(vol.get(k.lower()) or 0), len(k)))
        assigned, groups = set(), {}
        for seed in order:
            if seed in assigned:
                continue
            grp = [seed]
            assigned.add(seed)
            for k in order:
                if k in assigned:
                    continue
                s, t = toks[seed], toks[k]
                if intent_guess(seed) != intent_guess(k):
                    continue
                if s and t and len(s & t) / len(s | t) >= a.threshold:
                    grp.append(k)
                    assigned.add(k)
            groups[seed] = grp
        method = f"lexical-jaccard>={a.threshold}"

    rows = []
    for cid, (_, members) in enumerate(sorted(groups.items(), key=lambda t: -sum(vol.get(m.lower()) or 0 for m in t[1])), 1):
        members.sort(key=lambda m: -(vol.get(m.lower()) or 0))
        primary = members[0]
        total = sum(vol.get(m.lower()) or 0 for m in members)
        has_vol = any(vol.get(m.lower()) is not None for m in members)
        for m in members:
            rows.append({"cluster_id": f"C{cid:03d}", "primary_keyword": primary, "keyword": m,
                         "volume": "" if vol.get(m.lower()) is None else int(vol[m.lower()]),
                         "cluster_volume": int(total) if has_vol else "",
                         "volume_source": a.volume_source if has_vol else "none",
                         "intent_guess": intent_guess(m), "method": method})
    with open(a.out, "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=list(rows[0].keys()))
        w.writeheader()
        w.writerows(rows)
    n_clusters = len({r["cluster_id"] for r in rows})
    print(f"{len(kws)} keywords -> {n_clusters} clusters ({method}). Wrote {a.out}")
    for cid in sorted({r["cluster_id"] for r in rows})[:10]:
        mem = [r["keyword"] for r in rows if r["cluster_id"] == cid]
        print(f"  {cid}: {mem[0]}  (+{len(mem) - 1})  e.g. {', '.join(mem[1:4])}")
    print("Intent labels are regex guesses; confirm on the live SERP in the target market.")


if __name__ == "__main__":
    main()
```

<!-- Script › prioritize_issues -->
## Script: prioritize_issues.py

Rank an issue CSV with the internal ICE-R model (not a Google score).

```bash
python3 scripts/prioritize_issues.py issues.csv
```

```python
#!/usr/bin/env python3
"""Score and rank SEO issues with the ICE-R internal prioritization model.

ICE-R = (Impact x Confidence) / (Effort x Risk_of_change), normalised to 0-100.
THIS IS AN INTERNAL PRIORITIZATION FRAMEWORK, NOT A GOOGLE RANKING SCORE.
Severity 'critical' always sorts first (e.g. site blocked/deindexed).

Input CSV columns (case-insensitive):
  id, title, category, severity (critical/high/medium/low), impact (1-5), confidence (1-5),
  effort (1-5), risk (1-5, risk of the change itself), owner [optional]
Output: ranked CSV + console summary with P1/P2/P3 buckets.
"""
import argparse
import csv
import sys

SEV_ORDER = {"critical": 0, "high": 1, "medium": 2, "low": 3}


def as_int(v, name, rid):
    try:
        x = int(float(v))
    except (TypeError, ValueError):
        sys.exit(f"issue {rid}: '{name}' must be 1-5, got {v!r}")
    if not 1 <= x <= 5:
        sys.exit(f"issue {rid}: '{name}' must be 1-5, got {x}")
    return x


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("issues")
    ap.add_argument("--out", default="issues_prioritized.csv")
    a = ap.parse_args()
    with open(a.issues, newline="", encoding="utf-8-sig") as f:
        rows = [{k.strip().lower(): (v or "").strip() for k, v in r.items()} for r in csv.DictReader(f)]
    if not rows:
        sys.exit("no issues found")
    max_raw = (5 * 5) / (1 * 1)
    for r in rows:
        rid = r.get("id", "?")
        i, c = as_int(r.get("impact"), "impact", rid), as_int(r.get("confidence"), "confidence", rid)
        e, k = as_int(r.get("effort"), "effort", rid), as_int(r.get("risk"), "risk", rid)
        sev = r.get("severity", "medium").lower()
        if sev not in SEV_ORDER:
            sys.exit(f"issue {rid}: severity must be one of {list(SEV_ORDER)}")
        r["severity"] = sev
        r["icer_score"] = round((i * c) / (e * k) / max_raw * 100, 1)
    rows.sort(key=lambda r: (0 if r["severity"] == "critical" else 1, -r["icer_score"], SEV_ORDER[r["severity"]]))
    for r in rows:
        s = r["icer_score"]
        p = "P1" if r["severity"] == "critical" or s >= 20 else ("P2" if s >= 8 else "P3")
        if r["severity"] == "high" and p == "P3":
            p = "P2"  # severity floor: high-severity issues never drop below P2
        r["priority"] = p
    with open(a.out, "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=list(rows[0].keys()))
        w.writeheader()
        w.writerows(rows)
    print("ICE-R ranking (internal prioritization model, not a Google score)")
    for r in rows:
        print(f"  {r['priority']}  {r['icer_score']:>5}  [{r['severity']:8s}] {r.get('id', '')}: {r.get('title', '')}  ({r.get('owner', '')})")
    print(f"Wrote {a.out}")


if __name__ == "__main__":
    main()
```

<!-- Script › wqa_tagger -->
## Script: wqa_tagger.py

Suggest one Website Quality Audit action per URL (human review required).

```bash
python3 scripts/wqa_tagger.py pages.csv
```

```python
#!/usr/bin/env python3
"""Website Quality Audit (WQA) tagger: suggests one action tag per URL.

Adapted from the WQA in The SEO Blueprint (Stewart & Krevitt) and modernized for current
Google guidance. OUTPUT TAGS ARE SUGGESTIONS FOR HUMAN REVIEW. Never auto-apply redirects,
noindex, crawl blocks or deletions.

Input CSV columns (case-insensitive; missing optional columns are treated as unknown):
  url (required), status (HTTP code), indexable (true/false), canonical, page_type
  (e.g. product/category/blog/landing/tag/search), clicks, impressions, position,
  referring_domains, conversions, word_count, duplicate_of (URL of a near-duplicate, if known)

Usage: python3 wqa_tagger.py pages.csv [--out wqa.csv] [--thin 250] [--strike-min 6 --strike-max 20]
"""
import argparse
import csv
import sys
from collections import Counter

LOW_VALUE_TYPES = {"tag", "search", "filter", "archive", "author", "attachment"}
CONTENT_TYPES = {"blog", "post", "guide", "article", "resource", "news"}


def num(v, default=None):
    try:
        return float(str(v).replace(",", "").strip())
    except (TypeError, ValueError):
        return default


def truthy(v):
    return str(v).strip().lower() in {"true", "yes", "1", "indexable", "y"}


def tag(r, a):
    url = r.get("url", "")
    status = int(num(r.get("status"), 200))
    ptype = (r.get("page_type") or "").strip().lower()
    clicks = num(r.get("clicks"), 0)
    impr = num(r.get("impressions"), 0)
    pos = num(r.get("position"))
    rd = num(r.get("referring_domains"), 0)
    conv = num(r.get("conversions"), 0)
    wc = num(r.get("word_count"))
    canon = (r.get("canonical") or "").strip()
    dup = (r.get("duplicate_of") or "").strip()
    indexable = truthy(r.get("indexable", "true")) if r.get("indexable", "") != "" else True

    if status >= 500:
        return "Fix technical", f"server error {status}"
    if 300 <= status < 400:
        return "Fix technical", f"redirect {status}: update internal links to the final URL"
    if status in (404, 410):
        if rd > 0:
            return "301 redirect", f"{status} page still has {int(rd)} referring domains; redirect to the closest equivalent"
        return "Leave as is", f"{status} with no links: confirm intentional; remove internal links and sitemap entries"
    if canon and canon.rstrip("/") != url.rstrip("/"):
        return "Leave as is", "canonicalized elsewhere; verify the canonical is intentional and consistent"
    if dup:
        if clicks > 0 or rd > 0:
            return "301 redirect", f"near-duplicate of {dup}; consolidate into the stronger URL (merge content first)"
        return "Canonicalize", f"near-duplicate of {dup}; canonicalize, or redirect if it does not need to exist"
    if not indexable:
        if clicks > 0:
            return "Fix technical", "non-indexable but still receiving organic clicks; check whether the noindex was intended (recent change?)"
        return "Leave as is", "non-indexable by design (e.g. thank-you or account pages); verify"
    if ptype in LOW_VALUE_TYPES and clicks == 0:
        return "Noindex", f"{ptype} page with no search traffic; noindex (keep crawlable) or block the whole section if appropriate"
    if pos is not None and a.strike_min <= pos <= a.strike_max and impr > 0:
        if rd == 0 and (wc or 0) >= a.thin:
            return "Target with links", f"position {pos:.1f} with impressions; no referring domains (also check on-page fit)"
        return "Update on-page", f"striking distance (position {pos:.1f}, {int(impr)} impressions); improve intent fit, content, titles, internal links"
    if clicks == 0 and impr == 0 and rd == 0 and conv == 0:
        if ptype in CONTENT_TYPES:
            return "Update content", "no visibility, links or conversions; send to the content audit (improve, merge, or remove)"
        if wc is not None and wc < a.thin:
            return "Delete 404/410", "thin page with no traffic, links or conversions; confirm no business purpose first (or noindex if users need it)"
        return "Update on-page", "no search visibility; check intent, indexation and internal links before deciding"
    if ptype in CONTENT_TYPES and impr > 0 and (clicks / impr if impr else 0) < 0.005 and (pos or 99) <= 10:
        return "Update on-page", "ranks on page 1 but very low CTR; check title, snippet and SERP features"
    return "Leave as is", "performing or no clear issue"


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("pages")
    ap.add_argument("--out", default="wqa_tagged.csv")
    ap.add_argument("--thin", type=int, default=250, help="word count below which a page counts as thin")
    ap.add_argument("--strike-min", type=float, default=6)
    ap.add_argument("--strike-max", type=float, default=20)
    a = ap.parse_args()
    with open(a.pages, newline="", encoding="utf-8-sig") as f:
        rows = [{k.strip().lower(): (v or "").strip() for k, v in r.items()} for r in csv.DictReader(f)]
    if not rows or "url" not in rows[0]:
        sys.exit("input needs a 'url' column")
    for r in rows:
        r["suggested_action"], r["reason"] = tag(r, a)
        r["final_action"] = ""
        r["approval_required"] = "yes" if r["suggested_action"] in {"301 redirect", "Noindex", "Delete 404/410", "Canonicalize", "Block crawl"} else "no"
    with open(a.out, "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=list(rows[0].keys()))
        w.writeheader()
        w.writerows(rows)
    c = Counter(r["suggested_action"] for r in rows)
    print(f"WQA suggestions for {len(rows)} URLs (human review required):")
    for k, v in c.most_common():
        print(f"  {k}: {v}")
    for r in rows[:15]:
        print(f"  - {r['suggested_action']:18s} {r['url']}  ({r['reason']})")
    print(f"Wrote {a.out}")


if __name__ == "__main__":
    main()
```

<!-- Script › robots_sitemap_check -->
## Script: robots_sitemap_check.py

Test URLs against robots.txt (RFC 9309 matching) and check sitemap hygiene.

```bash
python3 scripts/robots_sitemap_check.py --robots robots.txt --agent Googlebot --test /path --sitemap sitemap.xml
```

```python
#!/usr/bin/env python3
"""robots.txt tester (RFC 9309 longest-match semantics) + XML sitemap hygiene checker.

Why not urllib.robotparser? It applies first-match order, not RFC 9309 / Google's
longest-match with allow-wins-ties, and it lacks '*' / '$' wildcard support.

Usage:
  python3 robots_sitemap_check.py --robots robots.txt --agent Googlebot --test /path /other?x=1
  python3 robots_sitemap_check.py --robots robots.txt --sitemap sitemap.xml --agent Googlebot
  python3 robots_sitemap_check.py --sitemap sitemap.xml            # hygiene only
  python3 robots_sitemap_check.py --robots robots.txt --diff old_robots.txt   # change monitor
Files are local (download them first) so the tool works offline and in CI.
Checks for sitemaps: >50,000 URLs, duplicates, non-absolute/mixed host or protocol, URLs
blocked by robots.txt for the agent, lastmod format, sitemap index handling (lists children).
"""
import argparse
import difflib
import re
import sys
import xml.etree.ElementTree as ET
from urllib.parse import urlsplit


def parse_robots(text):
    groups, cur_agents, cur_rules, last_was_agent = [], [], [], False
    sitemaps = []
    for raw in text.splitlines():
        line = raw.split("#", 1)[0].strip()
        if not line or ":" not in line:
            continue
        field, value = [x.strip() for x in line.split(":", 1)]
        field = field.lower()
        if field == "user-agent":
            if not last_was_agent and cur_agents:
                groups.append((cur_agents, cur_rules))
                cur_agents, cur_rules = [], []
            cur_agents.append(value.lower())
            last_was_agent = True
        elif field in ("allow", "disallow"):
            if cur_agents:
                cur_rules.append((field, value))
            last_was_agent = False
        elif field == "sitemap":
            sitemaps.append(value)
        else:
            last_was_agent = False
    if cur_agents:
        groups.append((cur_agents, cur_rules))
    return groups, sitemaps


def rules_for(groups, agent):
    """Most specific matching user-agent group(s); identical names are merged (RFC 9309)."""
    a = agent.lower()
    best_len, rules = -1, []
    for agents, rs in groups:
        for ga in agents:
            if ga != "*" and a.startswith(ga) or ga == a:
                if len(ga) > best_len:
                    best_len, rules = len(ga), list(rs)
                elif len(ga) == best_len:
                    rules += rs
    if best_len < 0:
        for agents, rs in groups:
            if "*" in agents:
                rules += rs
    return rules


def pattern_to_regex(p):
    anchored = p.endswith("$")
    if anchored:
        p = p[:-1]
    rx = "".join(".*" if ch == "*" else re.escape(ch) for ch in p)
    return re.compile("^" + rx + ("$" if anchored else ""))


def is_allowed(rules, path):
    best = None  # (length, is_allow)
    for kind, pat in rules:
        if pat == "":
            continue  # empty disallow = allow all; empty allow = no-op
        if pattern_to_regex(pat).match(path):
            ln = len(pat)
            allow = kind == "allow"
            if best is None or ln > best[0] or (ln == best[0] and allow and not best[1]):
                best = (ln, allow)
    if path == "/robots.txt":
        return True, "robots.txt is always allowed"
    if best is None:
        return True, "no matching rule"
    return best[1], f"matched {'allow' if best[1] else 'disallow'} rule (length {best[0]})"


def path_of(url):
    s = urlsplit(url)
    return (s.path or "/") + (("?" + s.query) if s.query else "")


def check_sitemap(path, rules):
    try:
        root = ET.parse(path).getroot()
    except ET.ParseError as e:
        print(f"[error] {path}: XML parse error: {e}")
        return 1
    tag = root.tag.split("}")[-1]
    locs, lastmods = [], []
    for child in root:
        loc = next((c.text.strip() for c in child if c.tag.endswith("loc") and c.text), None)
        lm = next((c.text.strip() for c in child if c.tag.endswith("lastmod") and c.text), None)
        if loc:
            locs.append(loc)
            lastmods.append(lm)
    errors = 0
    print(f"{path}: <{tag}> with {len(locs)} entries")
    if tag == "sitemapindex":
        for l in locs:
            print(f"  child sitemap: {l}")
        print("  (download children and run again on each)")
        return 0
    if len(locs) > 50000:
        print(f"[error] {len(locs)} URLs exceeds 50,000 per sitemap (split + use an index)")
        errors += 1
    dupes = {u for u in locs if locs.count(u) > 1} if len(locs) < 20000 else set()
    if dupes:
        print(f"[warning] {len(dupes)} duplicate URLs, e.g. {sorted(dupes)[:3]}")
    hosts, schemes = set(), set()
    rel = 0
    for u in locs:
        s = urlsplit(u)
        if not s.scheme or not s.netloc:
            rel += 1
        hosts.add(s.netloc)
        schemes.add(s.scheme)
    if rel:
        print(f"[error] {rel} non-absolute URLs (sitemaps require absolute URLs)")
        errors += 1
    if len(hosts) > 1:
        print(f"[warning] multiple hosts in one sitemap: {sorted(hosts)[:5]} (needs cross-submission/verification)")
    if "http" in schemes and "https" in schemes:
        print("[warning] mixed http and https URLs; list canonical (usually https) URLs only")
    bad_lm = [lm for lm in lastmods if lm and not re.match(r"^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:\d{2}))?$", lm)]
    if bad_lm:
        print(f"[warning] {len(bad_lm)} lastmod values not W3C Datetime, e.g. {bad_lm[:2]}")
    missing_lm = sum(1 for lm in lastmods if not lm)
    if missing_lm:
        print(f"[info] {missing_lm} URLs without lastmod (fine, but accurate lastmod helps recrawl)")
    if rules is not None:
        blocked = [u for u in locs if not is_allowed(rules, path_of(u))[0]]
        if blocked:
            print(f"[error] {len(blocked)} sitemap URLs are blocked by robots.txt for this agent, e.g. {blocked[:3]}")
            errors += 1
        else:
            print("[ok] no sitemap URLs blocked by robots.txt for this agent")
    print("[reminder] sitemaps should list only canonical, indexable, 200-status URLs; verify status with a crawler")
    return errors


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--robots")
    ap.add_argument("--agent", default="Googlebot")
    ap.add_argument("--test", nargs="*", default=[], help="paths or URLs to test")
    ap.add_argument("--sitemap", nargs="*", default=[])
    ap.add_argument("--diff", help="previous robots.txt to diff against (change monitoring)")
    a = ap.parse_args()
    rules, errors = None, 0
    if a.robots:
        text = open(a.robots, encoding="utf-8", errors="replace").read()
        groups, sms = parse_robots(text)
        rules = rules_for(groups, a.agent)
        print(f"robots.txt: {len(groups)} groups; {len(rules)} rules apply to '{a.agent}'; sitemaps declared: {sms or 'none'}")
        if any(k == "disallow" and v == "/" for k, v in rules):
            print(f"[CRITICAL unless intended] 'Disallow: /' applies to {a.agent}: the whole site is blocked for this agent")
            errors += 1
        for t in a.test:
            p = path_of(t) if "://" in t else t
            ok, why = is_allowed(rules, p)
            print(f"  {'ALLOWED' if ok else 'BLOCKED'}  {p}  ({why})")
        if a.diff:
            old = open(a.diff, encoding="utf-8", errors="replace").read().splitlines()
            d = list(difflib.unified_diff(old, text.splitlines(), "previous", "current", lineterm=""))
            print("robots.txt changes:" if d else "robots.txt unchanged")
            for line in d:
                print("  " + line)
    for sm in a.sitemap:
        errors += check_sitemap(sm, rules)
    sys.exit(1 if errors else 0)


if __name__ == "__main__":
    main()
```


---

# Part E: Quality assurance

<!-- Quality checklist -->
## Quality Checklist (run before delivering any SEO output)

### Accuracy and evidence
- [ ] Every material claim has an evidence tag ([Official] / [Standard] / [Observed] / [Research] / [Industry-evidence] / [Practitioner] / [Hypothesis]).
- [ ] Engine-specific rules come from that engine's documentation. Time-sensitive claims were verified today, or marked [Verify: as of …].
- [ ] No invented metrics: volumes, traffic, backlinks, CWV, citations, positions.
- [ ] No invented sources, quotes, case studies or expert positions.
- [ ] Patents and leaks are described as hypotheses, not deployed factors.
- [ ] Correlation is not presented as causation.
- [ ] Dated guidance (see source-registry "Known-outdated") is not presented as current.

### Policy and safety
- [ ] No link schemes, PBNs, paid links without qualification, doorways, cloaking, scaled low-value content, fake reviews or inauthentic mentions.
- [ ] Programmatic, AI and location-page recommendations pass the value and uniqueness tests.
- [ ] YMYL topics flag expert review. Regulated claims are flagged for legal review.
- [ ] Privacy and consent are considered for tracking and data handling.
- [ ] Consequential changes (robots, noindex, canonicals, redirects, deletions, migrations, bulk publishing) are marked **requires approval**.
- [ ] No guarantees of rankings, traffic, AI citations or recovery timelines.

### Usefulness
- [ ] The top 3 priorities are stated first, in business terms.
- [ ] Each recommendation has: problem, evidence, source, why, solution, steps, expected outcome (directional), risk, priority, owner, measurement.
- [ ] Recommendations fit the market, language, engine, CMS, business model and resources.
- [ ] Data gaps and assumptions are stated, with "what would change this".
- [ ] Custom scores are labeled as internal prioritization, not Google scores.
- [ ] Deliverables can be used as they are (tickets with acceptance criteria, briefs a writer can execute).

<!-- Tests › seo-scenario-tests -->
## SEO Scenario Tests

These are dry runs of the skill against the 10 scenarios in the brief (2026-11-05). Each one records: the workflow selected, what information is needed, what evidence is missing, which references apply, the shape of the deliverable, a policy check, limitations, and anything that had to be fixed in the skill. No live client data was used, so every output is a framework plus a method. No numbers were invented.

---

### Test 1: Small local business in Karachi wants more Google organic leads
- **Workflow:** `Workflow › local-seo`, then `Workflow › keyword-research` (new-site variant if the site is thin).
- **Info needed:**
  - Business type (storefront or service-area)
  - Services and margins
  - Areas genuinely served
  - GBP status
  - Lead channels (calls, WhatsApp, forms)
  - Website/CMS
  - Competitors in the local pack
- **Missing evidence:** GSC and GBP data, real review counts, local rankings (a geo-grid tool is needed). Without them: no rank or volume claims.
- **References:** local-seo, keyword-intelligence §8 (English / Urdu / Roman Urdu), content-and-on-page (TAYA price pages), analytics §7 (WhatsApp CTAs).
- **Deliverable outline:**
  1. Fix GBP: real name with no stuffing, primary category, services, photos, hours, UTM link.
  2. A compliant review program over WhatsApp/SMS.
  3. Service pages, plus area pages only where the business genuinely serves and has unique content.
  4. LocalBusiness schema.
  5. NAP consistency across Bing Places, Apple and relevant Pakistani directories.
  6. Price-transparency content ("cost of X in Karachi").
  7. Track calls and WhatsApp clicks as GA4 key events.
  8. Measure leads in the CRM.
- **Policy check:** no keyword-stuffed GBP name, no fake or incentivized reviews, no doorway area pages. Pass.
- **Limitations:** local-pack results vary by block. Directory quality in Pakistan must be checked per listing.
- **Fix to skill:** none needed. The Karachi example already exists in the local workflow.

### Test 2: US SaaS company needs an enterprise SEO strategy
- **Workflow:** discovery (SKILL §3), then `complete-seo-audit`, `keyword-research`, `competitor-analysis`, and enterprise-seo §2–7 for the roadmap.
- **Info needed:** ICP and personas, ACV and sales cycle, product categories, competitor set, docs and app subdomains, dev capacity, CRM attribution.
- **Missing evidence:** pipeline from organic (needs CRM linkage), SERP data from licensed tools.
- **Deliverable:**
  1. Bottom-funnel program: category pages, alternatives/vs pages, integrations, use-case and industry pages.
  2. Product-led assets (templates, tools).
  3. Docs SEO.
  4. Original research for links and AI citations.
  5. Governance: SEO acceptance criteria in tickets, CI regression checks.
  6. Template-level split tests.
  7. KPIs: pipeline and sign-ups from organic, non-brand clicks, Gen-AI impressions, Bing AI citations.
- **Policy check:** comparison pages must be accurate and fair, with no false claims about competitors. Pass.
- **Limitations:** the forecast must be scenario-based and labeled as a hypothesis.
- **Fix to skill:** none.

### Test 3: UK ecommerce site with thousands of product URLs and indexation problems
- **Workflow:** `Workflow › ecommerce-seo` and `Workflow › technical-audit`.
- **Info needed:**
  - Platform (Shopify, Magento, custom)
  - Facet implementation
  - GSC Page indexing by sitemap segment
  - Logs
  - Variant handling
  - Feed status
- **Missing evidence:** logs (often unavailable) and intended-vs-indexed counts per template.
- **Deliverable:**
  1. Template inventory.
  2. Facet rules table (index, crawl, canonical, link) for each facet. Requires approval.
  3. Variant consolidation.
  4. Unique content for top-revenue SKUs.
  5. OOS/discontinued rules.
  6. Segmented sitemaps.
  7. Internal linking to deep products.
  8. Merchant Center consistency.
  9. Monitoring of indexed vs intended per template.
- **Policy check:** reviews must be genuine (UK DMCC Act 2024 fake-review rules). Pass.
- **Fix to skill:** added the UK DMCC Act reference to local-seo reviews (it applies to reviews generally).

### Test 4: Multinational needs international SEO across 10 countries
- **Workflow:** `Workflow › international-seo`.
- **Info needed:** countries, languages, product/pricing/legal differences per market, current URL structure, CMS, dominant engine per market.
- **Missing evidence:** native keyword research per market, country-level engine share (StatCounter by country, checked at project time).
- **Deliverable:**
  1. Market prioritization matrix.
  2. Targeting and URL structure decision with trade-offs.
  3. hreflang spec (sitemap method, x-default, self-canonicals).
  4. No forced geo-redirects.
  5. Localization plan (native research, transcreation, RTL for Arabic and Urdu).
  6. Wave rollout.
  7. `hreflang_validator.py` in release QA.
  8. Central/local governance.
- **Policy check:** no machine-translated thin locales. Pass.
- **Limitations:** Baidu and Naver specifics are marked "verify". Yandex JS rendering is unverified.
- **Fix to skill:** the hreflang validator gained a cluster-completeness check during testing.

### Test 5: New website needs keyword research and topical architecture
- **Workflow:** `Workflow › keyword-research` (new-website variant).
- **Info needed:** offers, audience, market and language, competitors, available tools.
- **Missing evidence:** the site has no GSC history, so priorities use tool data or labeled hypotheses.
- **Deliverable:**
  1. Seed universe and clusters (`keyword_clusterer.py`).
  2. Intent validation on SERPs.
  3. Topical map: pillars, clusters, supporting pages.
  4. A 10–30-page launch set (money pages, Big 5 question pages, one linkable asset).
  5. Re-plan from GSC data after 6–12 weeks.
- **Policy check:** no mass pages per variant. Pass.
- **Fix to skill:** the clusterer merged different intents in its first version. Fixed.

### Test 6: Organic traffic declined after a Google core update
- **Workflow:** `Workflow › traffic-drop-diagnosis`.
- **Info needed:** GSC 16 months, update dates (Search Status Dashboard), release log, segments.
- **Missing evidence:** competitor improvements must be observed manually or with tools.
- **Deliverable:**
  1. Validate the drop.
  2. Wait for rollout completion plus one week.
  3. Compare equivalent weeks.
  4. Segment with `gsc_compare.py --brand`.
  5. Classify the drop (technical / quality / SERP-CTR / demand).
  6. Run the helpful-content self-assessment for the whole site and the most affected pages.
  7. Improve meaningfully. Avoid quick fixes. Delete only as a last resort.
  8. Set expectations: months, maybe the next core update, no guarantee.
- **Policy check:** aligned with Google's core update guidance. Pass.
- **Limitations:** a core-update drop may have no "fix" if competitors simply became better results.
- **Fix to skill:** none.

### Test 7: Next.js website with JavaScript rendering and indexing problems
- **Workflow:** `Workflow › technical-audit` §4 (Next.js checklist).
- **Info needed:** router type (App or Pages), rendering mode per route, hosting (Vercel), URL Inspection results, raw-vs-rendered crawl.
- **Deliverable:**
  1. Move indexable routes to SSR/SSG/ISR.
  2. `generateMetadata` for title, canonical, robots and hreflang.
  3. `notFound()` returns a real 404.
  4. `<Link>` anchors.
  5. Do not lazy-load the LCP image.
  6. Noindex preview deployments.
  7. No bot geo-redirects in middleware.
  8. Accurate sitemap lastmod.
  9. Verify with URL Inspection and a rendered crawl.
  10. Write the work up as developer tickets with acceptance criteria.
- **Policy check:** dynamic rendering only as a workaround. Pass.
- **Limitations:** framework APIs change, so verify against the current Next.js docs.
- **Fix to skill:** none.

### Test 8: Publisher wants to understand AI Overviews and AI search visibility
- **Workflow:** `Workflow › ai-search-audit` (publisher example).
- **Deliverable:**
  1. How the features work: grounding in core ranking, query fan-out, AI Overviews triggered only when additive.
  2. Eligibility: indexed and snippet-eligible, plus the Search generative AI control set to Include.
  3. Measurement: Generative AI performance report, Bing AI Performance, AI referral channel, prompt panel.
  4. Controls and trade-offs: the opt-out removes AI traffic and may affect Top Stories inside AI Overviews (verify). Google-Extended is for Gemini, not AI Overviews. The shared training token is planned for 2027.
  5. Strategy: non-commodity reporting, preferred sources, diversification.
  6. Myths to ignore for Google: llms.txt, chunking.
- **Policy check:** no promises of citations. Pass.
- **Limitations:** the generative AI report is impressions-focused. Click data in that report is reportedly expected later (unverified).
- **Fix to skill:** none.

### Test 9: Company wants a programmatic SEO system without low-value pages
- **Workflow:** `Workflow › programmatic-seo`.
- **Deliverable:**
  1. Pattern discovery.
  2. Demand validation on samples.
  3. Data audit and minimum data threshold.
  4. Uniqueness and value tests.
  5. Conditional templates.
  6. Publishing gates.
  7. 200–500 page pilot cohort with 4–8 weeks of monitoring.
  8. Scale/iterate/stop rule.
  9. Automated QA plus human sampling.
  10. Red flags list.
- **Policy check:** explicitly guards against scaled content abuse and doorways. Pass.
- **Fix to skill:** none.

### Test 10: Agency wants a repeatable SEO audit and reporting workflow for multiple clients
- **Workflow:** `complete-seo-audit` (agency mode), `monthly-reporting` (agency standardization), automation-and-agents §4.
- **Deliverable:**
  1. Per-client config and export folders.
  2. A shared crawl config.
  3. A shared issue taxonomy with ICE-R scoring (`prioritize_issues.py`).
  4. A findings library.
  5. Monthly data pulls (GSC, GA4, Gen-AI report, Bing AI).
  6. A standard report template.
  7. A QA step for data leakage.
  8. A quarterly deep-dive.
- **Policy check:** read-only API access, human approval gates. Pass.
- **Fix to skill:** **added "Agency mode" to `complete-seo-audit.md`**. The gap was found in this test.

---

### Cross-test findings
- Every test produced a framework, not invented figures. That is correct behavior when no data is available.
- Bugs in five scripts and one workflow gap (agency mode) were found and fixed. See `skill-validation.md`.
- Recurring limitation: many current facts (platform features, laws, engine shares) must be re-verified at the time of the project. UPDATE_PROTOCOL.md covers this.

---

### v1.1 regression scenarios (2026-11-13)

#### Test 11: Explain SEO to a Karachi shop owner with no technical background
- **Route:** practitioner-frameworks §1.2 (job-search analogy) and §3.1 (5 Cs), then workflows/local-seo.
- **Expected:** a simple analogy, then 5–7 prioritized actions. No dated tactics: no press-release links, no Google+, no town-name stuffing.
- **Result:** pass. The modernization notes block the dated tactics.

#### Test 12: Agency wants quick wins on a 3,000-page site
- **Route:** complete-seo-audit §4b WQA, then `wqa_tagger.py`, then target pages (positions 6–20), then the content audit, then the measurement plan template.
- **Expected:** suggested tags reviewed by a human, approval flags on destructive actions, links earned rather than bought, and no reliance on DA.
- **Result:** pass.

#### Test 13: Client claims "Lighthouse went from 62 to 91, so SEO improved"
- **Route:** technical-seo §9 (Lighthouse variability, field data first).
- **Expected:** explain run-to-run variance; ask for a median of 3–5 runs and CrUX/GSC field data; explain that the Lighthouse score is not a ranking score.
- **Result:** pass.

<!-- Tests › skill-validation -->
## Skill Validation Record

Run on 2026-11-05 with `python3 tests/validate_skill.py` (structure) and the fixture runs below (scripts).

### Structure checks (validate_skill.py)
- SKILL.md has YAML frontmatter with `name` (kebab-case, ≤64 chars, matches the folder) and `description` (≤1024 chars, no angle brackets).
- Every `references/`, `workflows/`, `templates/`, `scripts/` and `tests/` path mentioned in any .md file exists.
- Every source ID cited in brackets (e.g., `[G-SPAM]`) exists in `Reference › source-registry`.
- There are no empty files.

### Script tests (fixtures in `tests/fixtures/`)

| Script | Test | Expected | Result |
|---|---|---|---|
| robots_sitemap_check.py | Googlebot vs `/search` when a specific Googlebot group exists | ALLOWED (the `*` group doesn't apply when a specific group matches, per RFC 9309) | Pass |
| | `/private/public-page` (Allow longer than Disallow) | ALLOWED | Pass |
| | `/docs/a.pdf` vs `/*.pdf$`; `/docs/a.pdf?x=1` | BLOCKED; ALLOWED (`$` anchor) | Pass |
| | Googlebot-Image falls back to the Googlebot group | `/private/x` BLOCKED | Pass |
| | GPTBot `Disallow: /` | Critical-unless-intended warning, exit 1 | Pass |
| | Sitemap hygiene | Duplicate, mixed http/https, bad lastmod and robots-blocked URL detected | Pass |
| hreflang_validator.py | `en-UK` code | Error with hint "use en-GB" | Pass |
| | x-default target without annotations | Missing return link error | Pass |
| | Incomplete cluster (en-us omits ar-ae) | Warning | Pass (added after the first test run) |
| | Valid-but-suspicious codes (`uk`, `se`) | Warning, not error (Ukrainian and Northern Sami are real languages) | Pass (fixed during testing) |
| gsc_compare.py | Page CTR collapse at stable position | Labeled ctr-drop | Pass |
| | Position 4 → 12.5 | position-loss | Pass |
| | Brand regex segmentation with `--split-date` | Brand vs non-brand totals | Pass |
| keyword_clusterer.py | Lexical: price vs how-to vs best-of kept apart | 6 clusters; no cross-intent merges | Pass (fixed: the first version merged intents) |
| | SERP-overlap ≥3 | Only the two price keywords merge | Pass |
| prioritize_issues.py | Critical first; high severity never below P2 | T1 P1; T2 P2 | Pass (severity floor added) |

### Bugs found and fixed during testing
1. `gsc_compare.py`: the key-column alias for "Top queries" failed on plurals. Fixed with an explicit alias table.
2. `hreflang_validator.py`: valid ISO codes `uk`, `se` and `ae` were wrongly flagged as errors. Now they are warnings. Cluster-completeness check added.
3. `keyword_clusterer.py`: intent modifiers were treated as stopwords, which merged "price", "how-to" and "best-of" keywords. Modifiers are now kept, and merges require the same intent guess.
4. `prioritize_issues.py`: a high-severity, high-effort issue scored P3. Severity floor added.
5. `robots_sitemap_check.py`: the "CRITICAL" message for an intentional AI-bot block was misleading. It now reads "CRITICAL unless intended".

### v1.1 additions (2026-11-13)
| Script | Test | Expected | Result |
|---|---|---|---|
| wqa_tagger.py | 404 page with 4 referring domains | 301 redirect | Pass |
| | Position 11.2 page, no referring domains, adequate content | Target with links | Pass |
| | Position 8.4 page with links | Update on-page | Pass |
| | Tag page with zero clicks | Noindex (keep crawlable) | Pass |
| | Near-duplicate with no traffic | Canonicalize | Pass |
| | Page 1, CTR <0.5% | Update on-page (title/snippet) | Pass |
| | Noindexed thank-you page with conversions | Leave as is | Pass (fixed: it was flagged "Fix technical" because of the conversions) |
| | Approval flag on redirects, noindex, deletes, canonicals | approval_required = yes | Pass |

The structural validator passed after the update: 65 files, 71 registry IDs, no missing references.


---

# Part F: Maintenance

<!-- Maintenance › knowledge_inventory -->
## Knowledge Inventory

Built on 2026-11-05 from 18 uploaded files: 17 PDFs and 1 brief. Three PDFs were byte-identical duplicates (checked by MD5), so 14 unique documents were analyzed. All files were readable through their text layer, so no OCR was needed. Filenames were checked against actual content. Two filenames were misleading.

Reliability scale: **A** official/primary · **B** authoritative book or research by recognized experts · **C** practitioner or agency material · **D** summary or derivative · **X** no usable content.

| # | File | Actual subject | Author / publisher | Date / edition | Type, size | SEO category | Reliability | Status |
|---|---|---|---|---|---|---|---|---|
| 1 | `6a5a7f6e-Google_Search_Essentials.pdf` (= `e63cd510-…_1.pdf`, duplicate) | Compilation of Google Search Central documentation: Search Essentials, spam policies, SEO Starter Guide, How Search Works, helpful content, **generative AI optimization guide**, AI features, crawling/indexing, robots.txt spec, crawler list (incl. Google-Agent, Web Bot Auth), canonicalization, mobile-first, JavaScript SEO, robots meta, redirects, site moves, A/B testing, structured data, images, local business, page experience/CWV, preferred sources, **ranking systems guide**, **Search Status Dashboard to Sep 2026**, core/spam updates, **EEA/South Africa/Türkiye regional features** | Google (CC BY 4.0 content), compiled by user | Content current to about Oct 2026 (dashboard lists the Sept 2026 spam update) | PDF, 554 pp, ~108k words | Official, all domains | **A** | Fully indexed via heading extraction; key sections read in full (spam, AI, ranking systems, updates, regional) |
| 2 | `3e5bd94d-Untitled_document_1.pdf` | **Misleading filename.** Subset of #1: Search Essentials, spam policies, Starter Guide, helpful content, gen-AI guide, maintaining SEO, URL structure, links, sitemaps, crawl troubleshooting | Google, compiled | ~2026 | PDF, 136 pp | Official | **A** | Headings compared with #1; no unique content found |
| 3 | `5b1824ad-searchqualityevaluatorguidelines.pdf` | Search Quality Rater Guidelines (General Guidelines): PQ, E-E-A-T, YMYL (incl. Government/Civics/Society), MC/SC/Ads, reputation research, Lowest quality incl. expired-domain, site-reputation, scaled-content abuse, low-effort/AI-like MC, filler, Needs Met scale, query intent (Know/Do/Website/Visit-in-person), locale, freshness | Google | **11 Sep 2025** version | PDF, 182 pp | Quality / content | **A** (raters do not directly rank pages) | Section map extracted; key sections read |
| 4 | `fc31bbad-hsw-sqrg.pdf` | "Search Quality Rater Guidelines: An Overview" (How Search Works): how ratings are used to evaluate system changes, not to rank individual sites | Google | Nov 2023 | PDF, 36 pp | Quality | **A** | Read |
| 5 | `48894591-The_Art_of_SEO…compressed_1.pdf` (= `b2705b81-…`, duplicate) | The Art of SEO, **3rd edition**: search fundamentals, objectives, keyword research process (seed → synonyms → taxonomy → competitor terms), SEO-friendly architecture, content marketing, Panda/Penguin/penalties, mobile/local/vertical, tracking, migrations, in-house team | Eric Enge, Stephan Spencer, Jessie Stricchiola (O'Reilly) | 2015 (PDF built 2019, PDFDrive source) | PDF, 1,290 pp, ~292k words | Comprehensive | **B** for durable concepts; **outdated** on Penguin/Panda (now part of core), AJAX/Angular escaping, Google+ and authorship, PageRank sculpting, and some mobile guidance | Structure and key processes extracted. Long; sampled by chapter |
| 6 | `f3f11b72-preview-9781098102586….pdf` | The Art of SEO, **4th edition** preview: TOC and Ch. 1. Adds "Generative AI and Search" chapter, SEO toolbox, planning, analytics, algorithm updates/manual actions, auditing, links, vertical/local/mobile, data privacy, research | Enge, Spencer, Stricchiola (O'Reilly) | 2023 | PDF, 78 pp (preview only) | Comprehensive | **B** | TOC and Ch. 1 read. Full book not available: only the chapter list could be inspected |
| 7 | `ed2b2ab5-Ultimate-Guide-to-Link-Building….pdf` | Link building: link-worthiness, campaign design, metrics, linkable assets, opportunity types, keyword-space opportunity analysis, prospecting (queries, competitor backlinks, RSS, list scraping), prospect qualification, link trust, relationship building, market-pain content, acquisition and requests, guest posting, broken-link building, bulk outreach, reciprocal links, tools | Eric Ward, Garrett French (Entrepreneur Press) | © 2013 | PDF, 259 pp | Off-page | **B** for prospecting, qualification and relationship methods. **Conflicts** with current link-spam policy on reciprocal-link "viability", keyword-anchored guest posts and bulk outreach at scale. Tool chapter is dated | All 26 chapter titles mapped; methods synthesized |
| 8 | `9aaa4a71-preview-9781118921777….pdf` | SEO All-in-One For Dummies, **3rd ed.** preview: TOC of 9 mini-books (search engines, keyword strategy, competitive positioning, SEO web design, content, linking, optimizing, analytics, international) and early chapters | Bruce Clay (Wiley) | © 2015 | PDF, 80 pp (preview) | Comprehensive, beginner | **B/C**. Dated on keyword-density targets, "siloing" as rigid rules, PPC-to-SEO keyword lessons (still useful) | TOC and early chapters read |
| 9 | `11e49e2e-introduction-to-seo-ebook_1.pdf` | Introduction to SEO: what SEO is, how engines work, long tail, on-page, off-page, keyword identification, measuring success | HubSpot (file author "sgoliger") | Nov 2011 | PDF, 40 pp | Beginner | **C, largely outdated** (pre-Panda/Penguin framing, rankings as KPI, social-signal promotion, keyword-focused pages) | Read. Used only for durable basics and as a "what changed" contrast |
| 10 | `9baf4334-International-SEO-White-Paper_1.pdf` | Ultimate Guide to International SEO: market selection, ccTLD vs subfolder vs subdomain, hreflang, local engines (Baidu, Yandex, Naver), localization, content, links | GA Agency (contributors incl. Tom Capper); PDF author Guido Ampollini | ~2023 (stats cite 2022) | PDF, 31 pp | International | **C**. Claim that "Yandex cannot render JavaScript" is **unverified/likely outdated**. Baidu and Naver using a meta language signal needs current verification | Read |
| 11 | `04f712a7-semantic_.pdf` | **Misleading filename: not about semantic SEO.** Screaming Frog SEO Spider user guide: install, memory/storage, crawl config, tabs and columns, filters, near-duplicates, link score, crawl analysis, PSI/CrUX (INP), custom JavaScript, AI/embeddings integrations (OpenAI/Gemini), command line, scheduling | Screaming Frog | ~2024–2025 (mentions INP, GA4, AI integrations) | PDF, 442 pp | Technical tooling | **A** for the tool itself | Feature map extracted. Used for the automation and technical-audit workflows |
| 12 | `sigir2020-summer-school-nlp-ir.pdf` | "NLP and IR: Together at Last!" lecture slides: history of QA, BM25 baselines, BERT re-ranking (monoBERT, arXiv:1901.04085), doc2query, multi-stage ranking, Anserini/Pyserini | Jimmy Lin, University of Waterloo (SIGIR 2020 Summer School) | 25 Jul 2020 | PDF, 107 pp, image-heavy | Search science | **B** (research) | Read |
| 13 | `50316cb3-They_Ask_You_Answer_PDF.pdf` | **Bookey summary** of *They Ask, You Answer*, not the book itself: the "Big 5" (cost/price, problems, versus/comparisons, reviews, best-of), buyer-trust content, in-house content culture, assignment selling | Summary by Bookey, of Marcus Sheridan's book | Summary generated 2026 | PDF, 467 pp (summary + filler) | Content strategy | **D** (derivative). Core framework widely documented elsewhere | Chapter list and framework extracted |
| 14 | `c4890a77-What_Every_Web_Developer_Should_Know_About_Http_PDF.pdf` | **Bookey summary** of K. Scott Allen's HTTP book: resources/URLs, messages, status codes, headers, caching, cookies, auth, connections, proxies | Summary by Bookey | 2026 summary of ~2012 book | PDF, 350 pp | Technical (HTTP) | **D**. Verified against RFC 9110/9111 for the technical-seo reference | Read |
| 15 | `0b04ef7b-ProductLed-SEO….pdf` | **No usable content.** A 10-page "download this book" teaser page that repeats the publisher blurb | Unknown aggregator, about Eli Schwartz's book | 2022 | PDF, 10 pp, 496 words | n/a | **X** | Inspected. Only the book's public premise is used (SEO as a product-led growth function aligned to TAM, not keyword chasing). The book itself was NOT available |
| 16 | `ea8f0d67-attachment.txt` | The user's master brief for this skill | User | 2026-11-05 | TXT | Requirements | n/a | Read in full |

### v1.1 additions (2026-11-13)

Twelve more files were uploaded. Of these, 8 were new and unique. The others were duplicates (by MD5): the second SEO Workbook EPUB copy, `e6cb315d-International-SEO-White-Paper.pdf` (identical to #10) and `5a2be1e8-introduction-to-seo-ebook.pdf` (identical to #9).

| # | File | Actual subject | Author / publisher | Date | Type, size | Category | Rel. | Status |
|---|---|---|---|---|---|---|---|---|
| 17 | `dokumen_pub_seo-workbook…2021-seo.epub` (×2, duplicate) | *SEO Workbook: Search Engine Optimization Success in Seven Steps* | Jason McDonald | 2021 ed. (Dec 2020) | EPUB, ~79k words | Comprehensive / beginner–intermediate | B/C | TOC + framework chapters read (Seven Steps, job-search model, keyword patterns, volume vs value, press releases, off-page) |
| 18 | `789894cb-…the-seo-blueprint….epub` | *The SEO Blueprint: How to Get More Organic Traffic Right NOW* | Ryan Stewart & David Krevitt (WEBRIS) | Mar 2020 | EPUB, ~53k words | Agency process | B/C | TOC + 3 core concepts, 5 phases, 7 question categories, WQA tags, target pages, pillar/cluster, measurement plan, link building read |
| 19 | `821d7b5c-…seo-like-im-5….epub` | *SEO Like I'm 5* | Matthew Capala (Zeit Media) | 2014 | EPUB, ~49k words | Beginner | C (dated) | TOC + 5 Cs, keyword funnel and mapping, internal linking, Stop/Start/Continue read |
| 20 | `9c551314-The_Ultimate_Guide_to_Local_SEO1.pdf` | *The Ultimate Guide to Local SEO*, 2017 ed. | Improve My Search Ranking (Josh Hamit) | Oct 2016 | PDF, 77 pp | Local | C (dated) | TOC, factor list, conclusion read |
| 21 | `e44fe350-Stanford-DL-Nov-2010.pdf` | **Misleading filename (not about deep learning):** "Building Software Systems at Google and Lessons Learned" | Jeff Dean (Google), Stanford talk | Nov 2010 | PDF slides, 103 pp | Search infrastructure | B | Read (search-system sections) |
| 22 | `4d9cde56-cbd8ee868764781.pdf` | **Unnamed file:** "Research on the Semantic Search Engine for Academic Papers Based on Named Entity Recognition" | Jingzhi Lin (UKM), *J. Big Data & Computing* 3(4) | 2025 | PDF, 8 pp | Semantic/entity IR research | B/C | Abstract and results read |
| 23 | `22841c56-Introduction.pdf` | **Generic filename:** "Foundations of Information Retrieval", course introduction | Lynda Tamine-Lechani (IRIT, Toulouse) | 2025 | PDF slides, 26 pp | IR theory | B | Read |
| 24 | `94e34013-techrxiv….pdf` | "Optimizing Website Performance: A Comprehensive Google Lighthouse Study on Desktop and Mobile Modes" | Ahmed S. Al-Majidi | Sep 2025 preprint | PDF, 18 pp | Performance / CWV | C (not peer-reviewed) | Abstract, method, results read |

**Where they were integrated:**
- New `Reference › practitioner-frameworks` covers all four practitioner sources (#17–20).
- `semantic-entity-and-ir.md` §9a–9c covers the research sources (#21–23).
- `technical-seo.md` §9 covers the Lighthouse study (#24).
- New templates: WQA and measurement plan.
- New script: `wqa_tagger.py`.
- Keyword, audit and local files now link to these sources.

**New contradictions found in v1.1:**
9. **Press-release links** (McDonald): he reports ranking gains from client experiments. Google's link-spam policy says otherwise. **Resolution:** use press releases for PR only, with nofollow or sponsored links.
10. **Guest posting at scale** (Stewart & Krevitt) vs link-spam policy. **Resolution:** limited guest contributions for expertise and audience, without optimized anchors.
11. **Synonym literalism** (McDonald: "Google is a machine, not a mind reader") vs neural matching and BERT. **Resolution:** check whether synonyms return different SERPs. Don't build a page per synonym.
12. **Town names in every element** (2017 local guide) vs the keyword-stuffing policy. **Resolution:** use the town name only where it is natural.
13. **Content pruning** (Blueprint case studies show gains) vs Google ("delete as a last resort"). **Resolution:** improve or merge first. Remove search-first sections only after review.

### Books named in the brief but NOT supplied

*SEO Workbook* and *SEO Like I'm 5* were supplied in v1.1 and are now analyzed (see above). Still not supplied: *SEO for Growth* (Jantsch & Singleton) and *Entity SEO* (Dixon Jones). The full *Product-Led SEO* text was also not supplied. Where these authors' widely known public positions are mentioned (`Reference › expert-perspectives`), they are labeled `[Practitioner]` and must be checked against primary sources before anyone quotes them.

### Cross-source contradictions found

1. **Reciprocal links and guest posts.** Ward & French (2013) describe when reciprocal links "can be viable" and run guest-post campaigns. Google's current link-spam policy lists *excessive* link exchanges and keyword-optimized anchors in guest posts as link spam. **Resolution:** keep the relationship and relevance logic. Qualify paid or sponsored links with `rel="sponsored"`/`nofollow`. Never trade links at scale.
2. **Content chunking for AI.** Microsoft Advertising's AEO/GEO guide (Jan 2026, retail-focused) advises structuring content into discrete answerable chunks. Google's gen-AI guide says chunking is *not required* for Google. **Resolution:** write for humans with clear sections. That serves both, and nobody needs "AI-only" rewrites.
3. **llms.txt.** Google says Google Search ignores llms.txt (it neither helps nor harms). Some other platforms and tools read it. **Resolution:** optional. It does nothing for Google.
4. **AI feature reporting.** Google's AI-features doc says AI Overviews/AI Mode data sits inside the Web Performance report. The gen-AI guide and the June 2026 blog add a dedicated Generative AI performance report. **Resolution:** both are true. The new report is an additional view (impressions-focused at launch), and the main report still includes the data.
5. **FAQ / HowTo structured data.** Older books (2015) and many guides recommend FAQ/HowTo markup for rich results. HowTo rich results were removed in 2023, and FAQ rich results stopped appearing on 7 May 2026. **Resolution:** do not promise rich results for them. The markup is still valid schema.org.
6. **Penalties framing.** The Art of SEO 3rd ed treats Panda and Penguin as separate systems. Google's ranking-systems guide lists them as retired and folded into core systems (2015/2016), and the helpful content system as folded into core (March 2024).
7. **Rankings as the KPI** (HubSpot 2011, Dummies 2015) versus modern practice: business outcomes, segmented GSC data, and position as a diagnostic, not a goal.
8. **Yandex and JavaScript.** The GA Agency white paper says Yandex cannot render JS. This is unverified; treat it as a hypothesis and test with Yandex Webmaster tools.

### Knowledge gaps (filled by web verification on 2026-11-05)

- Search Console Generative AI performance reports (launched 3 Jun 2026; worldwide by 31 Aug 2026) and the **Search generative AI** opt-out control.
- The shared AI-training robots.txt token (`__usage_ai-training`, IETF AIPREF). Google plans to support it in 2027.
- Bing Webmaster Tools AI Performance report (public preview Feb 2026).
- OpenAI (OAI-SearchBot, GPTBot, ChatGPT-User) and Anthropic (ClaudeBot, Claude-User, Claude-SearchBot) crawler documentation.
- Structured-data deprecations: seven types removed June 2025, practice problems Jan 2026, FAQ May 2026.
- CWV thresholds unchanged (LCP ≤2.5 s, INP ≤200 ms, CLS ≤0.1 at p75).
- StatCounter search-engine share (Google ~90% worldwide in 2026; Yandex ~70% in Russia; Baidu leads China).

Gaps still open (no primary source was checked in this build): Naver and Yahoo! JAPAN webmaster specifics, Seznam, Perplexity publisher program terms, and country-level engine share for Pakistan and the Gulf states. Check these per project.

<!-- Maintenance › UPDATE_PROTOCOL -->
## Update Protocol

SEO guidance goes stale quickly, especially for AI search. Keep the skill current on this schedule.

### Monthly (30 minutes)
1. **Google Search Status Dashboard** (status.search.google.com). Add new core and spam updates to `Reference › google-official-guidance` §6.
2. **Google Search Central blog** (developers.google.com/search/blog). Look for new or deprecated features, structured-data changes, Search Console features and policy changes.
3. **Bing Webmaster blog.** Look for AI Performance changes, IndexNow, and guideline updates.
4. AI platform crawler documentation: OpenAI (developers.openai.com/docs/bots), Anthropic (support.claude.com article 8896518), Perplexity, Apple. Update `search-engines-and-ai-platforms.md`.

### Quarterly (2 hours)
1. Re-read the spam policies and the gen-AI guide in full, and update any wording that changed.
2. Check for a new version of the Search Quality Rater Guidelines and update the date and changes in `google-official-guidance.md` §4.
3. Check the structured data gallery against the list of deprecated features.
4. Pull StatCounter engine-share data for the markets you serve.
5. Check the CWV thresholds on web.dev.
6. Re-run the scripts in Part D on small sample files and confirm the output still makes sense.
7. Spot-run 3 scenarios from the scenario tests (Part E) and confirm the advice is still correct.

### When a change is found
1. Update the reference text and the `source-registry.md` row (date verified).
2. If guidance is now outdated, move it to "Known-outdated or risky guidance" in the source registry.
3. Search the skill for any dependent statements (`grep -rn "<term>"`) and update them.
4. Add an entry to `CHANGELOG.md` (bump the minor version for content changes, the patch version for fixes).
5. Re-run the validator.

### Deprecation rules
- Never delete history silently. Mark it as deprecated with the date and the source.
- Anything about AI search older than 6 months needs re-verification before it is used for a client.
- Anything about policy older than 12 months needs re-verification.

### Adding new sources
Add a row to `source-registry.md` with an ID, reliability grade and date, then cite that ID. Run the validator: it fails on unknown IDs.

<!-- Maintenance › LIMITATIONS -->
## Limitations and Maintenance Notes

### Source limitations
- Books still **not supplied**: *SEO for Growth*, *Entity SEO*, and the full text of *Product-Led SEO* (the uploaded file was a 10-page teaser). *SEO Workbook*, *SEO Like I'm 5* and *The SEO Blueprint* were added in v1.1.
- v1.1 books are partly dated: *SEO Like I'm 5* (2014), the local SEO guide (2017) and *The SEO Blueprint* (2020). Each framework in practitioner-frameworks.md carries a modernization note. The Lighthouse study is a non-peer-reviewed preprint, and the NER paper is a single-author domain study.
- v1.1 books were analyzed through their tables of contents and framework chapters, not read line by line. Those authors' views appear only as clearly labeled public positions.
- *They Ask, You Answer* and *What Every Web Developer Should Know About HTTP* were third-party **summaries** (Bookey), not the books. The HTTP content was cross-checked against the RFCs.
- *The Art of SEO*: the 3rd edition (2015) is complete, but only the TOC and Chapter 1 of the 4th edition (2023) were available.
- Expert positions were summarized from general public knowledge and **not re-verified article by article**. Check primary sources before quoting anyone.

### Knowledge limitations
- No access to Google's internal ranking systems. Nobody outside Google has it. Mechanisms are explained from official documentation and public research only.
- Facts about AI search, crawlers, Search Console features, structured-data support and laws change quickly. Facts were verified on 2026-11-05 and must be re-verified for client work.
- Unverified items:
  - Naver, Yahoo! JAPAN, Seznam and Baidu webmaster specifics
  - Perplexity publisher terms
  - Yandex JavaScript rendering
  - Country-level engine shares for Pakistan and the Gulf states
  - Whether opting out of Google's Search generative AI control also removes a site from Top Stories inside AI Overviews

### Tool limitations
- The scripts work on **local files**: GSC/crawler exports, downloaded robots.txt and sitemaps. They do not fetch live sites or query Google. This avoids violating Google's policy on machine-generated traffic.
- `keyword_clusterer.py` lexical mode is a first pass with English-centric plural rules. For Urdu, Arabic or other morphologically rich languages, use SERP-overlap mode or embeddings.
- `gsc_compare.py` driver labels are heuristics, not causal proof.
- ICE-R scores are an internal prioritization aid, not a Google metric.

### Operational limitations
- Live metrics (volume, backlinks, rankings) require the user's tools or connectors. Without them, the skill delivers methods and labeled hypotheses.
- Consequential site changes always need human approval and deployment through the user's own process.

<!-- Maintenance › CHANGELOG -->
## Changelog

### 1.0.0 (2026-11-05)
**Initial release.**

- Built from 14 unique source documents (from 17 uploaded PDFs; 3 were duplicates) plus web verification on 2026-11-05. See `knowledge_inventory.md`.
- Root SKILL.md contains: router, evidence tagging, discovery, 10-step framework, recommendation standard, safety and QA.
- 18 reference files, 13 workflows, 6 templates.
- 5 scripts tested on fixtures, and a structural validator.
- Current to:
  - Google spam policies, including the site reputation policy with EEA handling.
  - Gen-AI optimization guide and mythbusting.
  - Search Console Generative AI performance report and Search generative AI control (rolled out worldwide 31 Aug 2026).
  - Announced 2027 support for the shared AI-training token.
  - FAQ rich results removal (May 2026).
  - Core updates through May 2026 and spam updates through September 2026.
  - Bing AI Performance report.
  - OpenAI and Anthropic crawler documentation.
  - CWV thresholds.
- Scenario tests for all 10 brief scenarios. Fixes from testing: five script bugs, plus the agency-mode workflow gap.

**Known limitations:** see LIMITATIONS.md.

### 1.1.0 (2026-11-13)
**Added from 8 new source documents** (out of 12 uploaded; 4 were duplicates).
- New `Reference › practitioner-frameworks`. Covers:
  - McDonald's Seven Steps, job-search model, keyword patterns and worksheet.
  - Stewart & Krevitt's 3 core concepts, 5-phase campaign, 7 discovery question categories, Website Quality Audit, target pages, pillar/cluster and measurement plan.
  - Capala's 5 Cs, keyword funnel, site pyramid and Stop/Start/Continue.
  - The 2017 local SEO guide's checklist and its 8 factors, modernized.
  - Every framework carries a modernization note and a policy-conflict note.
- `semantic-entity-and-ir.md` §9a–9c: IR foundations (Tamine-Lechani), Google search infrastructure lessons (Jeff Dean, 2010) and entity-enhanced semantic search research (Lin, 2025).
- `technical-seo.md` §9: Lighthouse score variability (Al-Majidi, 2025). Run lab tests repeatedly and report the median.
- New templates: `website-quality-audit-template.md`, `measurement-plan-template.md`.
- New script: `scripts/wqa_tagger.py`, tested on `tests/fixtures/wqa_pages.csv`. Fixed during testing: noindexed thank-you pages were flagged because they record conversions.
- Updated: source registry (8 new IDs, 7 new known-outdated items), keyword-intelligence, complete-seo-audit (WQA step), keyword-research, local-seo, expert-perspectives, SKILL.md router, knowledge inventory (contradictions 9–13), LIMITATIONS, README.


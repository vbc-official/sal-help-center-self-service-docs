# Structuring Searchable Help Centers That Deflect Repetitive Tickets (Xây dựng Trung tâm trợ giúp dễ tra cứu giúp giảm thiểu ticket lặp lại)

> **Category / Danh mục:** Sales, CRM & Customer Success | **Repository:** `vbc-official/sal-help-center-self-service-docs` | **License:** MIT

- **EN:** Architects self-service Help Centers with task-oriented taxonomy, search-optimized titles, scannable formatting, and continuous deflection analytics to reduce repetitive support tickets.
- **VI:** **Xây dựng Trung tâm trợ giúp dễ tra cứu giúp giảm thiểu ticket lặp lại** - Thiết kế Help Center tự phục vụ với cấu trúc phân loại theo tác vụ, tiêu đề tối ưu tìm kiếm, định dạng dễ đọc lướt và đo lường tỷ lệ giải quyết tự động để giảm tải ticket lặp lại.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Structuring Searchable Help Centers That Deflect Repetitive Tickets** (**Xây dựng Trung tâm trợ giúp dễ tra cứu giúp giảm thiểu ticket lặp lại**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Launching a new customer-facing knowledge base or reorganizing a sprawling, hard-to-search Help Center.
- Reducing high-volume 'how-to' and troubleshooting tickets by empowering users to self-serve.
- Establishing a continuous Knowledge-Centered Service (KCS) workflow across Support and Product.

**Sample Prompts (EN / VI):**
- *"Use `sal-help-center-self-service-docs` to execute Structuring Searchable Help Centers That Deflect Repetitive Tickets for my current project."*
- *"Áp dụng skill `sal-help-center-self-service-docs` (Xây dựng Trung tâm trợ giúp dễ tra cứu giúp giảm thiểu ticket lặp lại) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Structuring Searchable Help Centers That Deflect Repetitive Tickets."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Organize articles by user jobs-to-be-done and workflows, not by internal engineering architecture or org charts.
- Write titles using the exact search phrases and error messages customers type, not internal product jargon.
- Treat documentation as a living product: every repeated ticket is a signal that an article is missing, outdated, or unfindable.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Top Ticket & Search Logs** | Top 30 repetitive support questions and failed Help Center search queries (zero-result searches). |
| **User Roles & Workflows** | Primary personas (Admins, End Users, Developers) and their core tasks. |
| **Product UI & Release Schedule** | Current screenshots/flows and upcoming UI changes requiring doc updates. |
| **Help Center Platform** | CMS capabilities (categories, tags, SEO slugs, feedback widgets, in-app widget). |

**Sample JSON Payload (`input.json`):**
```json
{
  "Top Ticket & Search Logs": "<Top 30 repetitive support questions and failed H>",
  "User Roles & Workflows": "<Primary personas (Admins, End Users, Developers)>",
  "Product UI & Release Schedule": "<Current screenshots/flows and upcoming UI change>",
  "Help Center Platform": "<CMS capabilities (categories, tags, SEO slugs, f>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Audit Ticket Volume and Zero-Result Searches
  - Rank the top 30 repetitive P4 support tickets by monthly volume and handle time.
  - Export Help Center search logs to identify high-frequency queries returning zero or unhelpful results.

### Step 2: Design a Shallow, Task-Oriented Taxonomy
  - Limit top-level categories to 5-7 intuitive buckets (e.g., Getting Started, Account & Billing, Integrations, Troubleshooting).
  - Keep navigation depth <= 3 clicks from homepage to any article.

### Step 3: Write Scannable, Action-First Articles
  - Use clear verb-first titles ('How to Connect Slack Notifications') and include exact error text for troubleshooting pages.
  - Structure articles with: Prerequisites -> Numbered Steps -> Expected Result -> Common Errors; keep paragraphs <= 3 lines.

### Step 4: Embed Help In-App and Measure Deflection
  - Surface contextual Help Center links inside product settings, error banners, and the ticket submission form.
  - Track article helpfulness votes ('Yes/No'), search-to-ticket rate, and ticket deflection volume.

### Step 5: Maintain Freshness via Release & KCS Workflows
  - Require doc review as part of the product release checklist before UI-changing features ship.
  - Flag any article with <70% helpfulness score or >6 months since review for immediate refresh.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- 3-Click Rule: Any user should reach their target article within <= 3 clicks or 1 search query.
- Deflection Rate = (Self-Service Sessions Without Subsequent Ticket) / Total Help Center Sessions.
- Article Freshness SLA: Audit top 20% highest-traffic articles quarterly and update on every UI release.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Naming categories after internal microservices or team names that customers do not recognize.
- [!] Writing 2,000-word walls of text without numbered steps, callouts, or annotated screenshots.
- [!] Letting screenshots rot for 2 years after a UI redesign, destroying user trust in the docs.

### Verification Checklist
- [ ] Help Center information architecture (5-7 categories, <= 3 levels deep).
- [ ] Standardized How-To and Troubleshooting article templates.
- [ ] Top 30 high-volume ticket-to-article backlog prioritized by deflection ROI.
- [ ] Monthly Help Center analytics review (Zero-result searches, helpfulness %, deflection rate).

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/sal-help-center-self-service-docs.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\sal-help-center-self-service-docs` (Windows) or `~/.gemini/config/plugins/sal-help-center-self-service-docs` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/sal-help-center-self-service-docs/` into `.agents/skills/sal-help-center-self-service-docs` or `.claude/skills/sal-help-center-self-service-docs`.

### Repository Layout / Cấu trúc tệp
```text
sal-help-center-self-service-docs/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/sal-help-center-self-service-docs/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).

#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
  "id": "371",
  "slug": "sal-help-center-self-service-docs",
  "title": "Structuring Searchable Help Centers That Deflect Repetitive Tickets",
  "description": "Architects self-service Help Centers with task-oriented taxonomy, search-optimized titles, scannable formatting, and continuous deflection analytics to reduce repetitive support tickets.",
  "category": "Sales, CRM & Customer Success",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Top Ticket & Search Logs",
      "detail": "Top 30 repetitive support questions and failed Help Center search queries (zero-result searches)."
    },
    {
      "field": "User Roles & Workflows",
      "detail": "Primary personas (Admins, End Users, Developers) and their core tasks."
    },
    {
      "field": "Product UI & Release Schedule",
      "detail": "Current screenshots/flows and upcoming UI changes requiring doc updates."
    },
    {
      "field": "Help Center Platform",
      "detail": "CMS capabilities (categories, tags, SEO slugs, feedback widgets, in-app widget)."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Audit Ticket Volume and Zero-Result Searches",
      "actions": [
        "Rank the top 30 repetitive P4 support tickets by monthly volume and handle time.",
        "Export Help Center search logs to identify high-frequency queries returning zero or unhelpful results."
      ]
    },
    {
      "stepTitle": "Design a Shallow, Task-Oriented Taxonomy",
      "actions": [
        "Limit top-level categories to 5-7 intuitive buckets (e.g., Getting Started, Account & Billing, Integrations, Troubleshooting).",
        "Keep navigation depth <= 3 clicks from homepage to any article."
      ]
    },
    {
      "stepTitle": "Write Scannable, Action-First Articles",
      "actions": [
        "Use clear verb-first titles ('How to Connect Slack Notifications') and include exact error text for troubleshooting pages.",
        "Structure articles with: Prerequisites -> Numbered Steps -> Expected Result -> Common Errors; keep paragraphs <= 3 lines."
      ]
    },
    {
      "stepTitle": "Embed Help In-App and Measure Deflection",
      "actions": [
        "Surface contextual Help Center links inside product settings, error banners, and the ticket submission form.",
        "Track article helpfulness votes ('Yes/No'), search-to-ticket rate, and ticket deflection volume."
      ]
    },
    {
      "stepTitle": "Maintain Freshness via Release & KCS Workflows",
      "actions": [
        "Require doc review as part of the product release checklist before UI-changing features ship.",
        "Flag any article with <70% helpfulness score or >6 months since review for immediate refresh."
      ]
    }
  ],
  "rules": [
    "3-Click Rule: Any user should reach their target article within <= 3 clicks or 1 search query.",
    "Deflection Rate = (Self-Service Sessions Without Subsequent Ticket) / Total Help Center Sessions.",
    "Article Freshness SLA: Audit top 20% highest-traffic articles quarterly and update on every UI release."
  ],
  "pitfalls": [
    "Naming categories after internal microservices or team names that customers do not recognize.",
    "Writing 2,000-word walls of text without numbered steps, callouts, or annotated screenshots.",
    "Letting screenshots rot for 2 years after a UI redesign, destroying user trust in the docs."
  ],
  "checklist": [
    "Help Center information architecture (5-7 categories, <= 3 levels deep).",
    "Standardized How-To and Troubleshooting article templates.",
    "Top 30 high-volume ticket-to-article backlog prioritized by deflection ROI.",
    "Monthly Help Center analytics review (Zero-result searches, helpfulness %, deflection rate)."
  ]
};

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };

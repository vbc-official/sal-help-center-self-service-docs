import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}

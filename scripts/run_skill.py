#!/usr/bin/env python3
"""Python runner and input validator for sal-help-center-self-service-docs."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def export_markdown_report(payload: Dict[str, Any], out_path: Path) -> None:
    """Write a complete Markdown audit and checklist report to disk."""
    validation = validate_payload(payload)
    sections = [
        render_runbook(payload),
        "",
        "## Readiness Assessment",
        f"- Ready: {validation['ready']}",
        f"- Readiness Score: {validation['readinessPercent']}%",
        f"- Missing Fields: {', '.join(validation['missingFields']) or 'None'}",
        "",
        "## Key Rules & Guardrails",
    ]
    for rule in SKILL_SPEC["rules"]:
        sections.append(f"- {rule}")
    sections.append("")
    sections.append("## Common Pitfalls")
    for pitfall in SKILL_SPEC["pitfalls"]:
        sections.append(f"- {pitfall}")
    out_path.write_text("\n".join(sections) + "\n", encoding="utf-8")


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())

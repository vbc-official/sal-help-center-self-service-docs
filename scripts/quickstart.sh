#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="371"
SKILL_SLUG="sal-help-center-self-service-docs"
REPO_URL="https://github.com/vbc-official/sal-help-center-self-service-docs.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Top Ticket & Search Logs" "Top 30 repetitive support questions and failed Help Center search queries (zero-result searches)."
  printf '  - %s: %s\n' "User Roles & Workflows" "Primary personas (Admins, End Users, Developers) and their core tasks."
  printf '  - %s: %s\n' "Product UI & Release Schedule" "Current screenshots/flows and upcoming UI changes requiring doc updates."
  printf '  - %s: %s\n' "Help Center Platform" "CMS capabilities (categories, tags, SEO slugs, feedback widgets, in-app widget)."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Help Center information architecture (5-7 categories, <= 3 levels deep)."
  printf '%s\n' "2. [ ] Standardized How-To and Troubleshooting article templates."
  printf '%s\n' "3. [ ] Top 30 high-volume ticket-to-article backlog prioritized by deflection ROI."
  printf '%s\n' "4. [ ] Monthly Help Center analytics review (Zero-result searches, helpfulness %, deflection rate)."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac

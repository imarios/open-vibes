# open-vibes

[![checks](https://github.com/imarios/open-vibes/actions/workflows/checks.yml/badge.svg)](https://github.com/imarios/open-vibes/actions/workflows/checks.yml)
[![latest tag](https://img.shields.io/github/v/tag/imarios/open-vibes)](https://github.com/imarios/open-vibes/tags)
[![license](https://img.shields.io/github/license/imarios/open-vibes)](LICENSE)
[![last commit](https://img.shields.io/github/last-commit/imarios/open-vibes)](https://github.com/imarios/open-vibes/commits/main)
[![skills](https://img.shields.io/endpoint?url=https://raw.githubusercontent.com/imarios/open-vibes/main/.github/badges/skills.json)](#skills)

Open-source agent skills for software development, operations, and cybersecurity.

## Skills

### Programming

General and language-specific coding standards.

| Skill | Version | Description |
|-------|---------|-------------|
| [general-coding](skills/general-coding/) | 1.0.0 | Cross-language development principles. Covers TDD workflows, clean code, test hygiene, code review, Makefile patterns, and configuration strategy. |
| [python-coding](skills/python-coding/) | 1.0.0 | Python development standards. Covers Poetry dependency management, PEP 8 style, pytest testing patterns, type hints with mypy, and asyncio. |
| [pyspark-coding](skills/pyspark-coding/) | 1.0.0 | PySpark best practices for manageability, testability, and performance. Covers DataFrame patterns, caching strategies, testing approaches, and deployment configs. |
| [fastapi-coding](skills/fastapi-coding/) | 1.0.0 | FastAPI development standards. Covers project structure, Pydantic routing/validation, async SQLAlchemy, dependency injection, security, and pytest patterns. |
| [rest-api](skills/rest-api/) | 1.0.0 | REST API design patterns. Covers URL structure, multi-tenancy, control/data plane separation, request/response formats, HTTP methods, authorization, and testing. |
| [typescript-coding](skills/typescript-coding/) | 1.0.0 | TypeScript and Node.js development standards. Covers pnpm, ESM modules, strict tsconfig, Vitest testing, Zod validation, CLI tools, and async patterns. |
| [frontend-coding](skills/frontend-coding/) | 1.1.0 | React, Tailwind CSS, and React Testing Library patterns. Covers component design, responsive layout, error handling, and file naming conventions. |

### Development Process

How a project is planned, built, and closed out.

| Skill | Version | Description |
|-------|---------|-------------|
| [development-methodology](skills/development-methodology/) | 4.4.0 | Phase- and cycle-driven delivery with TDD. Covers PLAN.md planning, development cycles 010–100, PatchMode for scoped fixes, FlashMode and LightningMode for autonomous runs, and a mechanical phase-done check. |

### Analysis and Reporting

Turning measurements and data into reports people read.

| Skill | Version | Description |
|-------|---------|-------------|
| [report-builder](skills/report-builder/) | 0.1.0 | Reports that explain an analysis or measurement. Plain title, spoiler-first summary with 1–3 key numbers, a headline chart, question-led sections, collapsed details, and tabs for per-setup results. HTML by default. |
| [explainer-builder](skills/explainer-builder/) | 0.1.1 | Interactive visual explainers: one page where the reader changes things and watches how a rule, process, or decision responds. Includes a starter page and a checker for broken layouts and walls of text. |

### Operational

Infrastructure, containers, and deployment tooling.

| Skill | Version | Description |
|-------|---------|-------------|
| [docker-dev](skills/docker-dev/) | 1.0.0 | Docker and Docker Compose for local development. Covers dev-focused Dockerfiles, live reload, volume mounting, dependency caching, and multi-service orchestration. |
| [kubernetes](skills/kubernetes/) | 1.0.0 | Kubernetes workflows: manifests, Helm, kubectl, k9s, Kustomize, local dev, EKS operations, observability (OTEL/Grafana LGTM), security, and networking. |
| [splunk-skill](skills/splunk-skill/) | 1.0.0 | Splunk and SPL: cheat sheet, common pitfalls and workflows, tstats and acceleration, CIM data models, performance monitoring, security apps (InfoSec/SSE), and metrics. |
| [terraform-security-review](skills/terraform-security-review/) | 0.1.0 | Terraform/OpenTofu security review across the lifecycle: Trivy/Checkov/KICS static analysis, OPA/Sentinel policy-as-code, secrets/drift detection, OIDC hardening, CI/CD gates. |

### Cybersecurity

SOC analysis, detection engineering, and security data schemas.

| Skill | Version | Description |
|-------|---------|-------------|
| [cybersecurity-analyst](skills/cybersecurity-analyst/) | 0.2.0 | SOC analyst workflows: SIEM alert triage, malware/phishing/brute-force/web-attack investigation, log and network traffic analysis, threat intelligence enrichment. |
| [ocsf-detection-finding](skills/ocsf-detection-finding/) | 0.1.0 | Parse, validate, and map OCSF Detection Finding events (Class 2004 v1.8.0). Covers attributes, finding_info, MITRE ATT&CK mappings, observables/evidence, and profiles. |

## Commands

Slash commands. `development-methodology` uses the hypothesis commands to automate its code-hardening review; they also work on their own.

| Command | Version | Description |
|---------|---------|-------------|
| [hypothesis](commands/hypothesis.md) | 1.0.1 | Form four concrete hypotheses about the latest change and verify each by tracing the code, in parallel subagents. |
| [code-refinement-with-hypothesis](commands/code-refinement-with-hypothesis.md) | 1.0.1 | Loop `/hypothesis` and fix what it confirms until a round comes back clean. |
| [plain-talk](commands/plain-talk.md) | 1.0.0 | Switch explanations to a conversational style: short messages, plain words, examples first, one idea at a time. |
| [explain-visually](commands/explain-visually.md) | 1.0.0 | Redraw the last response as a simple diagram (flow, comparison, decision tree, before/after) to make the current state or decision easy to see. |
| [explain-progress](commands/explain-progress.md) | 1.0.0 | Re-orient on a session: the goal, a progress bar, each step's status with evidence, what's been learned, and what's next. |
| [explain-simply](commands/explain-simply.md) | 1.0.0 | Boil the last response down to the one point that must not be missed, in 2–3 plain, jargon-free sentences. |
| [session-close-check](commands/session-close-check.md) | 1.0.0 | Check whether an agentic session can end safely: no unsaved work, running processes, child sessions in flight, or follow-ups left unfiled. |
| [session-report](commands/session-report.md) | 1.0.0 | Summarize a child session's conclusions as a short, evidence-backed report and send it to the parent session. |
| [session-delegate](commands/session-delegate.md) | 1.0.0 | Hand a task to a new nested session with a self-contained brief, and make the parent track it until the result is verified. |

## Installation

Copy a skill directory into your project's `.claude/skills/` directory, or use [skilltree](https://github.com/imarios/skilltree) to install them.

```bash
# Register as a registry, then add by name
skilltree registry add github.com/imarios/open-vibes --name open-vibes
skilltree add general-coding

# Or add directly without registering
skilltree add general-coding --repo github.com/imarios/open-vibes --path skills/general-coding

# Commands install the same way
skilltree add hypothesis --repo github.com/imarios/open-vibes --path commands/hypothesis.md --type command

# Manual installation
cp -r skills/general-coding /path/to/your-project/.claude/skills/
cp commands/hypothesis.md /path/to/your-project/.claude/commands/
```

## Structure

Each skill follows the same layout:

```
skills/<name>/
  SKILL.md              # Skill definition with metadata and routing table
  references/           # Detailed reference documents loaded on demand
    *.md
  assets/               # Optional: templates the skill tells the agent to copy
  scripts/              # Optional: executable helpers, with their tests

commands/
  <name>.md             # Slash command with frontmatter
```

## License

MIT

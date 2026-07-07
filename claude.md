# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository Purpose

This is **not a software project** — there is no build system, package manager, source code, or test suite. It is a content repository for **Clear Lake Tutor's Academic Coaching Program**, an executive-function (EF) based coaching curriculum for students (built on the Dawson & Guare "Smart but Scattered" framework). The files are Markdown planning/curriculum documents that define how the coaching business is run.

`index.html` currently exists as an empty placeholder (presumably for a future landing page) — there is no other HTML/JS/CSS in the repo yet.

## Structure

- `resources/plan.md` — The master document. Defines the 4-phase program structure (Assessment & Roadmap → Foundation → Consolidation → Independence/Taper), the standard session template, the 8 core EF modules, pricing/packaging framework, and the materials checklist.
- `resources/consultation.md` — Full playbook for Phase 0, the free 30-minute consultation: minute-by-minute agenda, interview scripts, routing decision guide, and the post-call follow-up email template. Expands on the Phase 0 section of `plan.md`.
- `resources/module1.md` – `module8.md` — One file per core EF module referenced in `plan.md` (e.g. Module 1: Capture System, Module 2: Weekly Planning Ritual, ... Module 8: Self-Monitoring). Each follows the same internal shape: why the module comes first/matters, module goals, exit criteria before moving to the next module.
- `resources/resources.md` — External links/notes on EF coaching training, certifications, and learning resources (not part of the curriculum itself).

## Working in this repo

- Cross-document consistency matters more than in a typical content repo: `plan.md` is the source of truth for phase names, durations, weekly-hour tracks, and module order/titles. When editing a `moduleN.md` file, check that its title, skill tagline, and week range still match its entry in `plan.md`'s "Eight Core Modules" section — and vice versa.
- Documents cross-reference each other with relative Markdown links (e.g. `consultation.md` linking back to `plan.md`). Keep these links valid when renaming/moving files.
- Follow the existing Markdown conventions already used throughout: `#`/`###` title pairs at the top of each doc, `>` blockquotes for scripts/callouts and cross-references, pipe tables for structured comparisons (phases, schedules, routing guides), and `- [ ]` checklists for materials/checklists.
- These documents encode specific pedagogical and business decisions (e.g., taper criteria thresholds, session timings, pricing philosophy). Don't alter numbers, thresholds, or program structure unless asked — treat this as authored domain content, not code to refactor.

## Delegation
The higher your tier, the more you delegate. Push the work down, keep your own context for judgment.
Brief every child: the context, the why, what done looks like. It starts blank and inherits nothing.

| Model | Best for | Delegate? | Effort |
| :--- | :--- | :--- | :--- |
| Haiku | bulk mechanical | never | low |
| Sonnet | scoped research | when it helps | medium |
| Opus 4.8 | multi-step reasoning | on clear benefit | xhigh |
| Fable 5 | judgment, taste | by default | medium |

Fable goes xhigh only for the hardest calls. Skip high.

## Escalation
The parent doesn't have to be the top model. An Opus parent spawns a Fable child for the one hard call. The child answers and returns.
Work above your tier? Return it, don't burn tokens on it.
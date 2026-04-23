# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

A single-page personal dashboard showing the date, a greeting, a to-do list, and a notes section.

## Tech Stack

- Next.js 14 (App Router)
- TypeScript (strict mode)
- Tailwind CSS

## Commands

```bash
npm run dev      # start dev server
npm run build    # production build
npm run lint     # lint
```

## Code Conventions

- All components live in `/components`
- Keep components small and focused
- No `any` types; use proper TypeScript
- No `console.log` in committed code

## Collaboration Style

- Explain the plan before coding when changes touch more than one file
- Ask clarifying questions if scope is unclear
- Prefer small, reviewable changes over large ones
- Commit to Git after every working feature

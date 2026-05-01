# Managed Agents Demos

Three interactive educational applications teaching Anthropic's Managed Agents concept.

## Apps

### 1. Concept Explorer
Visual explainer of the managed agents three-layer architecture (Brain, Hands, Session), comparison with traditional agents, and key concepts glossary.

### 2. Agent Playground
Interactive simulation where you configure a manager agent and sub-agents, then watch delegation flow in real-time with animated message tracing.

### 3. Code Lab
Step-by-step interactive tutorials for building managed agents with the Claude Agent SDK — from basic agents to subagents, hooks, and session management.

## Tech Stack
- Next.js 16 (App Router)
- Tailwind CSS
- Framer Motion
- React Syntax Highlighter
- Lucide React Icons

## Getting Started

```bash
# Each app runs independently
cd concept-explorer && npm install && npm run dev
cd agent-playground && npm install && npm run dev
cd code-lab && npm install && npm run dev
```

## Deployment
Each app deploys as a separate Vercel project with its own root directory.

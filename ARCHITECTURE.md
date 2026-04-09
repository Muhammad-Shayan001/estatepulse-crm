# EstatePulse CRM — Architecture Documentation

## Overview
EstatePulse CRM is a specialized internal workspace for modern real estate agents and brokerages. It manages lead pipelines, client communications, property inventories, scheduled tours, and revenue analytics, backed by server-side Gemini AI for lead qualification and automated email generation.

---

## Design System & Palette
- **Background Canvas**: Cool Gray (`#F5F6F8`)
- **Card & Surface**: Pure White (`#FFFFFF`) with subtle 1px border (`#E5E7EB`)
- **Primary Text**: Deep Slate (`#1F2937`) with strict typographic hierarchy
- **Brand Accent**: Amber (`#F59E0B` / `#D97706` / `#78350F`)
- **Typography**: Plus Jakarta Sans (Google Fonts)
- **Icons**: Lucide React (`strokeWidth={2}`)

---

## Technical Stack & Architecture

### Frontend
- **Framework**: React 19 + TypeScript
- **Styling**: Tailwind CSS v4
- **State Management**: Zustand with `persist` middleware for persistent offline-first client storage
- **UI Components**: Custom high-density, accessible real estate UI components (Kanban Board, Status Table, Property Inventory, Analytics Dashboard, Client Detail Slide-Over, AI Copilot Drawer)

### Backend Service & Gemini Integration
- **Server**: Express.js running on Port 3000
- **AI Engine**: `@google/genai` TypeScript SDK (using `gemini-2.5-flash`)
- **Endpoints**:
  - `POST /api/ai/qualify-lead`: Analyzes client budget, timeline, preferences, and past logs to compute intent score (0-100), sentiment, and key talking points.
  - `POST /api/ai/draft-email`: Drafts personalized, persuasive follow-up emails tailored to client preferred neighborhoods and budget parameters.

---

## Dependency Audit & Purpose Table

| Dependency | Version | Purpose & Usage Area |
| --- | --- | --- |
| `react` | `^19.0.1` | Core UI render engine |
| `express` | `^4.21.2` | Full-stack server hosting API proxies & static bundles |
| `@google/genai` | `^2.4.0` | Official Google Gemini AI SDK for server-side lead analysis |
| `zustand` | `^5.0.0` | Centralized application state & local persistence |
| `lucide-react` | `^0.546.0` | Modern, consistent icon system |
| `dotenv` | `^17.2.3` | Server environment variable management |
| `tailwindcss` | `^4.1.14` | Utility-first CSS styling framework |
| `tsx` | `^4.21.0` | Native TypeScript execution engine for server script |
| `esbuild` | `^0.25.0` | Fast server bundling for production deployment |

---

## Core Features
1. **Interactive Kanban Pipeline**: Drag/select stage transitions across *New*, *Contacted*, *Touring*, and *Closed*.
2. **Status Table Directory**: Dense tabular view with multi-select, search, and quick stage updates.
3. **Property Inventory & Matching**: Manage active listings and attach/match properties directly to buyer profiles.
4. **Client Detail Slide-Over**: Deep timeline logging for phone calls, emails, meetings, and scheduled walkthroughs.
5. **AI Copilot Drawer**: Instant AI lead qualification, intent scoring, and email draft generation.
6. **Analytics Dashboard**: Gross volume forecast, 3% commission projections, and stage volume breakdowns.

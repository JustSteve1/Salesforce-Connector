# Analytics Dashboard

A polished admin analytics dashboard built with React, Vite, TypeScript, Tailwind CSS, and Recharts.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Scripts

| Command           | Description              |
| ----------------- | ------------------------ |
| `npm run dev`     | Start development server |
| `npm run build`   | Production build         |
| `npm run preview` | Preview production build |

## Features

- **Sidebar navigation** — dark slate sidebar with responsive mobile collapse and overlay
- **Header** — search bar (mobile expandable), notifications bell, user avatar
- **KPI stat cards** — Total Revenue, Active Users, Conversion Rate, Avg Order Value with +/- trend badges
- **Charts**
  - Dual area chart for monthly revenue and visitor trends
  - Horizontal bar chart for sales by category
  - Donut chart for traffic source distribution
- **Top products table** with category tags and trend indicators
- **Recent activity feed** with gradient avatars
- Realistic mock data — no backend required

## Design

Slate/zinc dark sidebar with clean white content cards, indigo accent color, Inter typography, and subtle hover/entry animations.

## Tech Stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS 4
- Recharts
- Lucide React icons

## Project Structure

```
src/
├── components/
│   ├── dashboard/     # Charts, stat cards, table, activity feed
│   ├── layout/        # Sidebar, header, dashboard shell
│   └── ui/            # Shared UI primitives (Card)
├── data/
│   └── mockData.ts    # Sample metrics and chart data
├── App.tsx
├── main.tsx
└── index.css
```

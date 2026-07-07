# Deploy to Salesforce

The analytics dashboard is packaged as a **Lightning Web Component (LWC)** at `salesforce/`. It mirrors the React dashboard: KPI cards, revenue chart, category bars, traffic donut, top products table, and activity feed — all with mock data.

## Prerequisites

- [Salesforce CLI](https://developer.salesforce.com/tools/salesforcecli) (`sf`)
- A Salesforce org (Developer Edition, sandbox, or production)
- Permission to deploy metadata and customize Lightning pages

## 1. Authenticate

**Developer / production org:**

```bash
sf org login web --alias analytics-dev
```

**Sandbox:**

```bash
sf org login web --alias analytics-sandbox --instance-url https://test.salesforce.com
```

Verify:

```bash
sf org list
```

## 2. Deploy

From the project root:

```bash
cd ~/Projects/analytics-dashboard/salesforce
./deploy-sandbox.sh analytics-sandbox
```

Or manually:

```bash
sf project deploy start --source-dir force-app --target-org analytics-sandbox
```

This deploys:

- `analyticsDashboard` LWC (full dashboard UI)
- `Analytics_Dashboard` Lightning App Page
- `Analytics Dashboard` custom tab

## 3. Open the dashboard

After deploy, add the tab to your app:

1. **Setup → Tabs** → find **Analytics Dashboard** → add to your app(s)
2. App Launcher → search **Analytics Dashboard**

Or open directly:

```bash
sf org open --target-org analytics-sandbox --path "/lightning/n/Analytics_Dashboard"
```

### Alternative: Lightning App Builder

1. **Setup → Lightning App Builder**
2. Edit an App Page or Home Page
3. Drag **Analytics Dashboard** from custom components onto the page
4. Save and **Activate**

## 4. Optional: scratch org

```bash
cd ~/Projects/analytics-dashboard/salesforce
sf org create scratch --definition-file config/project-scratch-def.json --alias analytics-scratch --set-default
sf project deploy start --source-dir force-app
sf org open
```

## Project layout

```
salesforce/
├── sfdx-project.json
├── config/project-scratch-def.json
└── force-app/main/default/lwc/analyticsDashboard/
    ├── analyticsDashboard.html
    ├── analyticsDashboard.js
    ├── analyticsDashboard.css
    └── analyticsDashboard.js-meta.xml
```

## Notes

- Data is static mock data in `analyticsDashboard.js` — wire to Apex or CRM Analytics for live metrics later.
- Sidebar nav items are visual only; only Overview content is implemented.
- The React app in the repo root remains the standalone web version; the LWC is the Salesforce-native port.

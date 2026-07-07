#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"

ORG_ALIAS="${1:-analytics-sandbox}"

echo "→ Deploying to org: $ORG_ALIAS"
sf project deploy start \
  --source-dir force-app \
  --target-org "$ORG_ALIAS" \
  --wait 10

echo ""
echo "✓ Deploy complete."
echo ""
echo "Next steps in Salesforce:"
echo "  1. Setup → Tabs → activate 'Analytics Dashboard' for your apps"
echo "  2. Or App Launcher → search 'Analytics Dashboard'"
echo ""
echo "Open org:"
sf org open --target-org "$ORG_ALIAS" --path "/lightning/n/Analytics_Dashboard"

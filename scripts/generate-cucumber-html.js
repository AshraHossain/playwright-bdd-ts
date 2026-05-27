const fs = require('fs');
const path = require('path');

const reportDir = path.resolve('reports');
const jsonPath = path.join(reportDir, 'cucumber-report.json');
const htmlPath = path.join(reportDir, 'cucumber-report.html');

if (!fs.existsSync(jsonPath)) {
  console.error(`Missing report JSON at ${jsonPath}`);
  process.exit(1);
}

const report = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'));

const rows = [];
for (const feature of report) {
  const featureName = feature.name || 'Unnamed feature';
  const scenarios = feature.elements || [];
  for (const scenario of scenarios) {
    const name = scenario.name || 'Unnamed scenario';
    const steps = scenario.steps || [];
    const failedStep = steps.find((s) => s.result?.status === 'failed');
    const status = failedStep ? 'failed' : 'passed';
    const error = failedStep?.result?.error_message || '';
    rows.push({ featureName, name, status, error });
  }
}

const passed = rows.filter((r) => r.status === 'passed').length;
const failed = rows.filter((r) => r.status === 'failed').length;

const escapeHtml = (input) => String(input)
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/\"/g, '&quot;')
  .replace(/'/g, '&#039;');

const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Cucumber Report</title>
  <style>
    body { font-family: Segoe UI, sans-serif; margin: 24px; }
    h1 { margin-bottom: 8px; }
    .summary { margin-bottom: 16px; }
    table { border-collapse: collapse; width: 100%; }
    th, td { border: 1px solid #ddd; padding: 8px; vertical-align: top; }
    th { background: #f4f4f4; text-align: left; }
    .passed { color: #107c10; font-weight: 600; }
    .failed { color: #a80000; font-weight: 600; }
    pre { white-space: pre-wrap; margin: 0; }
  </style>
</head>
<body>
  <h1>Cucumber Report</h1>
  <div class="summary">Passed: <strong>${passed}</strong> | Failed: <strong>${failed}</strong></div>
  <table>
    <thead>
      <tr>
        <th>Feature</th>
        <th>Scenario</th>
        <th>Status</th>
        <th>Error</th>
      </tr>
    </thead>
    <tbody>
      ${rows.map((r) => `<tr>
        <td>${escapeHtml(r.featureName)}</td>
        <td>${escapeHtml(r.name)}</td>
        <td class="${r.status}">${escapeHtml(r.status)}</td>
        <td><pre>${escapeHtml(r.error)}</pre></td>
      </tr>`).join('')}
    </tbody>
  </table>
</body>
</html>`;

if (!fs.existsSync(reportDir)) {
  fs.mkdirSync(reportDir, { recursive: true });
}

fs.writeFileSync(htmlPath, html, 'utf-8');
console.log(`Generated ${htmlPath}`);

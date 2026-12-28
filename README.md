# Guardian-OR

A dashboard for tracking hand hygiene compliance in operating rooms: who entered, when, and whether they cleaned their hands.

> **Status: UI prototype.** The dashboard runs on generated sample data. The Firebase code is written but not connected to the screens yet.

## Architecture

```mermaid
flowchart TB
    subgraph APP["React dashboard (dashboard-ui)"]
        MOCK["Generated sample data<br/>50 cases, 5 rooms"] --> DASH["Dashboard page"]
        DASH --> KPI["Compliance summary cards"]
        DASH --> TABS["Overview, case details<br/>and room analysis tabs"]
        DASH --> PDF["PDF report export"]
        HOOKS["useEvents and logEvent<br/>written, not used yet"]
    end
    HOOKS -.->|"planned data source"| DASH
    HOOKS <-.-> FS[("Cloud Firestore<br/>events collection")]

    classDef own fill:#dbeafe,stroke:#2563eb,color:#0f172a
    classDef other fill:#f1f5f9,stroke:#64748b,color:#0f172a
    class DASH,KPI,TABS,PDF,HOOKS own
    class MOCK,FS other
    style APP fill:transparent,stroke:#2563eb
```

Solid lines work today. Dotted lines are the planned live connection.

## What it shows

- Overall compliance against a 95% target, plus total, compliant, and non-compliant entries
- A compliance trend chart and a room-by-room comparison
- Case details with an entry log: role, time, and whether hand hygiene was done
- A downloadable PDF report

## Run it

```bash
cd dashboard-ui
npm install
npm start
```

Then open `http://localhost:3000`.

## Built with

React 19, Material UI, Recharts, Firebase (Firestore), jsPDF, and html2canvas.

## Next steps

- Feed the dashboard from Firestore with `useEvents`
- Fill in the Trends tab, which is a placeholder
- Connect a real source of entry events

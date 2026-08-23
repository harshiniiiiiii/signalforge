# SignalForge

SignalForge is a competitor intelligence engine designed to turn public competitor website updates into structured, actionable strategic signals. Built as an MVP for the Scrape-Verse Hackathon, it continuously monitors changes in pricing, products, features, changelogs, and blog posts to help businesses respond instantly to market moves.

## Problem

In high-velocity markets, competitors are constantly adjusting pricing tables, shipping new capabilities, modifying feature lists, and releasing updates. Manually scanning and tracking these changes across dozens of pages is slow, error-prone, and misses key context, leaving teams reactive instead of proactive.

## Solution

SignalForge automates public intelligence collection. By leveraging **Bright Data Scraper Studio**, it periodically extracts the HTML structure of competitor pages, parses them into predictable JSON structures, computes delta differences from prior snapshots, and automatically compiles these differences into categorized alerts, strategic interpretations, and recommended responses.

## Architecture

```
Public Competitor Websites (Linear, Vercel, Notion)
        │
        ▼ (Targeted Web Scraping via Bright Data Collectors)
Bright Data Scraper Studio
        │
        ▼ (Structured Output Delivery)
Structured JSON Payloads
        │
        ▼ (Snapshot Analysis)
SignalForge Engine (Snapshot Comparison & Delta Detection)
        │
        ▼ (AI-Generated Analysis)
Strategic Interpretations & Recommended Actions
        │
        ▼ (Dynamic Dashboard)
SignalForge Competitive Signals Dashboard
```

## Bright Data Usage

SignalForge is built to interface directly with **Bright Data Scraper Studio** (using the Scraper Studio Collector API):
1. **Target Identification**: When a scan is initiated, the engine identifies the URLs to monitor (pricing pages, product documentation, changelogs, etc.).
2. **Collector Triggering**: SignalForge makes an authorized POST request to `https://api.brightdata.com/dca/trigger?collector={COLLECTOR_ID}&queue=1` passing the target URL list.
3. **Selector Optimization**: Scraper Studio utilizes its built-in browser rendering and adaptive CSS selectors to scrape content even if the underlying HTML classes drift.
4. **Structured JSON Output**: The collector returns a clean structured payload containing the page title, target selectors content, and timestamps.
5. **Snapshot Delta Identification**: SignalForge compares this scraped output with previous local snapshots stored in `localStorage` to detect changes and output warnings (e.g. pricing shifts).

## Environment Variables

To configure your live Bright Data integration, create a `.env` file in the root directory:

```env
VITE_BRIGHTDATA_API_KEY=your_api_token_here
VITE_BRIGHTDATA_COLLECTOR_ID=your_scraper_collector_id_here
```

## Setup & Running Locally

Install the dependencies and start the local development server:

```bash
# Install dependencies
npm install

# Run the development server
npm run dev
```

The application will run at `http://localhost:5173`. Make sure to set `/Users/harshini/.gemini/antigravity-ide/scratch` as the active workspace in your IDE settings if needed.

## Demo Mode

If Bright Data credentials are not configured, the application automatically falls back to **Demo Mode**. It shows a clear notice: `● DEMO SIMULATION (API credentials blank)` and uses realistic pre-configured scraper payloads to demonstrate the product seamlessly.

## Example Structured Output

The scraper outputs structured JSON in the following format:

```json
{
  "company": "Vercel",
  "page_type": "pricing",
  "url": "https://vercel.com/pricing",
  "title": "Vercel Pricing: Compare Plans & Features",
  "content": "Pro plan now $20/month. 100 GB Bandwidth limit. Overage billed at $10 per 50 GB. Added AI Framework setup features.",
  "scraped_at": "2026-08-23T19:34:00Z",
  "changes_detected": true
}
```

## AI Disclosure

This project was built in collaboration with **Antigravity**, Google Deepmind's agentic AI coding assistant. The system generated initial scaffolding and boilerplate, while the final developer reviewed, verified correctness, and finalized the layouts for submission.

---

## 90-Second Demo Script

1. **Open the Dashboard**: The home screen shows a dark premium SaaS overview panel with 3 monitored competitors: *Linear*, *Vercel*, and *Notion*.
2. **Review High-Priority Signals**: Point out the "Competitive Signals" list displaying critical changes like Vercel's new AI infrastructure or Notion's pricing restructure.
3. **Trigger Scan**: Click **"Run Intelligence Scan"** in the top right. Watch the scanning sequence execute real-time animations showing connection status, change extraction, and delta updates.
4. **Inspect Competitor**: Click **"View Intelligence"** on Vercel. Walk through the comparative "Before" and "After" snapshot list showing exactly what pricing or feature text changed.
5. **View Strategic Interpretation**: Scroll to see the AI-derived interpretation and the "Recommended Response" (e.g. *Monitor developer bandwidth sentiment*).
6. **Show Raw Payloads**: Click **Scrape History** in the sidebar to review the structured JSON output returned directly by Bright Data Scraper Studio.
7. **Simulate Drift & Recovery**: Go back to Overview and click **"Simulate Website Change"**. Witness the Scraper Health panel detect a selector drift and adapt automatically via the self-healing simulation.

/**
 * Bright Data Scraper Studio Integration Service
 * 
 * Configured using environment variables:
 * - VITE_BRIGHTDATA_API_KEY: The API token from Bright Data Control Panel.
 * - VITE_BRIGHTDATA_COLLECTOR_ID: The Scraper Studio Collector ID.
 */

export interface ScraperConfig {
  apiKey: string | undefined;
  collectorId: string | undefined;
}

export const getBrightDataConfig = (): ScraperConfig => {
  return {
    apiKey: import.meta.env.VITE_BRIGHTDATA_API_KEY,
    collectorId: import.meta.env.VITE_BRIGHTDATA_COLLECTOR_ID,
  };
};

export interface ScrapeResult {
  source: 'Live Bright Data API' | 'Demo Fallback Data';
  success: boolean;
  timestamp: string;
  data?: any[];
  error?: string;
}

/**
 * Triggers a scrape task on Bright Data Scraper Studio
 * @param urls Array of urls to scan
 */
export async function runBrightDataScraper(urls: string[]): Promise<ScrapeResult> {
  const { apiKey, collectorId } = getBrightDataConfig();
  const timestamp = new Date().toISOString();

  // If credentials are not present, trigger demo fallback
  if (!apiKey || !collectorId) {
    console.warn("SignalForge: Bright Data API credentials missing. Falling back to Demo Mode.");
    // Simulate slight delay for realism
    await new Promise((resolve) => setTimeout(resolve, 3500));
    return {
      source: 'Demo Fallback Data',
      success: true,
      timestamp,
      data: [
        {
          company: 'Vercel',
          page_type: 'product',
          url: 'https://vercel.com/docs/frameworks/ai',
          title: 'Vercel AI Framework Integrations',
          content: 'Added dedicated AI deployment settings, HuggingFace integration, and GPU instances selection profiles.',
          scraped_at: timestamp,
          changes_detected: true
        },
        {
          company: 'Linear',
          page_type: 'changelog',
          url: 'https://linear.app/changelog/2026-enterprise-security',
          title: 'Changelog: Enterprise Security Controls',
          content: 'Added granular IP restrictions, device compliance check status, and administrative audit log exports.',
          scraped_at: timestamp,
          changes_detected: true
        },
        {
          company: 'Notion',
          page_type: 'pricing',
          url: 'https://notion.so/pricing',
          title: 'Notion Workspace Pricing & Plans',
          content: 'Updated Plus tier from $8/user/month to $10/user/month (annual). Strict limitations set on guest block additions.',
          scraped_at: timestamp,
          changes_detected: true
        }
      ]
    };
  }

  try {
    // Standard Bright Data Scraper Studio endpoint format.
    // Documentation: https://help.brightdata.com/hc/en-us/articles/12632549993105-Scraper-Studio-API
    const triggerUrl = `https://api.brightdata.com/dca/trigger?collector=${collectorId}&queue=1`;

    const response = await fetch(triggerUrl, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(urls.map(url => ({ url })))
    });

    if (!response.ok) {
      throw new Error(`Bright Data API request failed with status: ${response.status} ${response.statusText}`);
    }

    const responseData = await response.json();

    return {
      source: 'Live Bright Data API',
      success: true,
      timestamp,
      data: responseData
    };
  } catch (err: any) {
    console.error("Bright Data Scraper Studio API call failed: ", err);
    return {
      source: 'Live Bright Data API',
      success: false,
      timestamp,
      error: err.message || 'Unknown network error'
    };
  }
}

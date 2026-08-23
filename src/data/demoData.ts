export interface Competitor {
  id: string;
  name: string;
  website: string;
  status: 'Healthy' | 'Recovered' | 'Error';
  lastScanned: string;
  changesCount: number;
  description: string;
}

export interface Signal {
  id: string;
  priority: 'HIGH' | 'MEDIUM' | 'LOW';
  companyId: string;
  companyName: string;
  title: string;
  explanation: string;
  sourceType: 'product' | 'pricing' | 'changelog' | 'feature' | 'blog';
  timestamp: string;
  sourceUrl: string;
}

export interface ChangeTimeline {
  id: string;
  companyId: string;
  type: 'product' | 'pricing' | 'changelog' | 'feature' | 'blog';
  title: string;
  before: string;
  after: string;
  sourceUrl: string;
  detectedDate: string;
  confidence: number; // e.g., 98
}

export interface StrategicInterpretation {
  summary: string;
  recommendations: string[];
}

export interface ScrapeLog {
  scanId: string;
  competitorsCount: number;
  pagesCount: number;
  changesCount: number;
  status: 'Completed' | 'Failed';
  timestamp: string;
  rawJsonSample: string;
}

export const demoCompetitors: Competitor[] = [
  {
    id: 'linear',
    name: 'Linear',
    website: 'https://linear.app',
    status: 'Healthy',
    lastScanned: '12 minutes ago',
    changesCount: 4,
    description: 'Issue tracking tool built for high-performance teams.'
  },
  {
    id: 'vercel',
    name: 'Vercel',
    website: 'https://vercel.com',
    status: 'Healthy',
    lastScanned: '12 minutes ago',
    changesCount: 6,
    description: 'Frontend cloud platform for developer workflow and hosting.'
  },
  {
    id: 'notion',
    name: 'Notion',
    website: 'https://notion.so',
    status: 'Healthy',
    lastScanned: '12 minutes ago',
    changesCount: 3,
    description: 'Connected workspace for wiki, docs, and project management.'
  }
];

export const demoSignals: Signal[] = [
  {
    id: 'sig-1',
    priority: 'HIGH',
    companyId: 'vercel',
    companyName: 'Vercel',
    title: 'New AI infrastructure offering detected',
    explanation: 'Vercel added dedicated AI deployment capabilities and GPU integration settings to their developer dashboards, pointing towards a shift into hosted AI infrastructure.',
    sourceType: 'product',
    timestamp: '2 days ago',
    sourceUrl: 'https://vercel.com/docs/frameworks/ai'
  },
  {
    id: 'sig-2',
    priority: 'MEDIUM',
    companyId: 'linear',
    companyName: 'Linear',
    title: 'New enterprise feature announced',
    explanation: 'Linear introduced Advanced Security Controls and SAML/SSO enforcement settings for Enterprise tier plans, moving upmarket.',
    sourceType: 'changelog',
    timestamp: '4 days ago',
    sourceUrl: 'https://linear.app/changelog/2026-enterprise-security'
  },
  {
    id: 'sig-3',
    priority: 'HIGH',
    companyId: 'notion',
    companyName: 'Notion',
    title: 'Pricing structure changed',
    explanation: 'Notion updated their Plus plan pricing by 15% and introduced strict limits on free block generation for guest accounts, driving conversion optimization.',
    sourceType: 'pricing',
    timestamp: '5 days ago',
    sourceUrl: 'https://notion.so/pricing'
  },
  {
    id: 'sig-4',
    priority: 'MEDIUM',
    companyId: 'vercel',
    companyName: 'Vercel',
    title: 'v0 code generation pricing adjustment',
    explanation: 'Vercel updated v0 generation limits. Free tiers now have a fixed monthly allocation of credits, encouraging developer subscriptions.',
    sourceType: 'pricing',
    timestamp: '6 days ago',
    sourceUrl: 'https://v0.dev/pricing'
  }
];

export const demoTimelines: ChangeTimeline[] = [
  // Vercel changes
  {
    id: 'c-ver-1',
    companyId: 'vercel',
    type: 'pricing',
    title: 'Pro Plan pricing restructured',
    before: '$20/user/month with unlimited serverless functions',
    after: '$20/user/month, with 100 GB bandwith allocation limits, excess usage billed at $10/50GB',
    sourceUrl: 'https://vercel.com/pricing',
    detectedDate: '5 days ago',
    confidence: 99
  },
  {
    id: 'c-ver-2',
    companyId: 'vercel',
    type: 'product',
    title: 'Dedicated AI Infrastructure Panel',
    before: 'General deployments tab and serverless options',
    after: 'Added AI Framework configurations, environment profiles for LLMs, and HuggingFace integration',
    sourceUrl: 'https://vercel.com/docs/frameworks/ai',
    detectedDate: '2 days ago',
    confidence: 97
  },
  {
    id: 'c-ver-3',
    companyId: 'vercel',
    type: 'feature',
    title: 'v0 Custom Design Systems Integration',
    before: 'Standard Tailwind component generation',
    after: 'Upload and sync custom design system JSON guidelines to restrict generations to specific company assets',
    sourceUrl: 'https://v0.dev/docs',
    detectedDate: '1 week ago',
    confidence: 95
  },
  {
    id: 'c-ver-4',
    companyId: 'vercel',
    type: 'blog',
    title: 'Strategic investment in Web Dev AI Agents',
    before: 'No explicit content',
    after: 'Vercel CEO blog post outlining the future of autonomous component development and automated deployment cycles.',
    sourceUrl: 'https://vercel.com/blog/future-of-dev-agents',
    detectedDate: '2 weeks ago',
    confidence: 98
  },

  // Linear changes
  {
    id: 'c-lin-1',
    companyId: 'linear',
    type: 'changelog',
    title: 'Advanced Enterprise Security Controls',
    before: 'Basic SAML configurations',
    after: 'Granular IP range restrictions, device trust certification enforcement, and read-only audit log exports.',
    sourceUrl: 'https://linear.app/changelog/2026-enterprise-security',
    detectedDate: '4 days ago',
    confidence: 99
  },
  {
    id: 'c-lin-2',
    companyId: 'linear',
    type: 'product',
    title: 'Linear Asks - Customer support desk integration',
    before: 'Internal issue tracking tickets only',
    after: 'Direct Slack integration to ingest customer queries, tag channels, and automatically prompt triage rules.',
    sourceUrl: 'https://linear.app/features/asks',
    detectedDate: '3 weeks ago',
    confidence: 96
  },

  // Notion changes
  {
    id: 'c-not-1',
    companyId: 'notion',
    type: 'pricing',
    title: 'Plus Plan pricing restructure',
    before: '$8/user/month (annual billing)',
    after: '$10/user/month (annual billing) or $12/user/month (monthly billing)',
    sourceUrl: 'https://notion.so/pricing',
    detectedDate: '5 days ago',
    confidence: 100
  },
  {
    id: 'c-not-2',
    companyId: 'notion',
    type: 'feature',
    title: 'Notion Projects templates & AI-fill variables',
    before: 'Standard template creation',
    after: 'Introduced AI variables that autofill task estimates, assignees, and summaries based on parent document changes',
    sourceUrl: 'https://notion.so/product/projects',
    detectedDate: '1 week ago',
    confidence: 94
  }
];

export const strategicInterpretations: Record<string, StrategicInterpretation> = {
  vercel: {
    summary: 'Vercel appears to be increasing investment in AI infrastructure and automated components. The combination of a new AI product announcement and documentation updates suggests this may be a strategic expansion rather than a one-off feature release. In addition, pricing refinements indicate they are tightening margins on high-bandwidth accounts.',
    recommendations: [
      'Monitor AI infrastructure pricing and positioning over the next 2 weeks.',
      'Evaluate competitor developer sentiment regarding bandwidth-based overage charges.',
      'Explore integrations with local AI engines to counter Vercel\'s SaaS-locked AI environments.'
    ]
  },
  linear: {
    summary: 'Linear is aggressively moving upmarket to capture enterprise share. Features like device trust verification, IP restrictions, and Slack-based triage desks target larger corporate setups that previously found Linear too developer-centric or under-featured compared to Jira.',
    recommendations: [
      'Focus enterprise marketing campaigns on simplicity and ease of migrations.',
      'Investigate pricing models for enterprise-only integrations to stay competitive.',
      'Verify if customer compliance requests (e.g. FedRAMP) are a blocker for current sales pipelines.'
    ]
  },
  notion: {
    summary: 'Notion is optimizing revenue monetization by increasing its base workspace pricing and enforcing limitations on free team trials. They are embedding more AI automation capabilities in docs to justify these price increases.',
    recommendations: [
      'Highlight price differences in comparative workspace marketing materials.',
      'Ensure standard doc-editor templates are robust and do not charge additional premium tags.',
      'Double down on local-first privacy options to differentiate from Notion\'s cloud-heavy AI operations.'
    ]
  }
};

export const scrapeHistory: ScrapeLog[] = [
  {
    scanId: 'Scan #18',
    competitorsCount: 3,
    pagesCount: 27,
    changesCount: 8,
    status: 'Completed',
    timestamp: '12 minutes ago',
    rawJsonSample: JSON.stringify({
      company: 'Vercel',
      page_type: 'pricing',
      url: 'https://vercel.com/pricing',
      title: 'Vercel Pricing: Compare Plans & Features',
      content: 'Pro plan now $20/month. 100 GB Bandwidth limit. Overage billed at $10 per 50 GB. Added AI Framework setup features.',
      scraped_at: '2026-08-23T19:34:00Z',
      changes_detected: true
    }, null, 2)
  },
  {
    scanId: 'Scan #17',
    competitorsCount: 3,
    pagesCount: 26,
    changesCount: 3,
    status: 'Completed',
    timestamp: 'Yesterday',
    rawJsonSample: JSON.stringify({
      company: 'Linear',
      page_type: 'changelog',
      url: 'https://linear.app/changelog/2026-enterprise-security',
      title: 'Changelog: Enterprise Security Controls',
      content: 'Added IP restrictions, read-only audit log exports, and advanced SAML/SSO setup wizards for all corporate clients.',
      scraped_at: '2026-08-22T14:12:00Z',
      changes_detected: true
    }, null, 2)
  },
  {
    scanId: 'Scan #16',
    competitorsCount: 3,
    pagesCount: 26,
    changesCount: 0,
    status: 'Completed',
    timestamp: '3 days ago',
    rawJsonSample: JSON.stringify({
      company: 'Notion',
      page_type: 'blog',
      url: 'https://notion.so/blog',
      title: 'Notion Blog: Workspace News',
      content: 'No major updates detected. Retrying regular checkups.',
      scraped_at: '2026-08-20T11:45:00Z',
      changes_detected: false
    }, null, 2)
  }
];

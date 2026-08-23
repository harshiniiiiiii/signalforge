import { useState } from 'react';
import { 
  LayoutDashboard, 
  Globe, 
  Activity, 
  History, 
  Settings, 
  ChevronRight, 
  RefreshCw, 
  Sparkles, 
  Clock, 
  ExternalLink, 
  ShieldCheck, 
  AlertTriangle,
  Info,
  Database
} from 'lucide-react';
import { 
  demoCompetitors, 
  demoSignals, 
  demoTimelines, 
  strategicInterpretations, 
  scrapeHistory, 
} from './data/demoData';
import type { 
  Competitor, 
  Signal, 
  ChangeTimeline 
} from './data/demoData';
import { runBrightDataScraper } from './services/brightData';

export default function App() {
  const [activeTab, setActiveTab] = useState<'overview' | 'competitors' | 'signals' | 'history' | 'settings'>('overview');
  const [selectedCompetitorId, setSelectedCompetitorId] = useState<string | null>(null);
  
  // App state
  const [competitors, setCompetitors] = useState<Competitor[]>(demoCompetitors);
  const [signals, setSignals] = useState<Signal[]>(demoSignals);
  const [timelines] = useState<ChangeTimeline[]>(demoTimelines);
  const [history, setHistory] = useState(scrapeHistory);
  
  // Settings state (hydrates from localStorage or env)
  const [apiKey, setApiKey] = useState(localStorage.getItem('bd_api_key') || import.meta.env.VITE_BRIGHTDATA_API_KEY || '');
  const [collectorId, setCollectorId] = useState(localStorage.getItem('bd_collector_id') || import.meta.env.VITE_BRIGHTDATA_COLLECTOR_ID || '');
  
  // Scan animation states
  const [isScanning, setIsScanning] = useState(false);
  const [scanStep, setScanStep] = useState(0);
  const [scanSource, setScanSource] = useState<'Demo Fallback Data' | 'Live Bright Data API' | null>(null);
  const [scanTimeAgo, setScanTimeAgo] = useState('12 minutes ago');
  
  // Self healing simulation states
  const [isHealing, setIsHealing] = useState(false);
  const [healingStep, setHealingStep] = useState(0);


  // Sync settings back to localStorage when changed
  const saveSettings = () => {
    localStorage.setItem('bd_api_key', apiKey);
    localStorage.setItem('bd_collector_id', collectorId);
    alert('Bright Data configuration updated! (Stored in local workspace storage)');
  };

  // Triggering the scanning simulation
  const handleRunScan = async () => {
    setIsScanning(true);
    setScanStep(1);

    // Update VITE variables if set in settings page
    // We override temporary env vars for this simulation
    const activeKey = apiKey || import.meta.env.VITE_BRIGHTDATA_API_KEY;
    const activeCollector = collectorId || import.meta.env.VITE_BRIGHTDATA_COLLECTOR_ID;
    console.log("Scan initiated with keys:", { hasKey: !!activeKey, collectorId: activeCollector });
    
    // Step animations
    const steps = [
      "Connecting to Bright Data Scraper Studio...",
      "Analyzing public competitor pages (pricing, changelogs, features)...",
      "Comparing current markup against snapshot records...",
      "Detecting delta changes & structural differences...",
      "Generating competitive signals using custom rules..."
    ];

    for (let i = 1; i <= steps.length; i++) {
      setScanStep(i);
      await new Promise(resolve => setTimeout(resolve, 800));
    }

    // Call the scraper service
    // We pass demo URLs for simulation
    const results = await runBrightDataScraper([
      'https://vercel.com/pricing',
      'https://linear.app/changelog',
      'https://notion.so/pricing'
    ]);

    setScanSource(results.source);
    setIsScanning(false);
    setScanTimeAgo('Just now');

    // Add a new scan log entry
    const newScanId = `Scan #${history.length + 18}`;
    const newLog = {
      scanId: newScanId,
      competitorsCount: 3,
      pagesCount: 27,
      changesCount: results.source === 'Live Bright Data API' ? results.data?.length || 3 : 3,
      status: 'Completed' as const,
      timestamp: 'Just now',
      rawJsonSample: JSON.stringify(results.data ? results.data[0] : {
        company: 'Vercel',
        page_type: 'product',
        url: 'https://vercel.com/docs/frameworks/ai',
        title: 'Vercel AI Framework Integrations',
        content: 'Added dedicated AI deployment settings, HuggingFace integration, and GPU instances selection profiles.',
        scraped_at: new Date().toISOString(),
        changes_detected: true
      }, null, 2)
    };

    setHistory([newLog, ...history]);

    // Add a new random signal to demonstrate dynamic updates
    const newSignal: Signal = {
      id: `sig-${Date.now()}`,
      priority: 'HIGH',
      companyId: 'vercel',
      companyName: 'Vercel',
      title: 'Real-time AI Edge route metrics detected',
      explanation: 'Vercel updated its Edge Middleware pages detailing high-concurrency route caching specifically tailored for OpenAI stream responses.',
      sourceType: 'feature',
      timestamp: 'Just now',
      sourceUrl: 'https://vercel.com/docs/functions/edge-middleware'
    };

    setSignals([newSignal, ...signals]);
  };

  // Simulate self-healing
  const handleSimulateSelfHealing = async () => {
    setIsHealing(true);
    setHealingStep(1);

    // Steps of self-healing simulation
    const steps = [
      "Page structure change detected on Vercel pricing...",
      "Bright Data Scraper Studio adaptation sequence initialized...",
      "Analyzing layout patterns & finding equivalent data fields...",
      "CSS selector tree updated & collector self-healed successfully!"
    ];

    for (let i = 1; i <= steps.length; i++) {
      setHealingStep(i);
      await new Promise(resolve => setTimeout(resolve, 1000));
    }

    // Set company status to 'Recovered'
    setCompetitors(prev => prev.map(comp => {
      if (comp.id === 'vercel') {
        return { ...comp, status: 'Recovered' };
      }
      return comp;
    }));

    setIsHealing(false);
  };

  // Calculated Stats
  const changesCount = competitors.reduce((acc, curr) => acc + curr.changesCount, 0);
  const highPrioritySignals = signals.filter(s => s.priority === 'HIGH').length;

  return (
    <div className="flex h-screen bg-zinc-950 text-zinc-100 overflow-hidden font-sans">
      
      {/* SIDEBAR */}
      <aside className="w-64 border-r border-zinc-800 bg-zinc-900/50 flex flex-col justify-between">
        <div>
          {/* Logo */}
          <div className="p-6 border-b border-zinc-800">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-indigo-600 rounded-lg text-white font-bold animate-pulse-ring">
                <Sparkles className="w-5 h-5 text-indigo-100" />
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-1.5">
                  SignalForge
                </h1>
                <span className="text-[10px] text-zinc-500 font-medium tracking-wide uppercase">
                  Scrape-Verse MVP
                </span>
              </div>
            </div>
            <p className="mt-3 text-xs text-zinc-400 font-normal leading-relaxed">
              Turn competitor websites into actionable intelligence.
            </p>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1">
            <button 
              onClick={() => { setActiveTab('overview'); setSelectedCompetitorId(null); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                activeTab === 'overview' 
                  ? 'bg-zinc-800 text-white' 
                  : 'text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-200'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              Overview
            </button>

            <button 
              onClick={() => { setActiveTab('competitors'); setSelectedCompetitorId(null); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                activeTab === 'competitors' 
                  ? 'bg-zinc-800 text-white' 
                  : 'text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-200'
              }`}
            >
              <Globe className="w-4 h-4" />
              Competitors
            </button>

            <button 
              onClick={() => { setActiveTab('signals'); setSelectedCompetitorId(null); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                activeTab === 'signals' 
                  ? 'bg-zinc-800 text-white' 
                  : 'text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-200'
              }`}
            >
              <Activity className="w-4 h-4" />
              Signals
            </button>

            <button 
              onClick={() => { setActiveTab('history'); setSelectedCompetitorId(null); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                activeTab === 'history' 
                  ? 'bg-zinc-800 text-white' 
                  : 'text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-200'
              }`}
            >
              <History className="w-4 h-4" />
              Scrape History
            </button>

            <button 
              onClick={() => { setActiveTab('settings'); setSelectedCompetitorId(null); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                activeTab === 'settings' 
                  ? 'bg-zinc-800 text-white' 
                  : 'text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-200'
              }`}
            >
              <Settings className="w-4 h-4" />
              Settings
            </button>
          </nav>
        </div>

        {/* Brand/Integration Footer */}
        <div className="p-4 border-t border-zinc-800 bg-zinc-950/40">
          <div className="flex items-center gap-2 mb-2">
            <Database className="w-4.5 h-4.5 text-indigo-500" />
            <span className="text-[11px] font-semibold text-zinc-300">Data Source</span>
          </div>
          <p className="text-[10px] text-zinc-400 leading-tight">
            Powered by <span className="text-indigo-400 font-semibold">Bright Data Scraper Studio</span>. High-reliability public web scraping.
          </p>
          <div className="mt-3 flex items-center justify-between">
            <span className="text-[10px] text-zinc-500">API Status:</span>
            <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-medium ${
              apiKey && collectorId 
                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                : 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20'
            }`}>
              {apiKey && collectorId ? 'Live Configured' : 'Demo Fallback'}
            </span>
          </div>
        </div>
      </aside>

      {/* MAIN CONTAINER */}
      <main className="flex-1 flex flex-col overflow-y-auto">
        
        {/* HEADER */}
        <header className="border-b border-zinc-800 px-8 py-5 flex items-center justify-between bg-zinc-900/20">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-white">Competitive Intelligence</h2>
            <p className="text-sm text-zinc-400">
              Monitor competitor websites. Detect changes. Find strategic signals.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <span className="text-xs text-zinc-500 block">Last intelligence scan</span>
              <span className="text-xs font-semibold text-zinc-300 flex items-center gap-1.5 justify-end">
                <Clock className="w-3.5 h-3.5 text-zinc-400" />
                {scanTimeAgo}
              </span>
            </div>
            <button 
              onClick={handleRunScan}
              disabled={isScanning}
              className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-800 text-white rounded-lg text-sm font-semibold transition-all shadow-lg shadow-indigo-600/15"
            >
              <RefreshCw className={`w-4 h-4 ${isScanning ? 'animate-spin' : ''}`} />
              Run Intelligence Scan
            </button>
          </div>
        </header>

        {/* SCANNING POPUP INTERACTION */}
        {isScanning && (
          <div className="bg-indigo-950/20 border-b border-indigo-500/30 px-8 py-4 flex items-center justify-between animate-pulse">
            <div className="flex items-center gap-3">
              <div className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-ping" />
              <div>
                <span className="text-xs font-semibold text-indigo-300 uppercase tracking-wider block">Scanner Active</span>
                <span className="text-sm text-zinc-300">
                  {scanStep === 1 && "Connecting to Bright Data Scraper Studio..."}
                  {scanStep === 2 && "Analyzing public competitor pages (pricing, changelogs, features)..."}
                  {scanStep === 3 && "Comparing current markup against snapshot records..."}
                  {scanStep === 4 && "Detecting delta changes & structural differences..."}
                  {scanStep === 5 && "Generating competitive signals using custom rules..."}
                </span>
              </div>
            </div>
            <div className="text-xs font-mono text-zinc-400">
              {apiKey && collectorId ? (
                <span className="text-emerald-400">● LIVE SCAN (Bright Data Collector ID: {collectorId})</span>
              ) : (
                <span className="text-yellow-400">● DEMO SIMULATION (API credentials blank)</span>
              )}
            </div>
          </div>
        )}

        {/* HEALING POPUP INTERACTION */}
        {isHealing && (
          <div className="bg-amber-950/20 border-b border-amber-500/30 px-8 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-ping" />
              <div>
                <span className="text-xs font-semibold text-amber-300 uppercase tracking-wider block">Self-Healing Simulator</span>
                <span className="text-sm text-zinc-300">
                  {healingStep === 1 && "Page structure change detected on Vercel pricing..."}
                  {healingStep === 2 && "Bright Data Scraper Studio adaptation sequence initialized..."}
                  {healingStep === 3 && "Analyzing layout patterns & finding equivalent data fields..."}
                  {healingStep === 4 && "CSS selector tree updated & collector self-healed successfully!"}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* FEEDBACK LABELS */}
        {scanSource && (
          <div className="bg-zinc-900 border-b border-zinc-800 px-8 py-3 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2 text-zinc-400">
              <Info className="w-4 h-4 text-indigo-400" />
              <span>Last Scan Result: Successful run executed via <strong>{scanSource}</strong>.</span>
            </div>
            <button 
              onClick={() => setScanSource(null)}
              className="text-zinc-500 hover:text-zinc-300 font-bold"
            >
              ✕
            </button>
          </div>
        )}

        {/* MAIN BODY PAGES */}
        <div className="p-8 space-y-8 flex-1">
          
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && !selectedCompetitorId && (
            <>
              {/* STATS CARDS */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
                <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 relative overflow-hidden">
                  <span className="text-xs text-zinc-500 font-medium uppercase tracking-wider block">Competitors Monitored</span>
                  <span className="text-3xl font-bold text-white mt-2 block">{competitors.length}</span>
                  <div className="absolute right-4 bottom-4 text-zinc-800 font-bold text-4xl">3</div>
                </div>

                <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 relative overflow-hidden">
                  <span className="text-xs text-zinc-500 font-medium uppercase tracking-wider block">Pages Analyzed</span>
                  <span className="text-3xl font-bold text-white mt-2 block">27</span>
                  <div className="absolute right-4 bottom-4 text-zinc-800 font-bold text-4xl">27</div>
                </div>

                <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 relative overflow-hidden">
                  <span className="text-xs text-zinc-500 font-medium uppercase tracking-wider block">Changes Detected</span>
                  <span className="text-3xl font-bold text-emerald-400 mt-2 block">{changesCount}</span>
                  <div className="absolute right-4 bottom-4 text-emerald-950/20 font-bold text-4xl">Δ</div>
                </div>

                <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 relative overflow-hidden">
                  <span className="text-xs text-zinc-500 font-medium uppercase tracking-wider block">Critical Signals</span>
                  <span className="text-3xl font-bold text-indigo-400 mt-2 block">{highPrioritySignals}</span>
                  <div className="absolute right-4 bottom-4 text-indigo-950/20 font-bold text-4xl">!</div>
                </div>
              </div>

              {/* TWO COLUMN GRID: Competitors list & Scraper Health */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* Competitors List (2 Cols wide) */}
                <div className="lg:col-span-2 space-y-4">
                  <h3 className="text-lg font-semibold text-white">Monitored Competitors</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {competitors.map((comp) => (
                      <div 
                        key={comp.id}
                        className="bg-zinc-900 border border-zinc-800 hover:border-indigo-500/50 rounded-xl p-5 transition-all flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between">
                            <h4 className="text-base font-bold text-white">{comp.name}</h4>
                            <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium ${
                              comp.status === 'Healthy' 
                                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                                : comp.status === 'Recovered' 
                                ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' 
                                : 'bg-red-500/10 text-red-400 border border-red-500/20'
                            }`}>
                              ● {comp.status}
                            </span>
                          </div>
                          <span className="text-xs text-zinc-500 font-mono block mt-1">{comp.website}</span>
                          <p className="text-xs text-zinc-400 mt-2.5 leading-relaxed line-clamp-2">
                            {comp.description}
                          </p>
                        </div>

                        <div className="mt-5 pt-3 border-t border-zinc-800/80 flex items-center justify-between">
                          <div>
                            <span className="text-[10px] text-zinc-500 block">Changes</span>
                            <span className="text-sm font-semibold text-zinc-300">{comp.changesCount}</span>
                          </div>
                          <button 
                            onClick={() => setSelectedCompetitorId(comp.id)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-400 hover:text-indigo-300"
                          >
                            View Intelligence
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Scraper Health Card (1 Col wide) */}
                <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider">Scraper Health status</h3>
                    <ShieldCheck className="w-5 h-5 text-indigo-400" />
                  </div>
                  
                  <div className="space-y-3.5">
                    {competitors.map((comp) => (
                      <div key={comp.id} className="flex items-center justify-between text-xs py-1">
                        <span className="font-semibold text-zinc-300">{comp.name}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-zinc-500 font-mono">Collector ID: {collectorId || 'DCA_4231'}</span>
                          <span className={`h-2 w-2 rounded-full ${
                            comp.status === 'Healthy' 
                              ? 'bg-emerald-400 animate-pulse' 
                              : comp.status === 'Recovered' 
                              ? 'bg-indigo-400' 
                              : 'bg-red-400'
                          }`} />
                          <span className="text-zinc-400 font-medium">{comp.status}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-zinc-800">
                    <button 
                      onClick={handleSimulateSelfHealing}
                      disabled={isHealing}
                      className="w-full flex items-center justify-center gap-2 py-2.5 bg-zinc-800 hover:bg-zinc-700 disabled:bg-zinc-900 border border-zinc-700 rounded-lg text-xs font-semibold transition-colors"
                    >
                      <AlertTriangle className="w-3.5 h-3.5 text-yellow-400" />
                      Simulate Website Change (Demo)
                    </button>
                    <span className="text-[10px] text-zinc-500 text-center block mt-2">
                      Simulates field-drift and Bright Data self-healing recovery.
                    </span>
                  </div>
                </div>

              </div>

              {/* COMPETITIVE SIGNALS LIST */}
              <div className="space-y-4 pt-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-white">Competitive Signals</h3>
                  <span className="text-xs text-zinc-500">Auto-prioritized from scraped delta content</span>
                </div>

                <div className="space-y-3">
                  {signals.map((sig) => (
                    <div 
                      key={sig.id}
                      className="bg-zinc-900 border border-zinc-800 hover:border-zinc-700 rounded-xl p-5 flex flex-col md:flex-row md:items-start justify-between gap-4 transition-all"
                    >
                      <div className="space-y-1.5 max-w-3xl">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                            sig.priority === 'HIGH' 
                              ? 'bg-red-500/10 text-red-400 border border-red-500/20' 
                              : 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20'
                          }`}>
                            {sig.priority} PRIORITY
                          </span>
                          <span className="text-xs font-bold text-white">{sig.companyName}</span>
                          <span className="text-zinc-600 font-light">•</span>
                          <span className="text-xs text-zinc-500">{sig.timestamp}</span>
                        </div>
                        <h4 className="text-base font-bold text-zinc-100">{sig.title}</h4>
                        <p className="text-xs text-zinc-400 leading-relaxed">
                          {sig.explanation}
                        </p>
                      </div>

                      <div className="flex items-center gap-3 self-end md:self-center">
                        <span className="text-xs font-semibold px-2.5 py-1 bg-zinc-800 rounded border border-zinc-700 text-zinc-400 uppercase tracking-wider">
                          {sig.sourceType}
                        </span>
                        <a 
                          href={sig.sourceUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="p-1.5 bg-zinc-800 hover:bg-zinc-700 rounded border border-zinc-700 text-zinc-400 hover:text-white transition-colors"
                          title="View source"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* TAB 2: COMPETITORS DIRECTORY */}
          {activeTab === 'competitors' && !selectedCompetitorId && (
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-white">Monitored Target Sites</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {competitors.map((comp) => (
                  <div key={comp.id} className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 space-y-4">
                    <div>
                      <h4 className="text-lg font-bold text-white">{comp.name}</h4>
                      <a href={comp.website} target="_blank" rel="noreferrer" className="text-xs text-indigo-400 hover:underline flex items-center gap-1 mt-1">
                        {comp.website} <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                    <p className="text-xs text-zinc-400 leading-relaxed">{comp.description}</p>
                    <div className="pt-4 border-t border-zinc-800 grid grid-cols-2 gap-4 text-xs">
                      <div>
                        <span className="text-zinc-500 block">Status</span>
                        <span className="font-bold text-white">{comp.status}</span>
                      </div>
                      <div>
                        <span className="text-zinc-500 block">Last Check</span>
                        <span className="font-bold text-white">{comp.lastScanned}</span>
                      </div>
                    </div>
                    <button 
                      onClick={() => setSelectedCompetitorId(comp.id)}
                      className="w-full py-2 bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold rounded-lg text-zinc-200 transition-colors"
                    >
                      Inspect Intelligence & History
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: SIGNALS ONLY */}
          {activeTab === 'signals' && !selectedCompetitorId && (
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white">Recent Competitive Signals</h3>
              <div className="space-y-3">
                {signals.map((sig) => (
                  <div key={sig.id} className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                          sig.priority === 'HIGH' ? 'bg-red-500/10 text-red-400' : 'bg-yellow-500/10 text-yellow-400'
                        }`}>{sig.priority} PRIORITY</span>
                        <span className="text-xs font-bold text-white">{sig.companyName}</span>
                        <span className="text-zinc-500">•</span>
                        <span className="text-xs text-zinc-400">{sig.timestamp}</span>
                      </div>
                      <h4 className="text-base font-bold text-zinc-100">{sig.title}</h4>
                      <p className="text-xs text-zinc-400 leading-relaxed">{sig.explanation}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs px-2.5 py-1 bg-zinc-800 border border-zinc-700 rounded text-zinc-400">{sig.sourceType}</span>
                      <a href={sig.sourceUrl} target="_blank" rel="noreferrer" className="p-1.5 bg-zinc-800 border border-zinc-700 rounded text-zinc-400 hover:text-white"><ExternalLink className="w-3.5 h-3.5" /></a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: SCRAPE HISTORY & STRUCTURED DATA PREVIEW */}
          {activeTab === 'history' && !selectedCompetitorId && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-white">Bright Data Collector Scrape History</h3>
                <span className="text-xs text-zinc-500 font-mono">Endpoint: api.brightdata.com/dca/trigger</span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Logs List */}
                <div className="lg:col-span-1 space-y-3">
                  {history.map((log) => (
                    <div key={log.scanId} className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-white text-sm">{log.scanId}</span>
                        <span className="text-[10px] text-zinc-500">{log.timestamp}</span>
                      </div>
                      <div className="grid grid-cols-3 gap-2 text-center text-xs">
                        <div className="bg-zinc-950 p-2 rounded">
                          <span className="text-zinc-500 text-[10px] block">Monitored</span>
                          <span className="font-bold text-white">{log.competitorsCount}</span>
                        </div>
                        <div className="bg-zinc-950 p-2 rounded">
                          <span className="text-zinc-500 text-[10px] block">Pages</span>
                          <span className="font-bold text-white">{log.pagesCount}</span>
                        </div>
                        <div className="bg-zinc-950 p-2 rounded">
                          <span className="text-zinc-500 text-[10px] block">Changes</span>
                          <span className="font-bold text-emerald-400">{log.changesCount}</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between pt-1 text-[11px]">
                        <span className="text-zinc-400">Status</span>
                        <span className="text-emerald-400 font-semibold">● {log.status}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Structured JSON Preview */}
                <div className="lg:col-span-2 bg-zinc-900 border border-zinc-800 rounded-xl p-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between pb-3 border-b border-zinc-800 mb-4">
                      <h4 className="text-sm font-semibold text-zinc-300">Structured Data Payload (JSON Schema)</h4>
                      <span className="text-xs text-zinc-500 font-mono">application/json</span>
                    </div>
                    <pre className="p-4 bg-zinc-950 rounded-lg text-xs font-mono text-indigo-300 overflow-x-auto border border-zinc-800 max-h-96">
                      {history[0]?.rawJsonSample || "No scans recorded yet."}
                    </pre>
                  </div>
                  <div className="pt-4 border-t border-zinc-800 text-[11px] text-zinc-500 flex items-center justify-between">
                    <span>This structured schema is returned directly by Bright Data Collector API endpoint.</span>
                    <a href="https://brightdata.com/" target="_blank" rel="noreferrer" className="text-indigo-400 hover:underline">Bright Data documentation</a>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* TAB 5: SETTINGS */}
          {activeTab === 'settings' && !selectedCompetitorId && (
            <div className="max-w-2xl bg-zinc-900 border border-zinc-800 rounded-xl p-6 space-y-6">
              <div>
                <h3 className="text-lg font-bold text-white">Bright Data Scraper Studio Integration Settings</h3>
                <p className="text-xs text-zinc-400 mt-1">
                  Configure Collector ID credentials to enable live scraping instead of the demo fallback system.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
                    Collector API Key (VITE_BRIGHTDATA_API_KEY)
                  </label>
                  <input 
                    type="password"
                    placeholder="Enter Bright Data API Key..."
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-zinc-950 border border-zinc-800 focus:border-indigo-500 rounded-lg text-sm text-zinc-200 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
                    Collector ID (VITE_BRIGHTDATA_COLLECTOR_ID)
                  </label>
                  <input 
                    type="text"
                    placeholder="Enter Collector ID (e.g. dca_hl_18210)..."
                    value={collectorId}
                    onChange={(e) => setCollectorId(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-zinc-950 border border-zinc-800 focus:border-indigo-500 rounded-lg text-sm text-zinc-200 focus:outline-none"
                  />
                </div>

                <button 
                  onClick={saveSettings}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-lg text-xs font-semibold text-white transition-colors"
                >
                  Save Integration Config
                </button>
              </div>

              <div className="p-4 bg-zinc-950 border border-zinc-800/80 rounded-lg text-xs space-y-2">
                <span className="font-semibold text-zinc-300 block">Integration Guide:</span>
                <p className="text-zinc-400 leading-relaxed">
                  To permanently configure credentials without local storage setup, create a <code>.env</code> file in your project root containing:
                </p>
                <pre className="p-2.5 bg-zinc-900 rounded font-mono text-[10px] text-indigo-300 border border-zinc-800/50">
                  VITE_BRIGHTDATA_API_KEY=your_brightdata_api_token_here<br />
                  VITE_BRIGHTDATA_COLLECTOR_ID=your_collector_id_here
                </pre>
              </div>
            </div>
          )}

          {/* DETAIL VIEW: COMPETITOR SPECIFIC */}
          {selectedCompetitorId && (
            (() => {
              const comp = competitors.find(c => c.id === selectedCompetitorId);
              const interpretation = strategicInterpretations[selectedCompetitorId];
              const compTimelines = timelines.filter(t => t.companyId === selectedCompetitorId);
              
              if (!comp) return null;

              return (
                <div className="space-y-6">
                  
                  {/* Detail Header & Return button */}
                  <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
                    <div className="flex items-center gap-3">
                      <button 
                        onClick={() => setSelectedCompetitorId(null)}
                        className="px-3 py-1.5 bg-zinc-900 border border-zinc-800 rounded-lg text-xs text-zinc-400 hover:text-zinc-200 transition-colors"
                      >
                        ← Back to Overview
                      </button>
                      <div>
                        <h3 className="text-xl font-bold text-white flex items-center gap-2.5">
                          {comp.name}
                          <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium ${
                            comp.status === 'Healthy' 
                              ? 'bg-emerald-500/10 text-emerald-400' 
                              : 'bg-indigo-500/10 text-indigo-400'
                          }`}>
                            ● {comp.status}
                          </span>
                        </h3>
                        <span className="text-xs text-zinc-500">{comp.website}</span>
                      </div>
                    </div>

                    <a 
                      href={comp.website}
                      target="_blank"
                      rel="noreferrer"
                      className="px-3.5 py-2 bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold text-zinc-200 rounded-lg flex items-center gap-1.5 transition-colors border border-zinc-700"
                    >
                      Visit Public Site <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  {/* Split Layout: Timeline list (left) & Strategic interpretation + JSON preview (right) */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    
                    {/* Timeline List */}
                    <div className="lg:col-span-2 space-y-4">
                      <h4 className="text-base font-semibold text-white">Recent Changes Timeline</h4>
                      
                      <div className="relative border-l-2 border-zinc-800 pl-6 ml-3 space-y-6">
                        {compTimelines.map((timeline) => (
                          <div key={timeline.id} className="relative">
                            
                            {/* Dot indicator */}
                            <span className="absolute -left-[31px] top-1.5 bg-zinc-950 p-1 rounded-full border border-zinc-700">
                              <span className="block h-2 w-2 rounded-full bg-indigo-500" />
                            </span>

                            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-3">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2 text-xs">
                                  <span className="font-bold text-white uppercase tracking-wider bg-zinc-800 px-2 py-0.5 rounded border border-zinc-700 text-[10px]">
                                    {timeline.type}
                                  </span>
                                  <span className="text-zinc-500">{timeline.detectedDate}</span>
                                </div>
                                <span className="text-[10px] text-emerald-400 font-semibold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                                  Confidence: {timeline.confidence}%
                                </span>
                              </div>

                              <h5 className="text-sm font-bold text-zinc-200">{timeline.title}</h5>

                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs pt-1">
                                <div className="bg-zinc-950 p-3 rounded-lg border border-zinc-850">
                                  <span className="text-zinc-500 block uppercase tracking-wider text-[9px] mb-1 font-bold">Before snapshot</span>
                                  <p className="text-red-400 line-through leading-relaxed">{timeline.before}</p>
                                </div>
                                <div className="bg-zinc-950 p-3 rounded-lg border border-zinc-850">
                                  <span className="text-indigo-400 block uppercase tracking-wider text-[9px] mb-1 font-bold">After snapshot</span>
                                  <p className="text-emerald-400 leading-relaxed font-semibold">{timeline.after}</p>
                                </div>
                              </div>

                              <div className="flex items-center justify-between pt-2 text-xs text-zinc-500">
                                <span>Source: <a href={timeline.sourceUrl} target="_blank" rel="noreferrer" className="text-indigo-400 hover:underline">{timeline.sourceUrl}</a></span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Interpretation & JSON Preview */}
                    <div className="space-y-6">
                      
                      {/* Strategic Interpretation Card */}
                      {interpretation && (
                        <div className="bg-zinc-900 border border-zinc-850 rounded-xl p-5 space-y-4">
                          <div className="flex items-center gap-2">
                            <Sparkles className="w-5 h-5 text-indigo-400" />
                            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Strategic Interpretation</h4>
                          </div>
                          
                          <p className="text-xs text-zinc-300 leading-relaxed">
                            {interpretation.summary}
                          </p>

                          <div className="space-y-2 pt-2 border-t border-zinc-800">
                            <span className="text-[10px] font-bold text-zinc-400 uppercase block">Recommended response</span>
                            <ul className="space-y-1.5">
                              {interpretation.recommendations.map((rec, i) => (
                                <li key={i} className="text-xs text-zinc-400 flex items-start gap-2">
                                  <span className="text-indigo-500 font-bold">•</span>
                                  <span>{rec}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      )}

                      {/* Snippet Card */}
                      <div className="bg-zinc-900 border border-zinc-850 rounded-xl p-5 space-y-3">
                        <div className="flex items-center justify-between">
                          <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Raw JSON Payload</h4>
                          <span className="text-[9px] font-mono text-zinc-600">Schema version 1.1</span>
                        </div>
                        <pre className="p-3 bg-zinc-950 rounded border border-zinc-800 text-[10px] font-mono text-indigo-300 overflow-x-auto max-h-48 leading-relaxed">
                          {JSON.stringify({
                            company: comp.name,
                            website: comp.website,
                            changes_count: comp.changesCount,
                            status: comp.status,
                            recent_change: compTimelines[0] || null
                          }, null, 2)}
                        </pre>
                      </div>

                    </div>

                  </div>

                </div>
              );
            })()
          )}

        </div>

      </main>
    </div>
  );
}

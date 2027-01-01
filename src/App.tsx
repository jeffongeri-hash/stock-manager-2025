import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { TrailingSlashRedirect } from "@/components/seo/TrailingSlashRedirect";
import { Skeleton } from "@/components/ui/skeleton";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { AdminRoute } from "@/components/auth/AdminRoute";
import { SEOHead, NoIndex } from "@/hooks/useSEO";
import { PWAUpdateNotification } from "@/components/PWAUpdateNotification";
import { SupplementalCalculatorLinks } from "@/components/seo/RelatedTools";
import { DirectionProvider, DirectionSwitcher } from "@/design/DirectionProvider";
import { ThemeSync } from "@/components/design/ThemeToggle";
import { stripDesignPrefix } from "@/design/direction";

// Lazy load all page components for code splitting
const Landing = lazy(() => import("./pages/Landing"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Portfolio = lazy(() => import("./pages/Portfolio"));
const Performance = lazy(() => import("./pages/Performance"));
const Analysis = lazy(() => import("./pages/Analysis"));
const Settings = lazy(() => import("./pages/Settings"));

const OptionsPortfolio = lazy(() => import("./pages/OptionsPortfolio"));
const ZeroDTE = lazy(() => import("./pages/ZeroDTE"));
const Auth = lazy(() => import("./pages/Auth"));
const OAuthConsent = lazy(() => import("./pages/OAuthConsent"));
const TradingToolkit = lazy(() => import("./pages/TradingToolkit"));

const CreditOptionsGuide = lazy(() => import("./pages/CreditOptionsGuide"));
const FundamentalAnalysisGuide = lazy(() => import("./pages/FundamentalAnalysisGuide"));
const OptionsGuide = lazy(() => import("./pages/OptionsGuide"));

const DividendTracker = lazy(() => import("./pages/DividendTracker"));

const Install = lazy(() => import("./pages/Install"));

const RetirementPlanning = lazy(() => import("./pages/RetirementPlanning"));
const FireGuide = lazy(() => import("./pages/FireGuide"));
const SavedData = lazy(() => import("./pages/SavedData"));
const RealEstate = lazy(() => import("./pages/RealEstate"));
const CarFinance = lazy(() => import("./pages/CarFinance"));

const Assets = lazy(() => import("./pages/Assets"));

const SmartTradeAI = lazy(() => import("./pages/SmartTradeAI"));
const QuantGemini = lazy(() => import("./pages/QuantGemini"));

// Public SEO landing pages
const CoastFireTracker = lazy(() => import("./pages/CoastFireTracker"));
const CoastFireCalculator = lazy(() => import("./pages/CoastFireCalculator"));
const CoastFireNumber = lazy(() => import("./pages/CoastFireNumber"));
const CoastFireHealthcare = lazy(() => import("./pages/CoastFireHealthcare"));
const WhatIsCoastFire = lazy(() => import("./pages/WhatIsCoastFire"));
const FireForBeginners = lazy(() => import("./pages/FireForBeginners"));
const EarlyRetirementCalculator = lazy(() => import("./pages/EarlyRetirementCalculator"));
const FinancialIndependenceCalculator = lazy(() => import("./pages/FinancialIndependenceCalculator"));
const CoveredCallCalculator = lazy(() => import("./pages/CoveredCallCalculator"));
const MonthlyDividendCalculator = lazy(() => import("./pages/MonthlyDividendCalculator"));
const PaycheckCalculator = lazy(() => import("./pages/PaycheckCalculator"));
const AllTools = lazy(() => import("./pages/AllTools"));
const CheckoutReturn = lazy(() => import("./pages/CheckoutReturn"));

// AI-powered demo pages — admin-only while hidden from public launch.
const AiTradeJournal = lazy(() => import("./pages/AiTradeJournal"));
const AiTradeJournalDemo = lazy(() => import("./pages/AiTradeJournalDemo"));
const PremarketBrief = lazy(() => import("./pages/PremarketBrief"));
const WeeklyFundamentalScan = lazy(() => import("./pages/WeeklyFundamentalScan"));
const FirePlanningSuite = lazy(() => import("./pages/FirePlanningSuite"));

// Blog / explainer pages
const BlogIndex = lazy(() => import("./pages/BlogIndex"));
const BlogPage = lazy(() => import("./pages/BlogPage"));
const IvStrikeSelector = lazy(() => import("./pages/IvStrikeSelector"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const Terms = lazy(() => import("./pages/Terms"));
const Disclaimer = lazy(() => import("./pages/Disclaimer"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));


const queryClient = new QueryClient();

// Loading fallback component
const PageLoader = () => (
  <div className="min-h-screen bg-background p-3 sm:p-4 lg:p-8 safe-area-top">
    <div className="space-y-4">
      <Skeleton className="h-8 w-32 sm:w-48" />
      <Skeleton className="h-4 w-full max-w-96" />
      <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-6">
        <Skeleton className="h-24 sm:h-32" />
        <Skeleton className="h-24 sm:h-32" />
        <Skeleton className="h-24 sm:h-32 hidden sm:block" />
        <Skeleton className="h-24 sm:h-32 hidden lg:block" />
      </div>
      <Skeleton className="h-48 sm:h-64 mt-6" />
    </div>
  </div>
);

function AppRoutes() {
  const location = useLocation();
  const stripped = stripDesignPrefix(location.pathname).pathname;
  const routeLocation = stripped === location.pathname ? location : { ...location, pathname: stripped };
  return (
              <Routes location={routeLocation}>
                {/* Public routes */}
                <Route path="/" element={<Landing />} />
                <Route path="/index" element={<Navigate to="/" replace />} />
                <Route path="/dashboard" element={<Navigate to="/" replace />} />
                <Route path="/auth" element={<Auth />} />
                <Route path="/.lovable/oauth/consent" element={<OAuthConsent />} />
                <Route path="/install" element={<Install />} />

                {/* Public SEO calculator landing pages */}
                <Route path="/coast-fire-tracker" element={<CoastFireTracker />} />
                <Route path="/coast-fire-calculator" element={<CoastFireCalculator />} />
                <Route path="/fire-calculator" element={<Navigate to="/financial-independence-calculator" replace />} />
                <Route path="/real-estate-calculator" element={<Navigate to="/real-estate" replace />} />
                <Route path="/coast-fire-number" element={<CoastFireNumber />} />
                <Route path="/coast-fire-healthcare" element={<CoastFireHealthcare />} />
                <Route path="/what-is-coast-fire" element={<WhatIsCoastFire />} />
                <Route path="/fire-for-beginners" element={<FireForBeginners />} />
                <Route path="/early-retirement-calculator" element={<EarlyRetirementCalculator />} />
                <Route path="/financial-independence-calculator" element={<FinancialIndependenceCalculator />} />
                <Route path="/covered-call-calculator" element={<CoveredCallCalculator />} />
                <Route path="/monthly-dividend-calculator" element={<MonthlyDividendCalculator />} />
                <Route path="/all-tools" element={<AllTools />} />
                <Route path="/pricing" element={<Navigate to="/" replace />} />
                <Route path="/checkout/return" element={<CheckoutReturn />} />
                <Route path="/paycheck-calculator" element={<AdminRoute><PaycheckCalculator /></AdminRoute>} />
                
                {/* Protected routes - allow guest mode */}
                <Route path="/portfolio" element={<><NoIndex /><ProtectedRoute><Portfolio /></ProtectedRoute></>} />
                <Route path="/performance" element={<><NoIndex /><ProtectedRoute><Performance /></ProtectedRoute></>} />
                <Route path="/analysis" element={<AdminRoute><Analysis /></AdminRoute>} />
                <Route path="/trading-toolkit" element={<TradingToolkit />} />
                <Route path="/options-portfolio" element={<OptionsPortfolio />} />
                <Route path="/zero-dte" element={<ZeroDTE />} />
                <Route path="/market-scanner" element={<Navigate to="/portfolio" replace />} />
                <Route path="/credit-options-guide" element={<CreditOptionsGuide />} />
                <Route path="/fundamental-analysis-guide" element={<FundamentalAnalysisGuide />} />
                <Route path="/options-guide" element={<OptionsGuide />} />
                <Route path="/dividend-tracker" element={<DividendTracker />} />

                {/* Risk & Rebalance pages removed */}
                <Route path="/risk-metrics" element={<Navigate to="/portfolio" replace />} />
                <Route path="/portfolio-rebalancing" element={<Navigate to="/portfolio" replace />} />

                <Route path="/retirement-planning" element={<RetirementPlanning />} />
                <Route path="/fire-guide" element={<FireGuide />} />
                <Route path="/real-estate" element={<RealEstate />} />
                <Route path="/car-finance" element={<CarFinance />} />
                
                {/* AI-powered routes — admin-only (Gemini-backed, hidden until launch) */}
                <Route path="/smarttrade-ai" element={<AdminRoute><SmartTradeAI /></AdminRoute>} />
                <Route path="/quantgemini" element={<AdminRoute><QuantGemini /></AdminRoute>} />
                
                <Route path="/assets" element={<><NoIndex /><ProtectedRoute requiresAuth><Assets /></ProtectedRoute></>} />
                
                {/* Routes requiring full authentication */}
                <Route path="/settings" element={<><NoIndex /><ProtectedRoute requiresAuth><Settings /></ProtectedRoute></>} />
                <Route path="/ignite-fire" element={<Navigate to="/retirement-planning" replace />} />
                <Route path="/saved-data" element={<><NoIndex /><ProtectedRoute requiresAuth><SavedData /></ProtectedRoute></>} />

                {/* AI-powered demo pages — admin-only (Gemini-backed) */}
                <Route path="/ai-trade-journal" element={<AdminRoute><AiTradeJournal /></AdminRoute>} />
                <Route path="/ai-trade-journal-demo" element={<AdminRoute><AiTradeJournalDemo /></AdminRoute>} />
                <Route path="/premarket-brief" element={<AdminRoute><PremarketBrief /></AdminRoute>} />
                <Route path="/weekly-fundamental-scan" element={<AdminRoute><WeeklyFundamentalScan /></AdminRoute>} />
                <Route path="/fire-planning-suite" element={<AdminRoute><FirePlanningSuite /></AdminRoute>} />

                {/* Blog explainer pages (public) */}
                <Route path="/blog" element={<BlogIndex />} />
                <Route path="/blog/real-estate-car-finance-guide" element={<BlogPage src="/blog/real-estate-car-finance-guide.html" title="Real Estate & Car Finance Guide" />} />
                <Route path="/blog/covered-call-calculator-guide" element={<BlogPage src="/blog/covered-call-calculator-guide.html" title="Covered Call Calculator Guide" />} />

                {/* Admin-only — IV Strike Selector */}
                <Route path="/iv-strike-selector" element={<AdminRoute><IvStrikeSelector /></AdminRoute>} />

                
                
                {/* Legal / info pages */}
                <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                <Route path="/terms" element={<Terms />} />
                <Route path="/disclaimer" element={<Disclaimer />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />

                {/* Catch-all route */}
                <Route path="*" element={<NotFound />} />
              </Routes>
  );
}

/** Everything inside the router. Shared by the browser app and the build-time prerender. */
export const AppShell = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <DirectionProvider>
      <ThemeSync />
      <Toaster />
      <Sonner />
      <PWAUpdateNotification />
        <TrailingSlashRedirect />
        <SEOHead />
            <Suspense fallback={<PageLoader />}>
              <AppRoutes />
            </Suspense>
            <SupplementalCalculatorLinks />
            <DirectionSwitcher />
      </DirectionProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

const App = () => (
  <BrowserRouter>
    <AppShell />
  </BrowserRouter>
);

export default App;

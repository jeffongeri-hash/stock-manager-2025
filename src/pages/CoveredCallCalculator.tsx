import { Helmet } from 'react-helmet-async';
import { pageSEO, siteConfig } from '@/lib/seo-config';
import { RelatedTools } from '@/components/seo/RelatedTools';
import { PageLayout } from '@/components/layout/PageLayout';

const path = '/covered-call-calculator';
const title = pageSEO[path].title;
const description = 'The most complete free covered call calculator. Calculate premium income, annualized yield, breakeven, Greeks, rolling strategies, and compare covered calls vs cash-secured puts.';
const keywords = 'covered call calculator, covered call strategy, how to sell covered calls, covered call income, options income strategy, covered call vs cash secured put, wheel strategy options, call option premium calculator, annualized yield covered call';

export default function CoveredCallCalculator() {
  const canonical = `${siteConfig.url}${path}`;
  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="keywords" content={keywords} />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={title} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={canonical} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content={`${siteConfig.url}${siteConfig.ogImage}`} />
        <meta name="twitter:image" content={`${siteConfig.url}${siteConfig.ogImage}`} />
      </Helmet>
      <PageLayout>
        <h1 className="pp-h2">Covered Call Calculator</h1>
        <iframe
          src="/covered-call-calculator-app.html"
          title="Covered Call Calculator"
          className="w-full border-0"
          style={{ height: '100vh' }}
          allow="clipboard-read; clipboard-write"
        />
        <RelatedTools currentPath={path} />
      </PageLayout>
    </>
  );
}

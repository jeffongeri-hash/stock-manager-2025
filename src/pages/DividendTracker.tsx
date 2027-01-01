import { PageLayout } from '@/components/layout/PageLayout';

export default function DividendTracker() {
  return (
    <PageLayout>
      <h1 className="pp-h2">Dividend Tracker</h1>
      <iframe
        src="/dividend-tracker-app.html"
        title="Dividend Tracker"
        className="w-full border-0"
        style={{ height: 'calc(100vh - 64px)' }}
        allow="clipboard-read; clipboard-write"
      />
    </PageLayout>
  );
}

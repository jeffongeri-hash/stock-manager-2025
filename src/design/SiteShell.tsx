import { Link, useLocation } from "react-router-dom";
import type { ReactNode } from "react";
import { ThemeToggle } from "@/components/design/ThemeToggle";
import { LiquidBackground } from "@/components/design/LiquidBackground";
import { useDesignDirection } from "./DirectionProvider";
import { stripDesignPrefix, withDirectionPath } from "./direction";

function DirLink({ to, children, className }: { to: string; children: ReactNode; className?: string }) {
  const { direction, prefixed } = useDesignDirection();
  const href = to.startsWith("#") ? to : withDirectionPath(to, direction, prefixed);
  if (to.startsWith("#")) return <a className={className} href={to}>{children}</a>;
  return <Link className={className} to={href}>{children}</Link>;
}

function BrandMark() {
  return (
    <svg className="pp-mark" viewBox="0 0 28 28" aria-hidden="true">
      <rect width="28" height="28" rx="8" fill="currentColor" opacity="0.12" />
      <path d="M6 18.5 11 13l3.2 3.2L22 8.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

const NAV = [
  { to: "/coast-fire-tracker", label: "FIRE" },
  { to: "/monthly-dividend-calculator", label: "Dividends" },
  { to: "/trading-toolkit", label: "Trading" },
  { to: "/blog", label: "Guides" },
];

export function SiteHeader() {
  return (
    <header className="pp-header">
      <div className="pp-header-inner">
        <DirLink to="/" className="pp-wordmark"><BrandMark /><span>Profit Pathfinder</span></DirLink>
        <nav className="pp-nav" aria-label="Primary">
          {NAV.map((item) => <DirLink key={item.to} to={item.to}>{item.label}</DirLink>)}
        </nav>
        <div className="pp-header-actions">
          <ThemeToggle />
          <DirLink to="/coast-fire-tracker" className="pp-btn-primary">Open Coast FIRE Tracker</DirLink>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="pp-footer">
      <div className="pp-footer-inner">
        <div>
          <DirLink to="/" className="pp-wordmark"><BrandMark /><span>Profit Pathfinder</span></DirLink>
          <p className="estimator-help">Free educational calculators. Not financial advice.</p>
        </div>
        <nav className="pp-footer-nav" aria-label="Footer">
          <div>
            <span className="pp-footer-label">FIRE</span>
            <DirLink to="/coast-fire-tracker">Coast FIRE Tracker</DirLink>
            <DirLink to="/early-retirement-calculator">Early Retirement</DirLink>
            <DirLink to="/financial-independence-calculator">FI Calculator</DirLink>
          </div>
          <div>
            <span className="pp-footer-label">Income & trading</span>
            <DirLink to="/monthly-dividend-calculator">Monthly Dividends</DirLink>
            <DirLink to="/covered-call-calculator">Covered Calls</DirLink>
            <DirLink to="/all-tools">All tools</DirLink>
          </div>
          <div>
            <span className="pp-footer-label">Site</span>
            <DirLink to="/blog">Guides</DirLink>
            <DirLink to="/about">About</DirLink>
            <DirLink to="/privacy-policy">Privacy</DirLink>
            <DirLink to="/terms">Terms</DirLink>
          </div>
        </nav>
      </div>
    </footer>
  );
}

export function SiteShell({ children, home = false }: { children: ReactNode; home?: boolean }) {
  const { direction } = useDesignDirection();
  const showLiquid = home && direction === "a";
  return (
    <div className={`pp-shell${home ? " pp-shell-home home-root home-landing" : ""}`}>
      <a className="skip-link" href="#main">Skip to content</a>
      {showLiquid ? <LiquidBackground /> : null}
      <SiteHeader />
      <main id="main" className="pp-main">{children}</main>
      <SiteFooter />
    </div>
  );
}

const RAIL = [
  { group: "FIRE", items: [
    { to: "/coast-fire-tracker", label: "Coast FIRE Tracker" },
    { to: "/coast-fire-calculator", label: "Coast FIRE Calculator" },
    { to: "/early-retirement-calculator", label: "Early retirement" },
    { to: "/financial-independence-calculator", label: "FI calculator" },
    { to: "/retirement-planning", label: "Retirement planning" },
  ]},
  { group: "Dividends", items: [
    { to: "/monthly-dividend-calculator", label: "Monthly dividends" },
    { to: "/dividend-tracker", label: "Dividend tracker" },
  ]},
  { group: "Trading", items: [
    { to: "/covered-call-calculator", label: "Covered calls" },
    { to: "/trading-toolkit", label: "Trading toolkit" },
    { to: "/options-portfolio", label: "Options" },
  ]},
];

export function WorkspaceShell({ children, title }: { children: ReactNode; title?: string }) {
  const location = useLocation();
  const path = stripDesignPrefix(location.pathname).pathname;
  const { direction, prefixed } = useDesignDirection();
  const hrefFor = (to: string) => withDirectionPath(to, direction, prefixed);

  return (
    <div className="pp-shell">
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader />
      <div className="pp-workspace">
        <div className="pp-work-shell">
          <aside className="pp-rail" aria-label="Calculator navigation">
            {RAIL.map((group) => (
              <nav key={group.group} aria-label={group.group}>
                <p className="pp-rail-title">{group.group}</p>
                {group.items.map((item) => (
                  <Link key={item.to} to={hrefFor(item.to)} aria-current={path === item.to ? "page" : undefined}>
                    {item.label}
                  </Link>
                ))}
              </nav>
            ))}
          </aside>
          <div className="pp-work-main">
            <nav className="pp-mobile-rail" aria-label="Calculators">
              {RAIL.flatMap((g) => g.items).map((item) => (
                <Link key={item.to} className="pp-btn-quiet" to={hrefFor(item.to)}>{item.label}</Link>
              ))}
            </nav>
            <main id="main">
              {title ? <h1 className="pp-h2">{title}</h1> : null}
              {children}
            </main>
          </div>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
}

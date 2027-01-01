import { Link } from "react-router-dom";
import { HomeEstimator } from "@/components/design/HomeEstimator";
import { PromoVideo } from "@/components/design/PromoVideo";
import { SiteShell } from "@/design/SiteShell";
import { useDesignDirection } from "@/design/DirectionProvider";
import { withDirectionPath } from "@/design/direction";

const FIRE_TOOLS = [
  { to: "/coast-fire-tracker", title: "Coast FIRE Tracker", blurb: "See when compounding can finish the job." },
  { to: "/early-retirement-calculator", title: "Early Retirement Calculator", blurb: "Estimate years until your FIRE number." },
  { to: "/financial-independence-calculator", title: "FI Calculator", blurb: "Find the portfolio that covers your spending." },
];
const DIV_TOOLS = [
  { to: "/monthly-dividend-calculator", title: "Monthly Dividend Calculator", blurb: "Project income with and without DRIP." },
  { to: "/dividend-tracker", title: "Dividend Tracker", blurb: "Follow yield on cost and upcoming payments." },
  { to: "/coast-fire-healthcare", title: "Healthcare Coast FIRE", blurb: "Part-time planning for clinicians." },
];
const TRADE_TOOLS = [
  { to: "/covered-call-calculator", title: "Covered Call Calculator", blurb: "Premium, yield, and assignment math." },
  { to: "/trading-toolkit", title: "Trading Toolkit", blurb: "Position size, risk, and trade planning." },
  { to: "/real-estate", title: "Real Estate Calculator", blurb: "Mortgage, cash flow, and rent vs buy." },
];

function ToolGrid({ tools }: { tools: { to: string; title: string; blurb: string }[] }) {
  const { direction, prefixed } = useDesignDirection();
  return (
    <div className="pp-grid-3">
      {tools.map((tool) => (
        <Link key={tool.to} className="pp-tool" to={withDirectionPath(tool.to, direction, prefixed)}>
          <strong>{tool.title}</strong>
          <span>{tool.blurb}</span>
        </Link>
      ))}
    </div>
  );
}

export default function Landing() {
  const { direction, prefixed } = useDesignDirection();
  const tracker = withDirectionPath("/coast-fire-tracker", direction, prefixed);
  const tools = withDirectionPath("/all-tools", direction, prefixed);
  const guide = withDirectionPath("/fire-for-beginners", direction, prefixed);

  return (
    <SiteShell home>
      <section className="pp-hero home-hero" aria-labelledby="home-h1">
        <div className="pp-hero-copy home-hero-copy">
          <h1 id="home-h1" className="pp-h1">See the path to financial independence.</h1>
          <p className="pp-lede">Free Coast FIRE, dividend, and trading calculators. Change a contribution and watch the Coast number update on this screen.</p>
          <div className="pp-hero-actions">
            <Link className="pp-btn-primary" to={tracker}>Calculate my FIRE date</Link>
            <a className="pp-btn-quiet" href="#estimator">Try the estimator</a>
          </div>
        </div>
        <div className="pp-stage home-stage" id="estimator">
          <HomeEstimator />
        </div>
      </section>

      <section className="pp-section" aria-labelledby="fire-h">
        <h2 id="fire-h" className="pp-h2">FIRE calculators</h2>
        <p className="pp-section-lede">Start with Coast FIRE, then check the full independence number and timeline.</p>
        <ToolGrid tools={FIRE_TOOLS} />
      </section>

      <section className="pp-section" aria-labelledby="div-h">
        <h2 id="div-h" className="pp-h2">Dividend income</h2>
        <p className="pp-section-lede">Estimate monthly income and track the holdings that produce it.</p>
        <ToolGrid tools={DIV_TOOLS} />
      </section>

      <section className="pp-section" aria-labelledby="trade-h">
        <h2 id="trade-h" className="pp-h2">Trading and property</h2>
        <p className="pp-section-lede">Covered calls, position sizing, and housing decisions sit beside the FIRE tools.</p>
        <ToolGrid tools={TRADE_TOOLS} />
      </section>

      <PromoVideo />

      <section className="pp-section pp-closing" aria-labelledby="closing-h">
        <h2 id="closing-h" className="pp-h2">Open a calculator and keep the numbers in your browser.</h2>
        <p className="pp-section-lede">No account is required for the public FIRE, dividend, and trading tools.</p>
        <div className="pp-hero-actions">
          <Link className="pp-btn-primary" to={tools}>Browse all tools</Link>
          <Link className="pp-btn-quiet" to={guide}>Read the FIRE guide</Link>
        </div>
      </section>
    </SiteShell>
  );
}

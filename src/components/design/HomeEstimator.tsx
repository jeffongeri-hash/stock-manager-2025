import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { computeCoastFire, fmtCoastMoney } from "@/lib/coast-fire";
import { RollingCounter } from "./motion-primitives";
import { useDesignDirection } from "@/design/DirectionProvider";
import { withDirectionPath } from "@/design/direction";

export function HomeEstimator() {
  const { direction, prefixed } = useDesignDirection();
  const [currentAge, setCurrentAge] = useState(32);
  const [retireAge, setRetireAge] = useState(65);
  const [invested, setInvested] = useState(75000);
  const [monthly, setMonthly] = useState(500);
  const [annualSpend, setAnnualSpend] = useState(50000);
  const [swr] = useState(4);
  const [realReturn] = useState(5);
  const [tourOn, setTourOn] = useState(false);

  const result = useMemo(
    () => computeCoastFire({ currentAge, retireAge, invested, monthly, annualSpend, swr, realReturn }),
    [currentAge, retireAge, invested, monthly, annualSpend, swr, realReturn],
  );

  const filled = Math.round(result.pct / 10);

  function runTour() {
    setTourOn(true);
    setMonthly(500);
    window.setTimeout(() => setMonthly(800), 700);
    window.setTimeout(() => setMonthly(1200), 1400);
  }

  return (
    <div className="estimator-grid">
      <div className="estimator-fields">
        <div className="pp-field">
          <label htmlFor="home-age">Current age</label>
          <input id="home-age" type="number" value={currentAge} onChange={(e) => setCurrentAge(Number(e.target.value) || 0)} />
        </div>
        <div className="pp-field">
          <label htmlFor="home-retire">Retirement age</label>
          <input id="home-retire" type="number" value={retireAge} onChange={(e) => setRetireAge(Number(e.target.value) || 0)} />
        </div>
        <div className="pp-field">
          <label htmlFor="home-invested">Currently invested ($)</label>
          <input id="home-invested" type="number" value={invested} onChange={(e) => setInvested(Number(e.target.value) || 0)} />
        </div>
        <div className="pp-field">
          <label htmlFor="home-monthly">Monthly contribution ($)</label>
          <input id="home-monthly" type="number" value={monthly} onChange={(e) => setMonthly(Number(e.target.value) || 0)} />
        </div>
        <div className="pp-field">
          <label htmlFor="home-spend">Annual retirement spending ($)</label>
          <input id="home-spend" type="number" value={annualSpend} onChange={(e) => setAnnualSpend(Number(e.target.value) || 0)} />
        </div>
      </div>
      <div className="estimator-result">
        <div>
          <div className="estimator-kicker">Coast FIRE number today</div>
          <div className="estimator-value">
            <RollingCounter value={fmtCoastMoney(result.coastToday)} />
          </div>
        </div>
        <div>
          <div className="estimator-kicker">Progress toward Coast FIRE</div>
          <div className="estimator-meter" aria-hidden="true">
            {Array.from({ length: 10 }, (_, i) => (
              <span key={i} data-on={i < filled ? "true" : "false"} />
            ))}
          </div>
          <p className="estimator-help">
            {Math.round(result.pct)}% of the Coast target. Gap remaining: {fmtCoastMoney(result.gap)}.
            {result.coastAge ? ` Coast age with contributions: ${result.coastAge}.` : " Coast FIRE is not reached before retirement at these inputs."}
          </p>
        </div>
        <p className="estimator-help">
          FIRE number {fmtCoastMoney(result.fireNumber)} uses a 4% withdrawal rate and 5% real return, matching the Coast FIRE Tracker defaults.
        </p>
        <div className="pp-hero-actions">
          <Link className="pp-btn-primary" to={withDirectionPath("/coast-fire-tracker", direction, prefixed)}>Open the full tracker</Link>
          <button type="button" className="pp-btn-quiet" onClick={runTour}>Replay sample path</button>
        </div>
        {tourOn ? (
          <p className="estimator-help" role="status">
            Sample data: monthly contribution steps from $500 to $1,200 so you can see the path with contributions move.
          </p>
        ) : null}
      </div>
    </div>
  );
}

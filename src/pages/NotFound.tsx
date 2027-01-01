import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { NoIndex } from "@/hooks/useSEO";
import { SiteShell } from "@/design/SiteShell";
import { useDesignDirection } from "@/design/DirectionProvider";
import { withDirectionPath } from "@/design/direction";

const NotFound = () => {
  const location = useLocation();
  const { direction, prefixed } = useDesignDirection();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <SiteShell>
      <NoIndex />
      <Helmet>
        <title>Page not found | Profit Pathfinder</title>
        <meta name="description" content="This Profit Pathfinder URL does not match a calculator, guide, or site page." />
        <meta name="robots" content="noindex" />
      </Helmet>
      <div className="pp-404">
        <div>
          <h1 className="pp-h1">Page not found</h1>
          <p className="pp-lede">That address is not a calculator or guide on this site.</p>
          <div className="pp-hero-actions">
            <Link className="pp-btn-primary" to={withDirectionPath("/", direction, prefixed)}>Return home</Link>
            <Link className="pp-btn-quiet" to={withDirectionPath("/all-tools", direction, prefixed)}>Browse all tools</Link>
          </div>
        </div>
      </div>
    </SiteShell>
  );
};

export default NotFound;

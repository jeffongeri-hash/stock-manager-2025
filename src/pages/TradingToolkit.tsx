import { EmbeddedHtmlPage } from "@/components/ignite/EmbeddedHtmlPage";
import { PageLayout } from "@/components/layout/PageLayout";
import css from "./ignite-assets/trading-toolkit.css?raw";
import html from "./ignite-assets/trading-toolkit.body.html?raw";
import script from "./ignite-assets/trading-toolkit.script.js?raw";

const TradingToolkit = () => (
  <PageLayout>
    <EmbeddedHtmlPage
      css={css}
      html={html}
      script={script}
      externalScripts={["/vendor/chart.umd.min.js"]}
    />
  </PageLayout>
);

export default TradingToolkit;

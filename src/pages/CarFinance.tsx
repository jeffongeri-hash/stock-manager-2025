import { EmbeddedHtmlPage } from "@/components/ignite/EmbeddedHtmlPage";
import { PageLayout } from "@/components/layout/PageLayout";
import css from "./ignite-assets/car-finance.css?raw";
import html from "./ignite-assets/car-finance.body.html?raw";
import script from "./ignite-assets/car-finance.script.js?raw";

const CarFinance = () => (
  <PageLayout>
    <EmbeddedHtmlPage
      css={css}
      html={html}
      script={script}
      externalScripts={["/vendor/chart.umd.min.js"]}
    />
  </PageLayout>
);

export default CarFinance;

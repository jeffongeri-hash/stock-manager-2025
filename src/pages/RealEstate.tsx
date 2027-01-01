import { EmbeddedHtmlPage } from "@/components/ignite/EmbeddedHtmlPage";
import { PageLayout } from "@/components/layout/PageLayout";
import css from "./ignite-assets/real-estate.css?raw";
import html from "./ignite-assets/real-estate.body.html?raw";
import script from "./ignite-assets/real-estate.script.js?raw";

const RealEstate = () => (
  <PageLayout>
    <EmbeddedHtmlPage
      css={css}
      html={html}
      script={script}
      externalScripts={["/vendor/chart.umd.min.js"]}
    />
  </PageLayout>
);

export default RealEstate;

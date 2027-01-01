import { AdSlot } from '@/components/AdSlot';
import { EmbeddedHtmlPage } from "@/components/ignite/EmbeddedHtmlPage";
import { PageLayout } from "@/components/layout/PageLayout";
import css from "./ignite-assets/fire-guide.css?raw";
import html from "./ignite-assets/fire-guide.body.html?raw";
import script from "./ignite-assets/fire-guide.script.js?raw";

const FireGuide = () => (
  <PageLayout>
    <EmbeddedHtmlPage
      css={css}
      html={html}
      script={script}
      externalScripts={["/vendor/chart.umd.min.js"]}
    />
    <div className="max-w-3xl mx-auto px-4"><AdSlot slot="fire-guide-end" /></div>
  </PageLayout>
);

export default FireGuide;

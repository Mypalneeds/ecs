import PageHeader from "@/components/PageHeader";
import { CtaBand, FaqList } from "@/components/Blocks";
import { JsonLd } from "@/components/ui";
import { FAQ } from "@/lib/content";
import { faqLd, graph, pageMeta } from "@/lib/seo";

const T = "FAQ | ECS Group, FERS, EPS Nigeria, Foodpack Solutions, CBS";
const D = "Answers about ECS Group and its businesses: former names, warehouse racking, supermarket equipment, paper packaging, promotions and where we work.";
export const metadata = pageMeta("/faq/", T, D);

export default function Faq() {
  return (
    <>
      <JsonLd data={graph("/faq/", T, D, [["FAQ", "/faq/"]], [faqLd(FAQ)])} />
      <PageHeader crumbs={[["FAQ", "/faq/"]]} title="Frequently asked questions" lead="Short answers about ECS Group and its four businesses." />
      <section className="section">
        <div className="container-x max-w-4xl">
          <FaqList items={FAQ} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}

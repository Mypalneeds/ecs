import PageHeader from "@/components/PageHeader";
import { Prose } from "@/components/Blocks";
import { JsonLd } from "@/components/ui";
import { COMPANY } from "@/lib/content";
import { graph, pageMeta } from "@/lib/seo";

const T = "Terms and Conditions | ECS Group";
const D = "Terms for using ecs.com.ng, the website of Emel Corporate Solutions Limited (ECS Group).";
export const metadata = pageMeta("/terms-conditions/", T, D);

export default function Terms() {
  return (
    <>
      <JsonLd data={graph("/terms-conditions/", T, D, [["Terms and Conditions", "/terms-conditions/"]])} />
      <PageHeader crumbs={[["Terms and Conditions", "/terms-conditions/"]]} title="Terms and Conditions" lead="Last updated 8 December 2026." />
      <section className="section">
        <div className="container-x">
          <Prose>
            <p>These terms apply to your use of ecs.com.ng, operated by {COMPANY.legalName}. By using the site you accept them.</p>
            <h2>Information on this site</h2>
            <p>We work to keep the information on this site accurate and current, but it is provided for general information. Product specifications, availability and prices are confirmed only in a written quotation from the relevant ECS Group business.</p>
            <h2>Links to other sites</h2>
            <p>This site links to the websites of FERS, EPS Nigeria, Foodpack Solutions and Creative Branding Solutions, which are ECS Group businesses with their own terms, and to third-party sites for which we are not responsible.</p>
            <h2>Intellectual property</h2>
            <p>The text, design and images on this site belong to {COMPANY.legalName} or its licensors. You may view and print pages for your own business use; any other use needs our written permission.</p>
            <h2>Liability</h2>
            <p>To the extent the law allows, ECS is not liable for loss arising from use of this website. Nothing in these terms limits liability that cannot be limited under Nigerian law.</p>
            <h2>Changes and law</h2>
            <p>We may update these terms at any time by posting a new version here. These terms are governed by the laws of the Federal Republic of Nigeria, and the courts of Lagos State have jurisdiction.</p>
            <h2>Contact</h2>
            <p>Questions about these terms: <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>.</p>
          </Prose>
        </div>
      </section>
    </>
  );
}

import PageHeader from "@/components/PageHeader";
import { Prose } from "@/components/Blocks";
import { JsonLd } from "@/components/ui";
import { COMPANY } from "@/lib/content";
import { graph, pageMeta } from "@/lib/seo";

const T = "Privacy Policy | ECS Group";
const D = "How Emel Corporate Solutions Limited (ECS Group) collects and uses personal data through ecs.com.ng.";
export const metadata = pageMeta("/privacy-policy/", T, D);

export default function Privacy() {
  const mail = <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>;
  return (
    <>
      <JsonLd data={graph("/privacy-policy/", T, D, [["Privacy Policy", "/privacy-policy/"]])} />
      <PageHeader crumbs={[["Privacy Policy", "/privacy-policy/"]]} title="Privacy Policy" lead="Last updated 8 December 2026." />
      <section className="section">
        <div className="container-x">
          <Prose>
            <p>This policy explains how {COMPANY.legalName} (&quot;ECS&quot;, &quot;we&quot;) handles personal data collected through ecs.com.ng, in line with the Nigeria Data Protection Act 2023.</p>
            <h2>What we collect</h2>
            <p>This website has no account or login. We receive personal data only when you email, call or message us, for example your name, company, phone number, email address and the details of your enquiry. We also collect anonymous usage statistics through Google Analytics 4, such as pages viewed, device type and approximate location.</p>
            <h2>How we use it</h2>
            <p>We use enquiry details to reply to you and, where relevant, to pass your enquiry to the ECS Group business that can help (FERS, EPS Nigeria, Foodpack Solutions or Creative Branding Solutions). We use analytics to improve the website. We do not sell personal data.</p>
            <h2>Cookies</h2>
            <p>Google Analytics sets cookies to measure visits. You can block or delete cookies in your browser settings at any time.</p>
            <h2>How long we keep it</h2>
            <p>We keep enquiry records for as long as needed to handle the enquiry and any business relationship that follows, and then for the period required by law.</p>
            <h2>Your rights</h2>
            <p>You can ask to see, correct or delete the personal data we hold about you, or object to its use, by writing to {mail}.</p>
            <h2>Contact</h2>
            <p>{COMPANY.legalName}, {COMPANY.street}, {COMPANY.locality}, Lagos, Nigeria. Email {mail}.</p>
          </Prose>
        </div>
      </section>
    </>
  );
}

import Link from "next/link";
import { btn } from "@/components/ui";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/contact/thanks/", "Thank you | ECS Group", "Your enquiry has been sent to ECS Group.", { noindex: true });

export default function Thanks() {
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 text-white">
      <div className="grid-bg absolute inset-0 -z-10" />
      <div className="container-x flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-brand-red text-3xl">✓</span>
        <h1 className="mt-8 text-[40px] leading-tight font-semibold text-white sm:text-[52px]">Thank you. We have your enquiry.</h1>
        <p className="mt-5 max-w-xl text-lg text-white/75">The right ECS business will reply within one working day. For anything urgent, call +234 912 345 6700.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link href="/" className={btn.accent}>Back to home</Link>
          <Link href="/businesses/" className={btn.ghostLight}>Explore our businesses</Link>
        </div>
      </div>
    </section>
  );
}

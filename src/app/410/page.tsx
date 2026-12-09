import Gone from "@/components/Gone";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/410/", "This page has been removed | ECS Group", "This page was removed from ecs.com.ng in the 2026 rebuild.", { noindex: true });

export default function Removed() {
  return <Gone code="410" title="This page has been removed" text="This page was removed from ecs.com.ng in the 2026 rebuild. Our four businesses now have their own websites." />;
}

import Gone from "@/components/Gone";

export const metadata = { title: "Page not found | ECS Group", robots: { index: false } };

export default function NotFound() {
  return <Gone title="Page not found" text="This page does not exist. If you followed an old ECS Retail, Warehousing, Foodpack or Promo link, that business now has its own website." />;
}

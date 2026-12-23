import { Detail, itemMetadata, Route } from "../../../../components/catalog/Catalog";
import { packages } from "../../../../components/catalog/content";

export function generateStaticParams() {
  return Object.keys(packages).map(slug => ({slug}));
}

export function generateMetadata({params}: Route) {
  return itemMetadata("packages",params.slug);
}

export default function Page({params}: Route) {
  return <Detail catalog="packages" slug={params.slug}/>;
}

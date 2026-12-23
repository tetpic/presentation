import { Detail, itemMetadata, Route } from "../../../../components/catalog/Catalog";
import { projects } from "../../../../components/catalog/content";

export function generateStaticParams() {
  return Object.keys(projects).map(slug => ({slug}));
}

export function generateMetadata({params}: Route) {
  return itemMetadata("projects",params.slug);
}

export default function Page({params}: Route) {
  return <Detail catalog="projects" slug={params.slug}/>;
}

import { pageMetadata } from "../../../helpers/metadata";
import { Listing } from "../../../components/catalog/Catalog";

export const metadata = pageMetadata(
  "/projects",
  "Проекты — TETPIC Studio",
  "Веб-приложения TETPIC Studio.",
);

export default function Page() {
  return <Listing catalog="projects"/>;
}

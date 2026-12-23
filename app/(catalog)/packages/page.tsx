import { pageMetadata } from "../../../helpers/metadata";
import { Listing } from "../../../components/catalog/Catalog";

export const metadata = pageMetadata(
  "/packages",
  "Пакеты npm — TETPIC Studio",
  "Библиотеки TETPIC Studio для npm с примерами использования.",
);

export default function Page() {
  return <Listing catalog="packages"/>;
}

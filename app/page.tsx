import { pageMetadata } from "../helpers/metadata";
import Studio from "../components/studio/Studio";
import Sections from "../components/studio/Sections";

export const metadata = pageMetadata(
  "/",
  "TETPIC Studio — студия веб-разработки",
  "Разработка сайтов и веб-приложений на заказ. Портфолио разработчика, собственные проекты и npm-пакеты TETPIC Studio. Обсудите проект или предложите вакансию.",
);

export default function Page() {
  return <Studio><Sections/></Studio>;
}

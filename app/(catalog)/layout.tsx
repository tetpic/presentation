import Link from "next/link";
import s from "../../components/catalog/catalog.module.scss";

export default function CatalogLayout({children}:{children:React.ReactNode}) {
  return <div className={s.paper} lang="ru">
    <header>
      <Link href="/">TETPIC</Link>
      <nav aria-label="Каталоги">
        <Link href="/projects">Проекты</Link>
        <Link href="/packages">Пакеты npm</Link>
      </nav>
    </header>
    {children}
  </div>;
}

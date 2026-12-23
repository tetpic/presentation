import { pageMetadata } from "../../helpers/metadata";
import Link from "next/link";
import { notFound } from "next/navigation";
import { catalogs, Catalog, getItem } from "./content";
import s from "./catalog.module.scss";

type Props = { catalog: Catalog };
export type Route = { params: { slug: string } };

export function Listing({catalog}: Props) {
  const {title, items} = catalogs[catalog];
  const entries = Object.entries(items);
  return <main className={s.content}>
    <h1>{title}</h1>
    {entries.length ? <ul className={s.entries}>
      {entries.map(([slug,item],index)=>
        <li key={slug}>
          <Link href={`/${catalog}/${slug}`}>
            <span className={s.number}>{String(index+1).padStart(2,"0")}</span>
            <div><h2>{item.title}</h2><p>{item.summary}</p></div>
            <span className={s.arrow} aria-hidden="true">↗</span>
          </Link>
        </li>
      )}
    </ul> : <div className={s.empty}>
      <h2>Пакеты npm</h2>
      <p>Пока здесь нет публикаций. Когда выйдет первый пакет, здесь появятся его описание, команда установки и пример кода.</p>
      <Link className={s.button} href="/projects">Посмотреть проекты →</Link>
    </div>}
  </main>;
}

export function itemMetadata(catalog: Catalog, slug: string) {
  const item = getItem(catalog,slug);
  if (!item) notFound();
  return pageMetadata(`/${catalog}/${slug}`, `${item.title} — TETPIC Studio`, item.summary);
}

export function Detail({catalog,slug}: Props & {slug:string}) {
  const item = getItem(catalog,slug);
  if (!item) notFound();
  return <main className={s.content}>
    <Link className={s.back} href={`/${catalog}`}>← {catalogs[catalog].label}</Link>
    <article>
      <h1>{item.title}</h1>
      <p className={s.lead}>{item.summary}</p>
      <div className={s.body}>
        {item.description.map((paragraph,i)=><p key={i}>{paragraph}</p>)}
        {item.kind === "project" ?
          <Link className={s.button} href={item.href}>Открыть {item.title} ↗</Link> :
          <>
            <h2>Установка</h2>
            <pre><code>npm install {item.npmName}</code></pre>
            <h2>Пример</h2>
            <pre><code>{item.example}</code></pre>
            <a className={s.button} href={`https://www.npmjs.com/package/${item.npmName}`}>Открыть на npm ↗</a>
          </>}
      </div>
    </article>
  </main>;
}

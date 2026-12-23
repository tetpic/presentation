import Link from "next/link";
import { contactEmail, emailLink, githubUrl } from "../contact";
import s from "./sections.module.scss";

export default function Sections() {
  return <div className={s.pages}>
    <section id="about" className={s.about}>
      <h2>О студии</h2>
      <p className={s.headline}>TETPIC — студия<br/>веб-разработки.</p>
      <div className={s.offers}>
        <div>
          <h3>Разработка на заказ</h3>
          <p>Нужен лендинг для запуска продукта или новая функция в веб-приложении? Расскажите, кто будет пользоваться сайтом и какую задачу он должен решать. Обсудим, с чего начать и что войдёт в первую версию.</p>
          <a className={s.action} href={emailLink("Обсудить проект с TETPIC")}>Обсудить проект ↗</a>
        </div>
        <div>
          <h3>Портфолио разработчика</h3>
          <p>Посмотрите <Link href="/projects">проекты студии</Link>, <Link href="/packages">npm-пакеты</Link> и код на <a href={githubUrl} target="_blank" rel="noopener noreferrer">GitHub ↗</a>. Начните с <Link href="/projects/cards">Cards</Link> — приложения для запоминания слов и формул.</p>
          <p>Разработчик TETPIC открыт к работе в штате. Расскажите о вашей команде, продукте и задачах.</p>
          <a className={s.action} href={emailLink("Вакансия веб-разработчика")}>Предложить вакансию ↗</a>
        </div>
      </div>
    </section>

    <footer>
      <a href="#intro">TETPIC ↑</a>
      <Link href="/projects">Проекты</Link>
      <Link href="/packages">Пакеты npm</Link>
      <a href={githubUrl} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
      <a href={emailLink()}>{contactEmail} ↗</a>
    </footer>
  </div>
}

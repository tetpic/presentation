export type Catalog = "projects" | "packages";

interface Entry {
  title: string;
  summary: string;
  description: string[];
}

interface Project extends Entry {
  kind: "project";
  href: string;
}

interface NpmPackage extends Entry {
  kind: "package";
  npmName: string;
  example: string;
}

export type Item = Project | NpmPackage;

// Keys are permanent URL slugs. Keep the npm name (including any scope) separate.
export const projects: Record<string, Project> = {
  cards: {
    kind: "project",
    title: "Cards",
    summary: "Карточки для запоминания слов, формул и ответов на вопросы.",
    href: "/cards",
    description: [
      "Создай набор по одной теме. На лицевой стороне напиши вопрос, на обороте — ответ. Например, запиши слово paper и его перевод «бумага».",
      "Попробуй вспомнить ответ и переверни карточку для проверки. Когда запомнишь порядок, перемешай набор или начни с обратной стороны.",
      "Наборы хранятся в этом браузере. Чтобы продолжить на другом устройстве, экспортируй набор в файл и импортируй его там.",
    ],
  },
};

export const packages: Record<string, NpmPackage> = {};

export const catalogs = {
  projects: { title: "PROJECTS", label: "Проекты", items: projects },
  packages: { title: "CODE", label: "Пакеты npm", items: packages },
};

export function getItem(catalog: Catalog, slug: string): Item | undefined {
  const items = catalogs[catalog].items;
  return Object.prototype.hasOwnProperty.call(items,slug) ? items[slug] : undefined;
}

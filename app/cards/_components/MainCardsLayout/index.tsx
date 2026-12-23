'use client'
import { useLiveQuery } from 'dexie-react-hooks';
import styles from './layout.module.scss'
import { db } from '../../../../components/database/db';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const pages = [
  ['/cards', 'Все карточки'],
  ['/cards/setlist', 'Наборы'],
  ['/cards/settings', 'Настройки'],
];

export default function MainCardsLayout({children}: {children: React.ReactNode}) {
  const theme = useLiveQuery(async () => (await db.userSettings.toCollection().first())?.theme);
  const path = usePathname();
  return <div className={styles.root} data-palette={theme || 'light'}>
    <header>
      <Link href="/" className={styles.brand} aria-label="TETPIC Studio">TETPIC</Link>
      <Link href="/cards" className={styles.badge}>Cards</Link>
      <nav aria-label="Карточки">
        {pages.map(([href,label])=><Link key={href} href={href}
          aria-current={path===href || (href!='/cards' && path.startsWith(href+'/')) ? 'page' : undefined}>
          {label}
        </Link>)}
      </nav>
    </header>
    <main>{children}</main>
  </div>
}

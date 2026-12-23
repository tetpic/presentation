import { pageMetadata } from "../../helpers/metadata";
import { Metadata } from 'next';
import MainCardsLayout from './_components/MainCardsLayout';

export const metadata: Metadata = {
  ...pageMetadata("/cards", "Cards — TETPIC Studio", "Создавайте наборы карточек и повторяйте слова, формулы и ответы на вопросы прямо в браузере."),
  applicationName: 'Tetpic Cards',
  authors: {
    name: 'tetpic',
    url: 'https://github.com/tetpic'
  },
}

interface Props {
  children: React.ReactNode
}

export default function CardsRootLayout(props: Props) {
  return <MainCardsLayout>{props.children}</MainCardsLayout>
}
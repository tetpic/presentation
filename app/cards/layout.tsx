import { Metadata } from 'next';
import MainCardsLayout from './_components/MainCardsLayout';

export const metadata: Metadata = {
  title: 'Tetpic Cards',
  description: 'Tetpic Cards - бесплатный сервис с мемо карточками для запоминания',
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
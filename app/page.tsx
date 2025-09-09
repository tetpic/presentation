import About from "../components/aboutMe/about";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: 'Tetpic Studio',
  description: 'Tetpic Studio - бесплатный сервис с мемо карточками для запоминания',
  keywords: ['мемо-карточки', 'карточки для запоминания', "карточки", "мемо", "изучение иностранных языков"],
  authors: {
    name: 'tetpic',
    url: 'https://github.com/tetpic'
  },

}

export default function Page() {
    return (<About/>)
  }
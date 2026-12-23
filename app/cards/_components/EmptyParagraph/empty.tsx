import Link from 'next/link'
import { useState } from 'react'
import Mascot from '../../../../components/studio/Mascot'
import s from './empty.module.scss'
import ui from '../../cards.module.scss'

export default function Welcome({hasSets}:{hasSets:boolean}) {
  const [flip,setFlip] = useState(false)
  return <div className={s.welcome}>
    <div>
      <h1>Все карточки</h1>
      <p>{hasSets ? 'Осталось добавить карточки в набор.' : 'Создайте первый набор. На одной стороне карточки напишите вопрос, на другой — ответ.'}</p>
      <Link className={ui.primary} href={hasSets?'/cards/setlist':'/cards/setlist#new'}>
        {hasSets?'К наборам →':'+ Создать набор'}
      </Link>
    </div>
    <div className={s.example}>
      <svg viewBox="0 0 500 480" aria-hidden="true" stroke="#211e24" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        <defs><filter id="lift" width="150%" height="150%"><feDropShadow dx="3" dy="5" stdDeviation="2" floodOpacity=".22"/></filter></defs>
        <g transform="translate(267 147) rotate(7) scale(.76) translate(-249 -524)"><Mascot bird/></g>
        <path d="M116 104l-29 -13m39 -4 -19 -24m32 14 -8 -29M391 130l27 -14m-37 -4 18 -22" fill="none"/>
        <path fill="#ffda50" d="M57 263l11 22 23 4 -17 17 5 24 -22 -12 -21 12 4 -24 -17 -17 24 -4Z"/>
      </svg>
      <button className={s.stack} aria-label={flip?'птица — перевернуть пример':'bird — перевернуть пример'} onClick={()=>setFlip(!flip)}>
        <span className={s.turn} data-flip={flip}>
          <span className={s.face}><small>EN</small>bird<b>↻</b></span>
          <span className={s.face}><small>RU</small>птица<b>↻</b></span>
        </span>
      </button>
      <div className={s.caption} aria-live="polite">{flip?'птица → bird':'Нажмите, чтобы перевернуть'}</div>
    </div>
  </div>
}

import Link from "next/link"
import { useLiveQuery } from "dexie-react-hooks"
import { useMemo, useState } from "react"
import { db } from "../../../../components/database/db"
import Welcome from "../EmptyParagraph/empty"
import CardComponent from "../Card/card"
import { shuffleArray } from "../utils/shuffleArray"
import s from "./layout.module.scss"
import ui from "../../cards.module.scss"

export default function CardsLayout({setName}:{setName?:string}) {
  const settings = useLiveQuery(()=>db.userSettings.toCollection().first(),[],null);
  const sets = useLiveQuery(()=>db.sets.toArray());
  const cards = useLiveQuery(()=>setName ? db.cards.where('setName').equals(setName).toArray() : db.cards.toArray(),[setName]);
  const [solved,setSolved] = useState(0)
  const hard = settings?.hardMode==='true'
  const visible = cards?.filter(card=>!setName || card.statistics?.visible!==false) || []
  // Preserve shuffled order when only a view count changes.
  const ids = visible.map(card=>card.id).join(',')
  const order = useMemo(()=>{
    const list = ids ? ids.split(',').map(Number) : []
    return settings?.alwaysShuffleCards==='true' ? shuffleArray(list) : list
  },[ids,settings?.alwaysShuffleCards])
  if (!sets || !cards || settings===null) return <p>Загружаем карточки…</p>
  if (!setName && !cards.length) return <Welcome hasSets={!!sets.length}/>
  const byId = new Map(visible.map(card=>[card.id,card]))
  const labels = new Map(sets.map(set=>[set.name,set.label]))
  return <>
    {setName && <Link className={ui.back} href="/cards/setlist">← Все наборы</Link>}
    <div className={ui.heading}>
      <h1>{setName ? labels.get(setName) || 'Набор' : 'Все карточки'}</h1>
      <Link className={ui.primary} href={setName ? `/cards/setlist/${setName}/review` : '/cards/setlist'}>
        {setName?'Изменить набор':'К наборам →'}
      </Link>
    </div>
    {!visible.length ? <p className={ui.hint}>{cards.length?'Все карточки скрыты. Верните их в режиме редактирования.':'Откройте набор для редактирования и добавьте первую карточку.'}</p> :
      <>
        <div className={ui.row}>
          <p>{hard?'Введите ответ и нажмите Enter или стрелку.':'Нажмите на карточку, чтобы увидеть другую сторону.'}</p>
          {hard && <strong className={s.score} aria-live="polite">Решено {solved} / {visible.length}</strong>}
        </div>
        <div className={ui.grid}>
          {order.map(id=>{
            const card = byId.get(id)!
            return <CardComponent key={id} {...card} setLabel={labels.get(card.setName) || card.setLabel}
              hardMode={hard} reverseMode={settings?.cardInitialSide==='back'}
              onOpen={()=>setSolved(count=>count+1)}/>
          })}
        </div>
      </>}
  </>
}

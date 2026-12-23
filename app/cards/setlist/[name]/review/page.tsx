'use client'
import Link from 'next/link'
import { Card, db } from '../../../../../components/database/db'
import { useLiveQuery } from 'dexie-react-hooks'
import { useForm } from 'react-hook-form'
import CardsMenu from '../../../_components/Menu/menu'
import styles from './page.module.scss'
import ui from '../../../cards.module.scss'
import RemoveButton from '../../../_components/RemoveButton/removeButton'
import { uploadFile } from '../../../_components/utils/uploadFile'
import HideButton from '../../../_components/HideButton'

type Fields = Pick<Card,'face'|'back'|'imageLink'>

export default function SetListReview({params}:{params:{name:string}}) {
  const setName = params.name
  const set = useLiveQuery(()=>db.sets.where('name').equals(setName).first(),[setName])
  const cards = useLiveQuery(()=>db.cards.where('setName').equals(setName).toArray(),[setName])
  const methods = useForm<Fields>()

  if (!set) return <Link href="/cards/setlist" className={ui.back}>← Все наборы</Link>
  const common = {setName,setLabel:set.label,faceLang:set.faceLang,backLang:set.backLang}

  async function onSubmit(data: Fields) {
    await db.cards.add({...data,...common})
    methods.reset()
    methods.setFocus('face')
  }

  async function importCards() {
    try {
      const file = await uploadFile()
      if (!Array.isArray(file.cards)) throw new Error()
      await db.cards.bulkAdd(file.cards.map(({id,...card}:Card)=>({...card,...common})))
    } catch {
      alert('Не удалось загрузить карточки. Проверьте файл .ttpc.')
    }
  }

  return <>
    <Link className={ui.back} href="/cards/setlist">← Все наборы</Link>
    <div className={ui.heading}>
      <h1>{set.label}</h1>
      <div className={ui.tools}>
        <button type="button" className={ui.button} onClick={importCards}>↑ Загрузить карточки</button>
        <CardsMenu type="setlist" setList={set} cards={cards}/>
        {!!cards?.length && <Link className={ui.primary} href={`/cards/setlist/${setName}/play`}>Учить →</Link>}
      </div>
    </div>
    <section className={ui.panel}>
      <h2>Новая карточка</h2>
      <form onSubmit={methods.handleSubmit(onSubmit)} className={ui.form}>
        <label>Лицевая сторона · {set.faceLang}
          <input required placeholder="Вопрос" {...methods.register('face')}/>
        </label>
        <label>Обратная сторона · {set.backLang}
          <input required placeholder="Ответ" {...methods.register('back')}/>
        </label>
        <label>Ссылка на изображение
          <input placeholder="Необязательно" {...methods.register('imageLink')}/>
        </label>
        <button type="submit" disabled={methods.formState.isSubmitting} className={ui.primary}>+ Добавить</button>
      </form>
    </section>
    <p className={ui.hint}>{cards?.length ? `Карточек в наборе: ${cards.length}` : 'Добавьте первую карточку или загрузите файл .ttpc.'}</p>
    {cards?.map(card=>{
      const visible = card.statistics?.visible !== false
      return <div className={styles.pair} key={card.id} data-hidden={!visible}>
        <p><strong>{card.faceLang}</strong>{card.face}</p>
        <p><strong>{card.backLang}</strong>{card.back}</p>
        <div>
          <HideButton visible={visible} onClick={()=>db.cards.update(card.id,{statistics:{...card.statistics,visible:!visible}})}/>
          <RemoveButton onClick={()=>{if(confirm('Удалить карточку?')) db.cards.delete(card.id)}}/>
        </div>
      </div>
    })}
  </>
}

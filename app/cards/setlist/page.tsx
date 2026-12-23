'use client'
import { SubmitHandler, useForm } from "react-hook-form"
import { Card, db, Sets } from "../../../components/database/db"
import { useLiveQuery } from "dexie-react-hooks"
import Link from "next/link"
import styles from './page.module.scss'
import ui from "../cards.module.scss"
import RemoveButton from "../_components/RemoveButton/removeButton"
import { useRouter } from "next/navigation"
import { uploadFile } from "../_components/utils/uploadFile"
import CardsMenu from "../_components/Menu/menu"
import { useState } from "react"

type FormInputs = Omit<Sets, 'id' | 'name'>

export default function SetList() {
  const methods = useForm<FormInputs>()
  const nav = useRouter()
  const sets = useLiveQuery(() => db.sets.toArray());
  const cards = useLiveQuery(() => db.cards.toArray());

  const [message,setMessage] = useState('')
  const onSubmit: SubmitHandler<FormInputs> = async (data) => {
    const label = data.label.trim()
    const name = encodeURIComponent(label.toLowerCase())
    if (!label || label==='.' || label==='..') return setMessage('Введите название набора.')
    if (sets?.some(set=>set.label.toLowerCase()===label.toLowerCase())) {
      return setMessage('Набор с таким названием уже есть.')
    }
    await db.sets.add({...data,label,name})
    nav.push('/cards/setlist/'+name+'/review')
  }

  async function removeSet(set: Sets) {
    if (!confirm(`Удалить набор «${set.label}» и его карточки?`)) return
    await db.transaction('rw',db.cards,db.sets,async ()=>{
      await db.sets.delete(set.id)
      if (!await db.sets.where('name').equals(set.name).count()) {
        await db.cards.where('setName').equals(set.name).delete()
      }
    })
  }

  async function importCardSet() {
    try {
      const file = await uploadFile()
      const list: Sets[] = file.setlist || (file.name && file.label ? [file] : [])
      if (!Array.isArray(list) || !list.length || !Array.isArray(file.cards)) throw new Error()
      const names = new Set(list.map(set=>set?.name))
      if (names.has(undefined) || list.some(set=>!set?.label || !set?.faceLang || !set?.backLang)) throw new Error()
      if (file.cards.some((card:Card)=>!card || typeof card.face!=='string' || typeof card.back!=='string' || !names.has(card.setName))) throw new Error()
      await db.transaction('rw',db.sets,db.cards,async ()=>{
        for (const {name,label,faceLang,backLang} of list) {
          if (!name || !label) throw new Error()
          if (!await db.sets.where('name').equals(name).count()) {
            await db.sets.add({name,label,faceLang,backLang})
          }
        }
        await db.cards.bulkAdd(file.cards.map(({id,...card}:Card)=>card))
      })
      setMessage('Импорт завершён.')
    } catch (error) {
      setMessage(error instanceof Error && error.message==='Файл не выбран.' ? '' : 'Не удалось загрузить наборы. Проверьте файл .ttpc.')
    }
  }

  return <>
    <div className={ui.heading}>
      <h1>Наборы</h1>
      <div className={ui.tools}>
        <button type="button" onClick={importCardSet} className={ui.button}>↑ Загрузить</button>
        {!!sets?.length && <CardsMenu type="all"/>}
      </div>
    </div>
    <section id="new" className={ui.panel}>
      <h2>Новый набор</h2>
      <form onSubmit={methods.handleSubmit(onSubmit)} className={ui.form}>
        <label>Название
          <input required placeholder="Например, Путешествия" {...methods.register('label')}/>
        </label>
        {(['faceLang','backLang'] as const).map(side=>
          <label key={side}>{side==='faceLang'?'Лицевая сторона':'Обратная сторона'}
            <select {...methods.register(side)} required defaultValue={side==='faceLang'?'EN':'RU'}>
              <option value="RU">Русский</option>
              <option value="DE">Немецкий</option>
              <option value="TR">Турецкий</option>
              <option value="EN">Английский</option>
              <option value="GE">Грузинский</option>
            </select>
          </label>)}
        <button type="submit" className={ui.primary} disabled={methods.formState.isSubmitting}>+ Создать набор</button>
      </form>
      {message && <p role="alert" className={ui.notice}>{message}</p>}
    </section>
    {sets?.length===0 && <p className={ui.hint}>Создайте набор или загрузите сохранённые наборы из файла .ttpc.</p>}
    <div className={ui.grid}>
      {sets?.map(set=>{
        const href='/cards/setlist/'+set.name
        const count=cards?.filter(card=>card.setName===set.name).length || 0
        return <article key={set.id} className={styles.set}>
          <div className={ui.row}>
            <strong>{set.faceLang} → {set.backLang}</strong>
            <RemoveButton onClick={()=>removeSet(set)}/>
          </div>
          <h2><Link href={href+(count?'/play':'/review')}>{set.label}</Link></h2>
          <p>Карточек в наборе: {count}</p>
          <div className={ui.tools}>
            {count>0 && <Link className={ui.primary} href={href+'/play'}>Учить →</Link>}
            <Link className={ui.button} href={href+'/review'}>{count?'Изменить':'+ Добавить карточки'}</Link>
          </div>
        </article>
      })}
    </div>
  </>
}

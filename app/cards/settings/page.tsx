'use client'
import { useLiveQuery } from 'dexie-react-hooks'
import { useState } from 'react'
import { db, UserSettings } from '../../../components/database/db'
import { usePWAStatus } from 'next-pwa-pack'
import ui from '../cards.module.scss'
import s from './page.module.scss'

export default function Settings() {
  const settings = useLiveQuery(()=>db.userSettings.toArray())
  const [saved,setSaved] = useState(false)
  const pwa = usePWAStatus()
  const current = settings?.[0]

  async function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const data: Omit<UserSettings,'id'> = {
      hardMode:form.has('hardMode')?'true':'false',
      alwaysShuffleCards:form.has('shuffle')?'true':'false',
      theme:form.get('theme')==='dark'?'dark':'light',
      cardInitialSide:form.get('side')==='back'?'back':'face',
      language:current?.language||'ru'
    }
    if (current) await db.userSettings.update(current.id,data)
    else await db.userSettings.add(data)
    setSaved(true)
  }

  return <div className={s.settings}>
    <div className={ui.heading}><h1>Настройки</h1></div>
    {settings && <form className={ui.panel} onSubmit={save} onChange={()=>setSaved(false)}>
      <label>
        <span>Сложный режим<small>Чтобы перевернуть карточку, нужно ввести правильный ответ.</small></span>
        <input type="checkbox" role="switch" name="hardMode" defaultChecked={current?.hardMode==='true'}/>
      </label>
      <label>
        <span>Перемешивать карточки<small>При каждом открытии порядок будет меняться.</small></span>
        <input type="checkbox" role="switch" name="shuffle" defaultChecked={current?.alwaysShuffleCards==='true'}/>
      </label>
      <label>
        <span>Тема</span>
        <select name="theme" defaultValue={current?.theme||'light'}>
          <option value="light">Светлая</option><option value="dark">Тёмная</option>
        </select>
      </label>
      <label>
        <span>Первая сторона</span>
        <select name="side" defaultValue={current?.cardInitialSide||'face'}>
          <option value="face">Лицевая</option><option value="back">Обратная</option>
        </select>
      </label>
      <div className={ui.tools}>
        <button className={ui.primary}>Сохранить</button>
        <span role="status">{saved?'Настройки сохранены':''}</span>
      </div>
    </form>}
    <div className={ui.row}>
      <span>Cards · 0.20.3 · {pwa.online?'В сети':'Без сети'}</span>
      <button className={ui.button} onClick={()=>{
        pwa.update()
        window.setTimeout(()=>window.location.reload(),2000)
      }}>Обновить приложение</button>
    </div>
  </div>
}

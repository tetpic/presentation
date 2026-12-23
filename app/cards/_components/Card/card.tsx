import { useState } from 'react'
import { Card, db } from '../../../../components/database/db'
import s from './card.module.scss'
import { EyeOutlined, RedoOutlined } from '@ant-design/icons'

interface Props extends Card {
  reverseMode: boolean
  hardMode: boolean
  onOpen: () => void
}

export default function CardComponent(props: Props) {
  const [flipped,setFlipped] = useState(false)
  const [opened,setOpened] = useState(false)
  const [wrong,setWrong] = useState(false)
  const locked = props.hardMode && !opened
  const back = props.reverseMode !== flipped

  function flip() {
    if (!opened) {
      db.cards.update(props.id, {statistics:{...props.statistics,views:String(Number(props.statistics?.views || 0)+1)}})
      setOpened(true)
      props.onOpen()
    }
    setFlipped(!flipped)
  }

  return <div className={s.root}>
    <div className={s.turn} data-back={back}>
      {[false,true].map(side=>
        <div className={s.face} key={String(side)} aria-hidden={side!==back}>
          <div className={s.row}>
            <strong>{props.setLabel}</strong>
            <span>{side?props.backLang:props.faceLang}</span>
          </div>
          <p>{side?props.back:props.face}</p>
          {locked && side===back ?
            <form onSubmit={event=>{
              event.preventDefault()
              const answer = new FormData(event.currentTarget).get('answer')
              if(answer===(back?props.face:props.back)) flip()
              else setWrong(true)
            }}>
              <input name="answer" aria-label="Ответ" required autoComplete="off" aria-invalid={wrong}
                placeholder="Ваш ответ" onChange={()=>setWrong(false)}/>
              <button aria-label="Проверить ответ">→</button>
              {wrong && <small role="alert">Попробуйте ещё раз</small>}
            </form> :
            <div className={s.row}>
              <span><EyeOutlined/> {props.statistics?.views || 0}</span>
              <button type="button" tabIndex={side===back?0:-1} disabled={locked}
                aria-label="Перевернуть карточку" onClick={flip}><RedoOutlined/></button>
            </div>}
        </div>
      )}
    </div>
  </div>
}

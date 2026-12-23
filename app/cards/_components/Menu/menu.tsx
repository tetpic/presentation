'use client'
import ui from '../../cards.module.scss'
import { Card, db, Sets } from '../../../../components/database/db'
import { downloadJSON } from '../utils/downloadJSON'

interface Props {
  type: 'all' | 'setlist'
  setList?: Sets
  cards?: Card[] 
}

export default function CardsMenu(props: Props) {

  const uploadDBonDisk = async () => {
    if(props.type === 'all') {

      const setlist = await db.sets.toArray()
      const cards = await db.cards.toArray()
      await downloadJSON({
        version: 1,
        setlist,
        cards,
      }, 'all_sets')
    }
    if(props.type === 'setlist') {
      await downloadJSON({
        setlist: [props.setList],
        cards: props.cards
      }, props.setList.label)
    }
  }

  if (props.type === 'setlist' && !props.cards?.length) return null
  return <button type="button" onClick={uploadDBonDisk} className={ui.button}>
    {props.type === 'all' ? '↓ Скачать все' : '↓ Скачать набор'}
  </button>
}

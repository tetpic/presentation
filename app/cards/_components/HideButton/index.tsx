import { EyeInvisibleOutlined, EyeOutlined } from '@ant-design/icons'
import styles from './index.module.scss'

interface Props {
  onClick: () => void
  visible?: boolean
}

export default function HideButton(props: Props) {

  return (<button aria-label={props.visible ? 'Скрыть карточку' : 'Показать карточку'} title={props.visible ? 'Скрыть из повторения' : 'Вернуть в повторение'} className={styles.switchVisibility} type='button' onClick={(e) => {
    e.preventDefault()
    e.stopPropagation()
    props.onClick()
  }}>
    {props.visible !== false ? <EyeOutlined /> : <EyeInvisibleOutlined />}
  </button>)
}
import { type JSX } from 'react'
import { footerLines } from '../data/content'
import styles from './Footer.module.css'

export default function Footer(): JSX.Element {
  return (
    <footer className={styles.footer}>
      <div className={styles.logo}>{footerLines[0]}</div>
      <p className={styles.note}>{footerLines[1]}</p>
    </footer>
  )
}

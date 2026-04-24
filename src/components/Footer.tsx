import { type JSX } from 'react'
import { footerLines, references } from '../data/content'
import styles from './Footer.module.css'

export default function Footer(): JSX.Element {
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div className={styles.logo}>{footerLines[0]}</div>
        <p className={styles.note}>{footerLines[1]}</p>
        <p className={styles.team}>{footerLines[2]}</p>
      </div>
      <ul className={styles.refs}>
        {references.map((ref) => (
          <li key={ref.text}>{ref.text}</li>
        ))}
      </ul>
    </footer>
  )
}

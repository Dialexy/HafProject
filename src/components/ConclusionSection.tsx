import { type JSX } from 'react'
import { conclusionData } from '../data/content'
import styles from './ConclusionSection.module.css'

export default function ConclusionSection(): JSX.Element {
  return (
    <section className={styles.section}>
      <div className={styles.label}>In Summary</div>
      <h2 className={styles.title}>In summary</h2>
      <p className={styles.intro}>{conclusionData.intro}</p>
      <ul className={styles.list}>
        {conclusionData.points.map((point) => (
          <li key={point} className={styles.point}>
            <span className={styles.dot} />
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

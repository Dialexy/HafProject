import { type JSX } from 'react'
import { aimsData } from '../data/content'
import styles from './AimsSection.module.css'

export default function AimsSection(): JSX.Element {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.aimBox}>
          <div className={styles.aimLabel}>Our Aim</div>
          <p className={styles.aimText}>{aimsData.aim}</p>
        </div>
        <div className={styles.objectivesBox}>
          <div className={styles.objLabel}>Objectives</div>
          <ol className={styles.list}>
            {aimsData.objectives.map((obj) => (
              <li key={obj}>{obj}</li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

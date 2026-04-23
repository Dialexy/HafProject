import { type JSX } from 'react'
import { shortTermOutcomes, longTermOutcomes, appliedCards } from '../data/content'
import styles from './OutcomesSection.module.css'

export default function OutcomesSection(): JSX.Element {
  return (
    <section className={styles.section} id="outcomes">
      <div className={styles.label}>Expected Outcomes</div>
      <h2 className={styles.title}>What we hope to see</h2>
      <p className={styles.intro}>
        We&apos;re not just filling time between school and home. The aim is for children to leave
        the programme noticeably better off — more confident, more connected, and better set up for
        whatever comes next.
      </p>

      <div className={styles.grid}>
        <div className={styles.group}>
          <h3 className={`${styles.groupTitle} ${styles.shortTitle}`}>In the short term</h3>
          {shortTermOutcomes.map((text) => (
            <div key={text} className={styles.outcomeItem}>
              <div className={`${styles.dot} ${styles.dotGreen}`} />
              <p className={styles.outcomeText}>{text}</p>
            </div>
          ))}
        </div>
        <div className={styles.group}>
          <h3 className={`${styles.groupTitle} ${styles.longTitle}`}>Over time</h3>
          {longTermOutcomes.map((text) => (
            <div key={text} className={styles.outcomeItem}>
              <div className={`${styles.dot} ${styles.dotAmber}`} />
              <p className={styles.outcomeText}>{text}</p>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.appliedWrap}>
        <div className={styles.appliedLabel}>How the psychology shows up in practice</div>
        <div className={styles.appliedGrid}>
          {appliedCards.map((card) => (
            <div key={card.label} className={styles.appliedCard}>
              <div className={styles.appliedCardLabel}>{card.label}</div>
              <p className={styles.appliedCardBody}>{card.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

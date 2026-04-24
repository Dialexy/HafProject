import { type JSX } from 'react'
import { fundingData } from '../data/content'
import styles from './FundingSection.module.css'

export default function FundingSection(): JSX.Element {
  return (
    <section className={styles.section} id="funding">
      <div className={styles.label}>Funding &amp; Partnerships</div>
      <h2 className={styles.title}>How we&apos;re funded</h2>
      <div className={styles.grid}>
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>Funding sources</h3>
          <ul className={styles.list}>
            {fundingData.sources.map((s) => (
              <li key={s} className={styles.item}>
                <span className={styles.dot} />
                {s}
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>Partnerships</h3>
          <ul className={styles.list}>
            {fundingData.partnerships.map((p) => (
              <li key={p} className={styles.item}>
                <span className={styles.dot} />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

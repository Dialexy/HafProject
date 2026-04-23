import { type JSX } from 'react'
import { theoryCards } from '../data/content'
import styles from './TheorySection.module.css'

export default function TheorySection(): JSX.Element {
  return (
    <section className={styles.section} id="theory">
      <div className={styles.label}>Psychological Foundations</div>
      <h2 className={styles.title}>The thinking behind it</h2>
      <p className={styles.intro}>
        Active Minds isn&apos;t just a club — it&apos;s built around real psychology. Every session
        is shaped by research into how children learn, what motivates them, and what helps them grow
        up feeling confident and settled.
      </p>
      <div className={styles.grid}>
        {theoryCards.map((card) => (
          <div key={card.title} className={styles.card}>
            <h3 className={styles.cardTitle}>{card.title}</h3>
            <div className={styles.theorist}>{card.theorist}</div>
            <p className={styles.cardBody}>{card.body}</p>
            <ul className={styles.bullets}>
              {card.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

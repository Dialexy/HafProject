import { type JSX } from 'react'
import { problemCards, problemIntro } from '../data/content'
import styles from './ProblemSection.module.css'

export default function ProblemSection(): JSX.Element {
  return (
    <section className={styles.section} id="problem">
      <div className={styles.label}>The Problem We&apos;re Solving</div>
      <h2 className={styles.title}>Why we started this</h2>
      {problemIntro && <p className={styles.intro}>{problemIntro}</p>}
      <div className={styles.grid}>
        {problemCards.map((card) => (
          <div key={card.title} className={styles.card}>
            <h3 className={styles.cardTitle}>{card.title}</h3>
            <p className={styles.cardBody}>{card.body}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

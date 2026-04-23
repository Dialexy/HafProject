import { type JSX } from 'react'
import { problemCards } from '../data/content'
import styles from './ProblemSection.module.css'

export default function ProblemSection(): JSX.Element {
  return (
    <section className={styles.section} id="problem">
      <div className={styles.label}>The Problem We&apos;re Solving</div>
      <h2 className={styles.title}>Why we started this</h2>
      <p className={styles.intro}>
        A lot of children from low-income families don&apos;t have much to do after school. That
        gap — between the end of the school day and parents finishing work — can lead to all sorts
        of problems. Active Minds was set up to fill it.
      </p>
      <div className={styles.grid}>
        {problemCards.map((card) => (
          <div key={card.title} className={styles.card}>
            <div className={styles.icon}>{card.icon}</div>
            <h3 className={styles.cardTitle}>{card.title}</h3>
            <p className={styles.cardBody}>{card.body}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

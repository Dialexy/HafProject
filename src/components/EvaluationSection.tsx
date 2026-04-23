import { type JSX } from 'react'
import { evaluationCards } from '../data/content'
import styles from './EvaluationSection.module.css'

const icons: JSX.Element[] = [
  <svg key="survey" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1D9E75" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 11l3 3L22 4" />
    <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
  </svg>,
  <svg key="attendance" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1D9E75" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
  </svg>,
  <svg key="feedback" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1D9E75" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
  </svg>,
  <svg key="observations" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1D9E75" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <path d="M21 21l-4.35-4.35" />
  </svg>,
]

export default function EvaluationSection(): JSX.Element {
  return (
    <section className={styles.section} id="evaluation">
      <div className={styles.label}>Evaluation Plan</div>
      <h2 className={styles.title}>How we&apos;ll know it&apos;s working</h2>
      <p className={styles.intro}>
        Good intentions aren&apos;t enough. We want to be able to show — with real evidence — that
        the programme is making a difference. Here&apos;s how we plan to do that.
      </p>
      <div className={styles.grid}>
        {evaluationCards.map((card, i) => (
          <div key={card.title} className={styles.card}>
            <div className={styles.iconWrap}>{icons[i]}</div>
            <h3 className={styles.cardTitle}>{card.title}</h3>
            <p className={styles.cardBody}>{card.body}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

import { type JSX } from 'react'
import { heroStats } from '../data/content'
import styles from './Hero.module.css'

export default function Hero(): JSX.Element {
  return (
    <section className={styles.hero} id="about">
      <div className={styles.heroText}>
        <div className={styles.badge}>HAF · Holiday Activities &amp; Food Programme</div>
        <h1 className={styles.heading}>
          After-school activities that <em className={styles.em}>matter</em>
        </h1>
        <p className={styles.desc}>
          Active Minds is a free after-school programme for children and young people aged 4–18
          from low-income families. We run sport, arts, and IT sessions every weekday — giving kids
          somewhere safe to go, something fun to do, and people around them who actually care.
        </p>
        <div className={styles.cta}>
          <a href="#programme" className={styles.btnPrimary}>See the Programme</a>
          <a href="#theory" className={styles.btnOutline}>The Psychology</a>
        </div>
      </div>
      <div className={styles.stats}>
        {heroStats.map((stat) => (
          <div
            key={stat.number}
            className={`${styles.statCard} ${stat.accent ? styles.accent : ''}`}
          >
            <div className={styles.number}>{stat.number}</div>
            <div className={styles.label}>{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

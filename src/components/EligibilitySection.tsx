import { type JSX } from 'react'
import {
  eligibilityLeft,
  eligibilityRight,
  eligibilityNote,
} from '../data/content'
import Tick from './Tick'
import styles from './EligibilitySection.module.css'

export default function EligibilitySection(): JSX.Element {
  return (
    <section className={styles.section} id="eligibility">
      <div className={styles.label}>Who Can Join</div>
      <h2 className={styles.title}>Eligibility</h2>
      <p className={styles.intro}>
        Active Minds is part of the government-funded HAF (Holiday Activities and Food) programme.
        Places are free, but they&apos;re targeted at the children who need them most. Here&apos;s
        a straightforward breakdown of who qualifies.
      </p>

      <div className={styles.grid}>
        <div className={styles.box}>
          <h3 className={styles.boxTitle}>✔ You&apos;re eligible if…</h3>
          {eligibilityLeft.map((item) => (
            <div key={item.text} className={styles.item}>
              <div className={styles.tickWrap}>
                <Tick />
              </div>
              <p className={styles.itemText}>{item.text}</p>
            </div>
          ))}
        </div>

        <div className={styles.box}>
          <h3 className={styles.boxTitle}>📋 What you&apos;ll need to provide</h3>
          {eligibilityRight.map((item) => (
            <div key={item.text} className={styles.item}>
              <div className={styles.tickWrap}>
                <Tick />
              </div>
              <p className={styles.itemText}>{item.text}</p>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.note}>
        <p>
          <strong className={styles.noteStrong}>Not sure if you qualify?</strong>{' '}
          {eligibilityNote.replace('Not sure if you qualify? ', '')}
        </p>
      </div>
    </section>
  )
}

import { type JSX } from 'react'
import { timetableRows, activityCards, type CellType } from '../data/content'
import styles from './ProgrammeSection.module.css'

const cellClassMap: Record<CellType, string> = {
  food: styles.cellFood,
  sport: styles.cellSport,
  it: styles.cellIt,
  social: styles.cellSocial,
}

export default function ProgrammeSection(): JSX.Element {
  return (
    <section className={styles.section} id="programme">
      <div className={styles.label}>The Programme</div>
      <h2 className={styles.title}>What we get up to</h2>
      <p className={styles.intro}>
        Sessions run Monday to Friday, 3pm–6pm. Every day starts with food, moves into an activity,
        and winds down with free social time before home. It&apos;s the same routine each day so
        kids know what to expect.
      </p>

      <div className={styles.timetableWrapper}>
        <div className={styles.timetable}>
          <div className={styles.timetableHeader}>
            <div>Time</div>
            <div>Monday</div>
            <div>Tuesday</div>
            <div>Wednesday</div>
            <div>Thursday</div>
            <div>Friday</div>
          </div>
          {timetableRows.map((row) => (
            <div key={row.time} className={styles.timetableRow}>
              <div className={styles.timetableTime}>{row.time}</div>
              {row.cells.map((cell, i) => (
                <div key={i} className={styles.timetableCell}>
                  <span className={cellClassMap[cell.type]}>{cell.label}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className={styles.activityCards}>
        {activityCards.map((card) => (
          <div
            key={card.title}
            className={`${styles.activityCard} ${card.variant === 'sport' ? styles.sport : styles.it}`}
          >
            <h3 className={styles.activityTitle}>{card.title}</h3>
            <p className={styles.activitySubtitle}>{card.subtitle}</p>
            <ul className={styles.activityList}>
              {card.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

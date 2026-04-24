import { type JSX } from 'react'
import styles from './DisclosureBanner.module.css'

export default function DisclosureBanner(): JSX.Element {
  return (
    <div className={styles.banner}>
      <p>
        <em>
          AI generated website to show the advertisements the programme would use. All information
          on the website is generated from the creators of this initiative. If the initiative were a
          real-world project, we would hire someone to create this website properly.
        </em>
      </p>
    </div>
  )
}

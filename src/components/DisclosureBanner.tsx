import { type JSX } from 'react'
import styles from './DisclosureBanner.module.css'

export default function DisclosureBanner(): JSX.Element {
  return (
    <div className={styles.banner}>
      <p>
        <em>
          This website was created with AI assistance as part of a university design brief. In a
          real-world context, a professional designer and developer would be commissioned for this
          work.
        </em>
      </p>
    </div>
  )
}

import { type JSX, useState, type FormEvent, type ChangeEvent } from 'react'
import styles from './ContactSection.module.css'

interface FormState {
    name: string
    email: string
    message: string
}

interface FormErrors {
    name?: string
    email?: string
    message?: string
}

export default function ContactSection(): JSX.Element {
    const [form, setForm] = useState<FormState>({ name: '', email: '', message: '' })
    const [errors, setErrors] = useState<FormErrors>({})
    const [submitted, setSubmitted] = useState<boolean>(false)

    const validate = (): FormErrors => {
        const errs: FormErrors = {}
        if (!form.name.trim()) errs.name = 'Name is required.'
        if (!form.email.trim()) {
            errs.email = 'Email is required.'
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
            errs.email = 'Please enter a valid email address.'
        }
        if (!form.message.trim()) errs.message = 'Message is required.'
        return errs
    }

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const errs = validate()
        if (Object.keys(errs).length > 0) {
            setErrors(errs)
            return
        }
        setErrors({})
        setSubmitted(true)
        setForm({ name: '', email: '', message: '' })
    }

    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target
        setForm((prev) => ({ ...prev, [name]: value }))
        if (errors[name as keyof FormErrors]) {
            setErrors((prev) => ({ ...prev, [name]: undefined }))
        }
    }

    return (
        <section className={styles.section} id="contact">
            <div className={styles.label}>Get Involved</div>
            <h2 className={styles.title}>Ready to make a difference?</h2>
            <p className={styles.desc}>
                Whether you&apos;d like to enrol a child, volunteer as a coach, or partner with us — we&apos;d love to hear from you.
            </p>

            {submitted ? (
                <div className={styles.success}>
                    Message sent — thank you! We&apos;ll be in touch soon.
                </div>
            ) : (
                <form className={styles.form} onSubmit={handleSubmit} noValidate>
                    <div>
                        <input
                            className={styles.input}
                            type="text"
                            name="name"
                            placeholder="Your name"
                            value={form.name}
                            onChange={handleChange}
                        />
                        {errors.name && <span className={styles.error}>{errors.name}</span>}
                    </div>
                    <div>
                        <input
                            className={styles.input}
                            type="email"
                            name="email"
                            placeholder="Email address"
                            value={form.email}
                            onChange={handleChange}
                        />
                        {errors.email && <span className={styles.error}>{errors.email}</span>}
                    </div>
                    <div>
                        <textarea
                            className={styles.textarea}
                            name="message"
                            placeholder="Tell us how you'd like to get involved..."
                            value={form.message}
                            onChange={handleChange}
                        />
                        {errors.message && <span className={styles.error}>{errors.message}</span>}
                    </div>
                    <button className={styles.button} type="submit">Send message</button>
                </form>
            )}
        </section>
    )
}

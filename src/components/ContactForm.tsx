import { FormEvent, useState } from 'react'
import Arrow from './Arrow'

export default function ContactForm() {
  const [status, setStatus] = useState('')
  const endpoint = typeof __FORMSPREE_ENDPOINT__ !== 'undefined' ? __FORMSPREE_ENDPOINT__ : undefined

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!endpoint) { setStatus('The contact form is unavailable. Your message wasn’t sent.'); return }
    const form = event.currentTarget
    setStatus('Sending…')
    const response = await fetch(endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
    setStatus(response.ok ? 'Thanks. We received your message.' : 'We couldn’t send your message. Please try again.')
    if (response.ok) form.reset()
  }

  return <form className="contact-form" onSubmit={submit}><div className="form-row"><label>Name<input name="name" required /></label><label>Work email<input name="email" type="email" required /></label></div><div className="form-row"><label>Company<input name="company" required /></label><label>Job title<input name="jobTitle" /></label></div><div className="form-row"><label>Phone<input name="phone" type="tel" /></label><label>Company size<select name="companySize" defaultValue=""><option value="" disabled>Select company size</option><option>1–50</option><option>51–250</option><option>251–999</option><option>1,000+</option></select></label></div><label>What can we help with?<select name="serviceInterest" defaultValue=""><option value="" disabled>Select a topic</option><option>Strategic process automation</option><option>Real-time analytics</option><option>Data modernization and observability</option><option>Data maturity assessment</option><option>AI readiness assessment</option><option>Something else</option></select></label><label>Message<textarea name="message" rows={4} required /></label><button className="button" type="submit">Send message <Arrow /></button>{status && <p className="form-status" role="status">{status}</p>}</form>
}

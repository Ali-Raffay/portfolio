import { useEffect, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import emailjs from '@emailjs/browser'
import { Check, Send } from 'lucide-react'
import { personalInfo } from '../data/portfolioData'
import { Spark } from './Spark'

// EmailJS IDs are public by design (they ship in the browser bundle either way),
// so they live here as defaults and the live site works with no extra setup.
// A VITE_ variable in .env or Vercel overrides any of them.
const env = import.meta.env
const SERVICE_ID = env.VITE_EMAILJS_SERVICE_ID || 'service_2zlro3b'
const TEMPLATE_ID = env.VITE_EMAILJS_TEMPLATE_ID || 'template_7qyb1jm'
const AUTOREPLY_TEMPLATE_ID = env.VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID || 'template_rgw4gp3'
const PUBLIC_KEY = env.VITE_EMAILJS_PUBLIC_KEY || 'pFGNIB6v_sFbWm2nZ'
const SHEET_WEBHOOK_URL = env.VITE_SHEET_WEBHOOK_URL || ''
const emailjsReady = Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY)
const sheetReady = Boolean(SHEET_WEBHOOK_URL)

// The form has no subject field, so the emails use the start of the message as one.
const summarize = (text) => {
  const first = text.trim().split(/(?<=[.?!])\s|\n/)[0]
  return first.length > 70 ? `${first.slice(0, 67).trimEnd()}…` : first
}

const sendEmails = async (params) => {
  await emailjs.send(SERVICE_ID, TEMPLATE_ID, params, { publicKey: PUBLIC_KEY })
  // The auto-reply is a courtesy: if it fails, the lead still reached you.
  if (AUTOREPLY_TEMPLATE_ID) {
    emailjs
      .send(SERVICE_ID, AUTOREPLY_TEMPLATE_ID, params, { publicKey: PUBLIC_KEY })
      .catch((err) => console.error('EmailJS auto-reply failed', err))
  }
}

// Apps Script web apps don't answer CORS preflights, so this posts as plain text
// with no-cors. The response is opaque; a network error is the only failure we see.
const saveToSheet = (params) =>
  fetch(SHEET_WEBHOOK_URL, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(params),
  })

const Field = ({ id, label, error, children }) => (
  <div>
    <label htmlFor={id} className="mb-2 block text-small text-fg-2">
      {label}
    </label>
    {children}
    {error && (
      <p id={`${id}-error`} className="mt-2 text-small text-[#f0898c]">
        {error.message}
      </p>
    )}
  </div>
)

export const ContactForm = () => {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm()

  const onSubmit = async (data) => {
    // Bots fill the hidden field; people never see it.
    if (data.website) return

    if (!emailjsReady && !sheetReady) {
      const body = `${data.message}

${data.user_name} · ${data.user_email}`
      window.location.href = `mailto:${personalInfo.email}?subject=${encodeURIComponent(summarize(data.message))}&body=${encodeURIComponent(body)}`
      return
    }

    const params = {
      user_name: data.user_name.trim(),
      user_email: data.user_email.trim(),
      reply_to: data.user_email.trim(),
      subject: summarize(data.message),
      message: data.message.trim(),
      to_email: personalInfo.email,
      page: window.location.href,
      submitted_at: new Date().toISOString(),
    }
    // Same values under EmailJS's default template names, so any template fills in.
    Object.assign(params, {
      name: params.user_name,
      from_name: params.user_name,
      email: params.user_email,
      from_email: params.user_email,
      title: params.subject,
      time: new Date().toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' }),
    })

    setStatus('sending')
    const jobs = []
    if (emailjsReady) jobs.push(sendEmails(params))
    if (sheetReady) jobs.push(saveToSheet(params))
    const results = await Promise.allSettled(jobs)
    results
      .filter((r) => r.status === 'rejected')
      .forEach((r) => console.error('Contact form delivery failed', r.reason))

    // One channel getting through is enough: the lead is not lost.
    if (results.some((r) => r.status === 'fulfilled')) {
      setStatus('sent')
      reset()
    } else {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div className="flex flex-col items-start py-8" role="status">
        <span className="flex size-10 items-center justify-center rounded-lg bg-accent text-ink-950">
          <Check size={18} strokeWidth={1.5} />
        </span>
        <h3 className="mt-6 text-h3">Message sent</h3>
        <p className="mt-2 text-body text-fg-2">I’ll get back to you within 24 hours.</p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="mt-6 text-[15px] text-fg-2 underline-offset-4 hover:text-fg hover:underline"
        >
          Send another message
        </button>
      </div>
    )
  }

  const border = (name) => (errors[name] ? '!border-[#e5484d]/70' : '')
  const aria = (name) => ({ 'aria-invalid': Boolean(errors[name]), 'aria-describedby': errors[name] ? `${name}-error` : undefined })

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      {status === 'error' && (
        <p role="alert" className="rounded-lg border border-[#e5484d]/40 bg-[#e5484d]/10 px-4 py-3 text-[15px] text-fg">
          The message didn’t go through. Try again, or email {personalInfo.email} directly.
        </p>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="user_name" label="Name" error={errors.user_name}>
          <input
            id="user_name"
            autoComplete="name"
            className={`field ${border('user_name')}`}
            {...aria('user_name')}
            {...register('user_name', { required: 'Add your name', minLength: { value: 2, message: 'Add your full name' } })}
          />
        </Field>
        <Field id="user_email" label="Email" error={errors.user_email}>
          <input
            id="user_email"
            type="email"
            autoComplete="email"
            className={`field ${border('user_email')}`}
            {...aria('user_email')}
            {...register('user_email', {
              required: 'Add your email',
              pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, message: 'That email doesn’t look right' },
            })}
          />
        </Field>
      </div>

      <Field id="message" label="Message" error={errors.message}>
        <textarea
          id="message"
          placeholder="Where do leads drop off today?"
          className={`field h-[120px] resize-none py-3 leading-6 ${border('message')}`}
          {...aria('message')}
          {...register('message', {
            required: 'Add a message',
            minLength: { value: 20, message: 'A little more detail helps, at least 20 characters' },
          })}
        />
      </Field>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" tabIndex={-1} autoComplete="off" {...register('website')} />
      </div>

      <Spark variant="submit" className="flex w-full sm:inline-flex sm:w-auto">
        <SendButton sending={status === 'sending'} />
      </Spark>
    </form>
  )
}

// Rounded-rectangle lap around the button, PAD px outside its edge, run clockwise from the top left.
const PAD = 10
const lapPath = (w, h) => {
  const r = 8 + PAD
  const x0 = -PAD
  const y0 = -PAD
  const x1 = w + PAD
  const y1 = h + PAD
  return `M ${x0 + r} ${y0} H ${x1 - r} A ${r} ${r} 0 0 1 ${x1} ${y0 + r} V ${y1 - r} A ${r} ${r} 0 0 1 ${x1 - r} ${y1} H ${x0 + r} A ${r} ${r} 0 0 1 ${x0} ${y1 - r} V ${y0 + r} A ${r} ${r} 0 0 1 ${x0 + r} ${y0} Z`
}

// Send button with a paper plane flying laps around it; laps speed up while sending.
const SendButton = ({ sending }) => {
  const ref = useRef(null)
  const [path, setPath] = useState('')

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    const update = () => setPath(lapPath(el.offsetWidth, el.offsetHeight))
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  return (
    <span className="relative flex w-full sm:inline-flex sm:w-auto">
      <button ref={ref} type="submit" disabled={sending} className="btn-primary w-full sm:w-auto disabled:opacity-60">
        {sending ? 'Sending…' : 'Send message'}
        <Send size={16} strokeWidth={1.5} className="plane-inline" aria-hidden="true" />
      </button>
      {path && (
        <span
          className="plane-orbit"
          aria-hidden="true"
          style={{ offsetPath: `path('${path}')`, '--lap': sending ? '1.2s' : '5s' }}
        >
          <Send size={16} strokeWidth={1.75} />
        </span>
      )}
    </span>
  )
}
